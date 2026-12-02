// Built-in Chinese stationery web fonts + IndexedDB custom font manager (.ttf/.otf/.woff/.woff2).
// Persists imported fonts locally across reloads and across ALL notebooks without modifying backend DB.

export const BUILTIN_FONTS = {
    serif: '宋体 · 古典',
    'sans-serif': '黑体 · 现代',
    monospace: '黄油体 · 等宽',
    cursive: '手写体 · 龙藏',
};

export const FONT_STACKS = {
    serif: '"Noto Serif SC", "Songti SC", "STSongti-SC-Regular", "Source Han Serif SC", "STSong", Georgia, serif',
    'sans-serif': '"Noto Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif',
    monospace: '"JetBrains Mono", "ZCOOL QingKe HuangYou", "SFMono-Regular", Consolas, monospace',
    cursive: '"Long Cang", "Ma Shan Zheng", "Kaiti SC", "STKaiti", "BiauKai", cursive',
};

const DB_NAME = 'cloudrift_notebook_fonts';
const STORE_NAME = 'fonts';
const DB_VERSION = 1;

const loadedFonts = new Map(); // id -> { id, name, family, mime, ext, size, addedAt, buffer }

function openFontDb() {
    return new Promise((resolve, reject) => {
        if (!window.indexedDB) return reject(Error('当前浏览器不支持本地字体存储'));
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME, { keyPath: 'id' });
            }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error || Error('打开字体库失败'));
    });
}

function fontMimeFromName(filename) {
    const ext = String(filename || '').split('.').pop().toLowerCase();
    if (ext === 'woff2') return { ext: 'woff2', mime: 'font/woff2', format: 'woff2' };
    if (ext === 'woff') return { ext: 'woff', mime: 'font/woff', format: 'woff' };
    if (ext === 'otf') return { ext: 'otf', mime: 'font/otf', format: 'opentype' };
    return { ext: 'ttf', mime: 'font/ttf', format: 'truetype' };
}

async function registerFace(record) {
    if (!record || !record.buffer) return;
    try {
        let face;
        try {face=new FontFace(record.family,record.buffer.slice(0));await face.load();}
        catch {const url=URL.createObjectURL(new Blob([record.buffer],{type:record.mime}));try{face=new FontFace(record.family,`url("${url}") format("${record.format}")`);await face.load();}finally{URL.revokeObjectURL(url);}}
        document.fonts.add(face);
        return true;
    } catch (err) {
        console.warn('Custom font load warning:', record.name, err);
        return false;
    }
}

export async function initCustomFonts() {
    try {
        const db = await openFontDb();
        const records = await new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readonly');
            const req = tx.objectStore(STORE_NAME).getAll();
            req.onsuccess = () => resolve(req.result || []);
            req.onerror = () => reject(req.error);
        });
        db.close();
        records.sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
        for (const rec of records) {
            if(await registerFace(rec))loadedFonts.set(rec.id, rec);
        }
    } catch (err) {
        console.warn('Init custom fonts skipped:', err);
    }
    try {await fetchSyncedFonts();} catch(e){console.warn('同步字体读取失败:',e);}
    return listCustomFonts();
}

async function fetchSyncedFonts(){const r=await fetch('/api/notebook-fonts',{cache:'no-store'});if(!r.ok)throw Error('字体库 HTTP '+r.status);const rows=await r.json();for(const m of rows){if(loadedFonts.has(m.id))continue;const f=await fetch('/api/notebook-fonts/'+encodeURIComponent(m.id));if(!f.ok)continue;const rec={...m,buffer:await f.arrayBuffer()};if(!await registerFace(rec))continue;loadedFonts.set(rec.id,rec);try{const db=await openFontDb();await new Promise((ok,no)=>{const tx=db.transaction(STORE_NAME,'readwrite');tx.objectStore(STORE_NAME).put(rec);tx.oncomplete=ok;tx.onerror=()=>no(tx.error);});db.close();}catch(e){console.warn('字体离线缓存失败',e);}}}
export async function syncCustomFonts(){for(const f of listCustomFonts()){const r=await fetch('/api/notebook-fonts/'+encodeURIComponent(f.id),{method:'PUT',headers:{'Content-Type':'application/octet-stream','X-Font-Name':encodeURIComponent(f.name)},body:f.buffer});if(!r.ok)throw Error('字体同步失败：'+f.name+' (HTTP '+r.status+')');}await fetchSyncedFonts();return loadedFonts.size;}

