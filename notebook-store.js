// All identities passed to this service must come from the server-side session / MCP binding.
const { randomUUID } = require('node:crypto');
const OWNER = Object.freeze({ type: 'user', id: 'site-owner' });
const ink = /^#[0-9a-f]{6}$/i;
const media = /^\/uploads\/notebook_[a-f0-9]{16}\.(jpg|png|webp)$/;
function fail(status, message) {
    throw Object.assign(new Error(message), { status });
}
function check(condition, message = '笔记本数据格式有误') {
    if (!condition) fail(400, message);
}
const str = (value, max) => typeof value === 'string' && value.length <= max;
const num = (v, lo, hi) => Number.isFinite(v) && v >= lo && v <= hi;
const uid = (v) => typeof v === 'string' && /^[a-zA-Z0-9_-]{8,80}$/.test(v);
const fonts = ['serif', 'sans-serif', 'monospace', 'cursive'];
const stickers = ['flower', 'stamp', 'tape', 'leaf'];
function validateSettings(s, roleExists, old) {
    check(s && str(s.name, 80) && s.name.trim(), '请填写书名（最多 80 字）');
    check(ink.test(s.color) && (!s.cover || media.test(s.cover)));
    check(
        ['linen', 'leather', 'paper', 'velvet', 'silk', 'kraft', 'lacquer'].includes(s.material) &&
            ['stitched', 'band', 'plain', 'raised', 'double', 'cloth', 'goldline'].includes(s.spine),
    );
    check(['blank', 'ruled', 'grid', 'dots'].includes(s.paper) && fonts.includes(s.font));
    check(['ivory', 'sage', 'mist'].includes(s.tint));
    check(['none', 'read', 'write'].includes(s.access) && str(s.role, 200));
    check(s.role ? s.role === old?.role || roleExists(s.role) : s.access === 'none', '角色绑定无效');
    const w = s.style;
    check(
        w &&
            fonts.includes(w.font) &&
            num(w.size, 8, 120) &&
            ink.test(w.ink) &&
            str(w.signature, 120) &&
            str(w.stamp, 40) &&
            stickers.includes(w.sticker) &&
            str(w.hand, 200),
        '角色书写风格无效',
    );
}
function validateElement(e) {
    check(e && uid(e.id) && ['stroke', 'text', 'image', 'sticker', 'annotation'].includes(e.type));
    check(
        num(e.x, -5000, 5000) &&
            num(e.y, -5000, 5000) &&
            num(e.w, 0.01, 5000) &&
            num(e.h, 0.01, 5000) &&
            num(e.rotation, -360, 360) &&
            typeof e.locked === 'boolean',
    );
    const d = e.data;
    check(d && typeof d === 'object');
    if (e.type === 'stroke') {
        check(ink.test(d.color) && num(d.width, 1, 60) && num(d.opacity, 0.01, 1));
        check(
            Array.isArray(d.points) &&
                d.points.length > 0 &&
                d.points.length <= 16000 &&
                d.points.every((p) => Array.isArray(p) && p.length === 2 && p.every((n) => num(n, 0, 1))),
        );
    } else if (e.type === 'text' || e.type === 'annotation') {
        check(str(d.text, 8000) && ink.test(d.color) && fonts.includes(d.font) && num(d.size, 8, 120));
    } else if (e.type === 'image') check(media.test(d.src));
    else check(stickers.includes(d.key));
}
function createStore(db, roleExists) {
    db.transaction(() =>
        db.exec(`
        CREATE TABLE IF NOT EXISTS notebook_books(id TEXT PRIMARY KEY, owner TEXT NOT NULL, settings TEXT NOT NULL, rev INTEGER NOT NULL DEFAULT 0);
        CREATE TABLE IF NOT EXISTS notebook_pages(id TEXT PRIMARY KEY, book TEXT NOT NULL REFERENCES notebook_books(id) ON DELETE CASCADE, pos INTEGER NOT NULL);
        CREATE INDEX IF NOT EXISTS notebook_page_order ON notebook_pages(book,pos);
        CREATE TABLE IF NOT EXISTS notebook_elements(id TEXT PRIMARY KEY,page TEXT NOT NULL REFERENCES notebook_pages(id) ON DELETE CASCADE,
            pos INTEGER NOT NULL, body TEXT NOT NULL, author TEXT NOT NULL, created INTEGER NOT NULL, modified INTEGER NOT NULL);
        CREATE INDEX IF NOT EXISTS notebook_layer_order ON notebook_elements(page,pos);
    `),
    )();
    const statements = new Map();
    function q(sql) {
        if (!statements.has(sql)) statements.set(sql, db.prepare(sql));
        return statements.get(sql);
    }
    function allowed(row, actor, write) {
        if (actor?.type === 'user') return actor.id === row.owner;
        const s = JSON.parse(row.settings);
        return (
            actor?.type === 'role' &&
            !!s.role &&
            s.role === actor.id &&
            roleExists(s.role) &&
            (s.access === 'write' || (!write && s.access === 'read'))
        );
    }
    function book(id, actor, write = false) {
        const row = q('SELECT * FROM notebook_books WHERE id=?').get(id);
        if (!row || !allowed(row, actor, write)) fail(404, '笔记本不存在或无权访问');
        return row;
    }
    function owner(actor) {
        if (actor?.type !== OWNER.type || actor.id !== OWNER.id) fail(403, '仅限笔记本所有者');
    }
    const meta = (r) => ({ id: r.id, rev: r.rev, settings: JSON.parse(r.settings) });
    const pages = (id) => q('SELECT id FROM notebook_pages WHERE book=? ORDER BY pos').all(id);
    function elements(id) {
        return q('SELECT * FROM notebook_elements WHERE page=? ORDER BY pos')
            .all(id)
            .map((r) => ({
                ...JSON.parse(r.body),
                layer: r.pos,
                author: JSON.parse(r.author),
                created: r.created,
                modified: r.modified,
            }));
    }
    const read = db.transaction((id, actor) => ({
        ...meta(book(id, actor)),
        pages: pages(id).map((p) => ({ id: p.id, elements: elements(p.id) })),
    }));
    const list = (actor) =>
        q('SELECT * FROM notebook_books ORDER BY rowid DESC')
            .all()
            .filter((r) => allowed(r, actor, false))
            .map(meta);
    const create = db.transaction((settings, actor) => {
        owner(actor);
        validateSettings(settings, roleExists);
        const id = randomUUID();
        q('INSERT INTO notebook_books(id,owner,settings) VALUES (?,?,?)').run(
            id,
            actor.id,
            JSON.stringify(settings),
        );
        q('INSERT INTO notebook_pages VALUES (?,?,0)').run(randomUUID(), id);
        return read(id, actor);
    });
    function revision(row, rev) {
        if (row.rev !== rev) fail(409, '另一个窗口已修改这本手账。请保留本地副本后重新打开。');
    }
    function putElement(page, e, pos, actor) {
        validateElement(e);
        const body = JSON.stringify({
            id: e.id,
            type: e.type,
            x: e.x,
            y: e.y,
            w: e.w,
            h: e.h,
            rotation: e.rotation,
            locked: e.locked,
            data: e.data,
        });
        const old = q('SELECT page,body,pos FROM notebook_elements WHERE id=?').get(e.id);
        const now = Date.now();
        if (!old)
            q('INSERT INTO notebook_elements VALUES (?,?,?,?,?,?,?)').run(
                e.id,
                page,
                pos,
                body,
                JSON.stringify(actor),
                now,
                now,
            );
        else {
            check(old.page === page, '元素编号重复');
            if (old.body !== body || old.pos !== pos)
                q('UPDATE notebook_elements SET body=?,pos=?,modified=? WHERE id=?').run(
                    body,
                    pos,
                    now,
                    e.id,
                );
        }
    }
    function dropPage(id) {
        q('DELETE FROM notebook_elements WHERE page=?').run(id);
        q('DELETE FROM notebook_pages WHERE id=?').run(id);
    }
    const save = db.transaction((id, doc, actor) => {
        owner(actor);
        const row = book(id, actor, true);
        revision(row, doc.rev);
        validateSettings(doc.settings, roleExists, JSON.parse(row.settings));
        check(Array.isArray(doc.pages) && num(doc.pages.length, 1, 200), '每本支持 1–200 页');
        const seen = new Set(),
            used = new Set();
        doc.pages.forEach((p, i) => {
            check(
                p && uid(p.id) && !seen.has(p.id) && Array.isArray(p.elements) && p.elements.length <= 1500,
            );
            seen.add(p.id);
            const old = q('SELECT book FROM notebook_pages WHERE id=?').get(p.id);
            if (old) {
                check(old.book === id);
                q('UPDATE notebook_pages SET pos=? WHERE id=?').run(i, p.id);
            } else q('INSERT INTO notebook_pages VALUES (?,?,?)').run(p.id, id, i);
            const keep = new Set();
            p.elements.forEach((e, z) => {
                check(e && !used.has(e.id));
                used.add(e.id);
                keep.add(e.id);
                putElement(p.id, e, z, actor);
            });
            for (const e of q('SELECT id FROM notebook_elements WHERE page=?').all(p.id))
                if (!keep.has(e.id)) q('DELETE FROM notebook_elements WHERE id=?').run(e.id);
        });
        for (const p of pages(id)) if (!seen.has(p.id)) dropPage(p.id);
        q('UPDATE notebook_books SET rev=rev+1,settings=? WHERE id=?').run(
            JSON.stringify(doc.settings),
            id,
        );
        return { rev: row.rev + 1 };
    });
    const remove = db.transaction((id, rev, actor) => {
        owner(actor);
        revision(book(id, actor, true), rev);
        for (const p of pages(id)) dropPage(p.id);
        q('DELETE FROM notebook_books WHERE id=?').run(id);
    });
    // Narrow append-only entry point for a future authenticated role adapter.
    const append = db.transaction((id, page, rev, element, actor) => {
        revision(book(id, actor, true), rev);
        check(q('SELECT id FROM notebook_pages WHERE book=? AND id=?').get(id, page));
        const count = q('SELECT COUNT(*) AS n FROM notebook_elements WHERE page=?').get(page).n;
        check(count < 1500);
        const e = { ...element, id: randomUUID() };
        putElement(page, e, count, actor);
        q('UPDATE notebook_books SET rev=rev+1 WHERE id=?').run(id);
        return { id: e.id, rev: rev + 1 };
    });
    const readPage = db.transaction((id, page, actor) => {
        const row = book(id, actor);
        const p = q('SELECT id,pos FROM notebook_pages WHERE id=? AND book=?').get(page, id);
        if (!p) fail(404, '页面不存在');
        return { settings: JSON.parse(row.settings), rev: row.rev, ...p, elements: elements(p.id) };
    });
    const appendPage = db.transaction((id, rev, actor) => {
        revision(book(id, actor, true), rev);
        const count = q('SELECT COUNT(*) AS n FROM notebook_pages WHERE book=?').get(id).n;
        check(count < 200, '本册已达 200 页');
        const page = randomUUID();
        q('INSERT INTO notebook_pages VALUES (?,?,?)').run(page, id, count);
        q('UPDATE notebook_books SET rev=rev+1 WHERE id=?').run(id);
        return { id: page, rev: rev + 1 };
    });
    function pageIds(id, actor) {
        book(id, actor);
        return pages(id);
    }
    return { list, read, readPage, pageIds, create, save, remove, append, appendPage };
}
module.exports = { createStore, OWNER, fail };
