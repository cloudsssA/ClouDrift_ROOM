const { test } = require('node:test');
const assert = require('node:assert/strict');
const Database = require('better-sqlite3');
const { createStore, OWNER } = require('../notebook-store');
const role = { type: 'role', id: 'card_1' };
const settings = {
    name: '测试册',
    color: '#938273',
    cover: '',
    material: 'linen',
    spine: 'band',
    paper: 'grid',
    font: 'serif',
    tint: 'mist',
    role: 'card_1',
    access: 'none',
    style: { font: 'serif', size: 20, ink: '#123456', signature: '', stamp: '', sticker: 'leaf', hand: '' },
};
const note = {
    id: 'test_element_1',
    type: 'text',
    x: 10,
    y: 5,
    w: 150,
    h: 100,
    rotation: 10,
    locked: false,
    data: { text: '测试', color: '#123456', font: 'serif', size: 28 },
};
function setup() {
    const db = new Database(':memory:');
    db.exec("CREATE TABLE legacy(v TEXT); INSERT INTO legacy VALUES ('原数据')");
    const store = createStore(db, (k) => k === role.id);
    return { db, store, doc: store.create(settings, OWNER) };
}
test('增量建表可重复运行，保留已有数据', () => {
    const { db, doc } = setup();
    assert.equal(createStore(db, () => false).read(doc.id, OWNER).pages.length, 1);
    assert.equal(db.prepare('SELECT v FROM legacy').get().v, '原数据');
});
test('角色权限按绑定、读写等级和服务端身份生效', () => {
    const { store, doc } = setup(),
        pid = doc.pages[0].id;
    assert.deepEqual(store.list(role), []);
    assert.throws(() => store.read(doc.id, role));
    doc.settings.access = 'read';
    doc.rev = store.save(doc.id, doc, OWNER).rev;
    assert.equal(store.read(doc.id, role).id, doc.id);
    assert.throws(() => store.append(doc.id, pid, doc.rev, note, role));
    doc.settings.access = 'write';
    doc.rev = store.save(doc.id, doc, OWNER).rev;
    for (const actor of [null, { ...role, id: 'card_2' }, { type: 'user', id: 'other' }])
        assert.throws(() => store.append(doc.id, pid, doc.rev, note, actor));
    assert.throws(() => store.remove(doc.id, doc.rev, role));
    assert.throws(() => store.save(doc.id, doc, role));
    store.append(doc.id, pid, doc.rev, { ...note, author: OWNER }, role);
    const copy = store.read(doc.id, OWNER);
    assert.deepEqual(copy.pages[0].elements[0].author, role);
    copy.settings.access = 'none';
    store.save(doc.id, copy, OWNER);
    assert.throws(() => store.read(doc.id, role));
});
test('并发版本与非法元素均回滚，旧版本无法删除，删除只影响该书', () => {
    const { store, doc } = setup(),
        other = store.create(settings, OWNER);
    doc.pages[0].elements.push(note);
    store.save(doc.id, doc, OWNER);
    assert.throws(
        () => store.save(doc.id, doc, OWNER),
        (e) => e.status === 409,
    );
    assert.throws(
        () => store.remove(doc.id, doc.rev, OWNER),
        (e) => e.status === 409,
    );
    const fresh = store.read(doc.id, OWNER),
        bad = structuredClone(fresh);
    bad.pages[0].elements[0].data.text = '半途写入';
    bad.pages.push({ id: other.pages[0].id, elements: [] });
    assert.throws(() => store.save(doc.id, bad, OWNER));
    assert.deepEqual(store.read(doc.id, OWNER), fresh);
    const forged = structuredClone(fresh);
    forged.pages[0].elements[0].author = role;
    store.save(doc.id, forged, OWNER);
    assert.deepEqual(store.read(doc.id, OWNER).pages[0].elements[0].author, OWNER);
    store.remove(doc.id, fresh.rev + 1, OWNER);
    assert.deepEqual(
        store.list(OWNER).map((b) => b.id),
        [other.id],
    );
});
test('角色追加页面遵守版本和权限，读页校验归属', () => {
    const { store, doc } = setup(),
        other = store.create(settings, OWNER);
    assert.throws(() => store.appendPage(doc.id, 0, role));
    doc.settings.access = 'write';
    const { rev } = store.save(doc.id, doc, OWNER);
    const p = store.appendPage(doc.id, rev, role);
    assert.equal(store.readPage(doc.id, p.id, role).pos, 1);
    assert.throws(() => store.readPage(other.id, p.id, OWNER));
    assert.throws(
        () => store.appendPage(doc.id, rev, role),
        (e) => e.status === 409,
    );
});