export function listCustomFonts() {
    return [...loadedFonts.values()].sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
}

export function getCustomFont(id) {
    return id ? loadedFonts.get(id) || null : null;
}

export async function importFontFile(file) {
    if (!file) throw Error('请选择字体文件');
    const lower = (file.name || '').toLowerCase();
    if (!/\.(ttf|otf|woff|woff2)$/.test(lower)) {
        throw Error('仅支持 .ttf、.otf、.woff、.woff2 格式的字体文件');
    }
    if (file.size > 35 * 1024 * 1024) {
        throw Error('字体文件不能超过 35 MB');
    }

    const buffer = await file.arrayBuffer();
    const { ext, mime, format } = fontMimeFromName(file.name);
    const cleanName = file.name.replace(/\.[^.]+$/, '').trim().slice(0, 32) || '自定义字体';
    const uid =
        'cf_' +
        Array.from(crypto.getRandomValues(new Uint8Array(6)), (n) => n.toString(16).padStart(2, '0')).join('');
    const family = 'CRFont_' + uid;

    // Validate the font actually parses in this browser before saving
    if(!await registerFace({family,buffer,ext,mime,format,name:cleanName}))throw Error('浏览器无法解析这个字体文件，请确认文件未损坏');

    const record = {
        id: uid,
        name: cleanName,
        family,
        ext,
        mime,
        format,
        size: file.size,
        addedAt: Date.now(),
        buffer,
    };

    const db = await openFontDb();
    await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(record);
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error || Error('保存字体失败'));
    });
    db.close();

    loadedFonts.set(record.id, record);
    return record;
}

export async function deleteCustomFont(id) {
    const rec = loadedFonts.get(id);
    if (!rec) return;
    const remote=await fetch('/api/notebook-fonts/'+encodeURIComponent(id),{method:'DELETE'});if(!remote.ok)throw Error('服务器字体删除失败：HTTP '+remote.status);
    loadedFonts.delete(id);
    try {
        for (const face of document.fonts) {
            if (face.family === rec.family || face.family === `"${rec.family}"`) {
                document.fonts.delete(face);
            }
        }
    } catch {}
    const db = await openFontDb();
    await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(id);
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
    });
    db.close();
}

export function resolveFontFamily(fontKey, customFontId = '') {
    const cf = getCustomFont(customFontId);
    const fallback = FONT_STACKS[fontKey] || fontKey || FONT_STACKS.serif;
    return cf ? `"${cf.family}", ${fallback}` : fallback;
}

function arrayBufferToBase64(buffer) {
    const bytes = new Uint8Array(buffer);
    let bin = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
        bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
}

// Build embedded @font-face CSS for SVG raster export (PNG/PDF) so imported fonts render identically!
export function buildExportFontCss(pageElements = []) {
    const usedIds = new Set();
    for (const el of pageElements) {
        if ((el.type === 'text' || el.type === 'annotation') && el.data?.customFont) {
            usedIds.add(el.data.customFont);
        }
    }
    if (!usedIds.size) return '';
    const rules = [];
    for (const fid of usedIds) {
        const rec = loadedFonts.get(fid);
        if (!rec || !rec.buffer) continue;
        try {
            const b64 = arrayBufferToBase64(rec.buffer);
            rules.push(
                `@font-face{font-family:"${rec.family}";src:url("data:${rec.mime};base64,${b64}") format("${rec.format || 'truetype'}");font-display:block;}`,
            );
        } catch {}
    }
    return rules.join('\n');
}
