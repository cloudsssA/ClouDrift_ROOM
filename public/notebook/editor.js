import { pageNode, svg, stickerNames, PAPER_TINTS, resolvePaperTint, WIDTH, HEIGHT } from './render.js?v=r13';
import {
    STICKER_CATEGORIES,
    STICKER_CATALOG,
    scopedStickerMarkup,
    stickerLabel,
} from './stickers.js?v=r10-assets1';
import {
    BRUSHES,
    INK_SWATCHES,
    brushMeta,
    smoothPath,
    buildFountainRibbon,
} from './brushes.js';
import { download, dataURL, exportPNG, exportPDF, getExportMeta, raster } from './export.js?v=r13';
import { initComm, notifyComm } from './notebook-comm-r13.js?v=r15';
import { requestId, awaitReceipt } from './notebook-share-r12.js?v=1';
import {
    BUILTIN_FONTS,
    initCustomFonts,
    syncCustomFonts,
    listCustomFonts,
    importFontFile,
    deleteCustomFont,
    resolveFontFamily,
} from './fonts.js?v=r13';

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(v, b));

// ==================== 日夜主题兼容（URL 参数优先，其次本地记忆，最后跟随系统） ====================
const THEME_STORAGE = 'cloudrift.notebook.theme';
const urlTheme = new URLSearchParams(location.search).get('theme');

function applyTheme(modeName, persist = false) {
    const root = document.documentElement;
    root.classList.remove('day', 'night');
    if (modeName === 'night' || modeName === 'day') {
        root.classList.add(modeName);
        if (persist) {
            try {
                localStorage.setItem(THEME_STORAGE, modeName);
            } catch {}
        }
    }
    syncThemeButton();
}

function isNightActive() {
    const root = document.documentElement;
    if (root.classList.contains('night')) return true;
    if (root.classList.contains('day')) return false;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches;
}

function syncThemeButton() {
    const btn = $('themeToggle');
    if (!btn) return;
    const night = isNightActive();
    btn.querySelector('.theme-icon').textContent = night ? '☾' : '☀';
    btn.querySelector('.theme-label').textContent = night ? '夜间' : '日间';
    btn.setAttribute('aria-label', night ? '切换到日间主题' : '切换到夜间主题');
}

if (['night', 'day'].includes(urlTheme)) {
    applyTheme(urlTheme, false);
} else {
    let savedTheme = '';
    try {
        savedTheme = localStorage.getItem(THEME_STORAGE) || '';
    } catch {}
    applyTheme(savedTheme, false);
}

$('themeToggle').onclick = () => {
    applyTheme(isNightActive() ? 'day' : 'night', true);
};

// ==================== 常量与状态 ====================
const fonts = BUILTIN_FONTS;
const labels = { stroke: '笔迹', text: '文字', annotation: '批注', sticker: '贴纸', image: '图片' };
const accessLabels = {
    none: { text: '🔒 私藏', cls: '' },
    read: { text: '👁 角色可读', cls: '' },
    write: { text: '✒ 共同书写', cls: 'write' },
};
const DEFAULT_DESIGN = {
    coverFit: 'full',
    frame: 'none',
    ribbon: 'terracotta',
    paperTint: '',
    customFont: '',
    coverZoom: 1,
    coverX: 0,
    coverY: 0,
};

const RIBBON_COLORS = {
    ice: '#9ab9c9',
    plum: '#6f4d70',
    pearl: '#e5dfd2',
    moon: '#a5b8c7',
    key: '#b59859',
    tassel: '#823f50',
    terracotta: '#a64d42',
    gold: '#c89f54',
    sage: '#6e8769',
    navy: '#465d7a',
    rose: '#c17d88',
    none: '',
};

const COVER_SWATCHES = [
    { name: '鼠尾草绿', hex: '#849287' },
    { name: '燕麦亚麻', hex: '#c8baa6' },
    { name: '焦糖拿铁', hex: '#9e7b62' },
    { name: '复古酒红', hex: '#844b4b' },
    { name: '樱雾粉', hex: '#cfa8ab' },
    { name: '雾霾蓝', hex: '#6d8394' },
    { name: '森林墨绿', hex: '#485e50' },
    { name: '暮夜炭', hex: '#3a3d42' },
];

function normalizeDesign(raw) {
    const d = raw && typeof raw === 'object' ? raw : {};
    let fallbackY = 0;
    if (!Number.isFinite(d.coverY)) {
        if (d.coverPos === 'top') fallbackY = 0.65;
        else if (d.coverPos === 'bottom') fallbackY = -0.65;
    }
    const z = Number.isFinite(d.coverZoom) ? Math.max(1, Math.min(2.6, d.coverZoom)) : 1;
    const cx = Number.isFinite(d.coverX) ? Math.max(-1, Math.min(1, d.coverX)) : 0;
    const cy = Number.isFinite(d.coverY) ? Math.max(-1, Math.min(1, d.coverY)) : fallbackY;
    const validTint = PAPER_TINTS.some((t) => t.id === d.paperTint) ? d.paperTint : '';
    return {
        coverFit: ['full', 'polaroid', 'arch', 'oval', 'round', 'portrait', 'landscape', 'stamp', 'gothic', 'cameo'].includes(d.coverFit) ? d.coverFit : DEFAULT_DESIGN.coverFit,
        frame: ['none', 'foil', 'corners', 'deboss', 'doublegold', 'botanical', 'artdeco', 'gothic', 'lace', 'pearl', 'postage'].includes(d.frame) ? d.frame : DEFAULT_DESIGN.frame,
        ribbon: Object.hasOwn(RIBBON_COLORS, d.ribbon) ? d.ribbon : DEFAULT_DESIGN.ribbon,
        paperTint: validTint,
        customFont: typeof d.customFont === 'string' && d.customFont.startsWith('cf_') ? d.customFont : '',
        coverZoom: Math.round(z * 100) / 100,
        coverX: Math.round(cx * 1000) / 1000,
        coverY: Math.round(cy * 1000) / 1000,
    };
}

const defaults = {
    name: '',
    color: '#849287',
    material: 'linen',
    spine: 'stitched',
    cover: '',
    paper: 'dots',
    font: 'serif',
    tint: 'ivory',
    role: '',
    access: 'none',
    design: { ...DEFAULT_DESIGN },
    style: { font: 'serif', size: 24, ink: '#514738', signature: '', stamp: '', sticker: 'leaf', hand: '' },
};

const clone = (o) => JSON.parse(JSON.stringify(o));
const id = () =>
    Array.from(crypto.getRandomValues(new Uint8Array(16)), (n) => n.toString(16).padStart(2, '0')).join('');

let book = null,
    index = 0,
    selected = '',
    roles = [],
    mode = 'select',
    currentBrush = 'gel',
    straightLine = false,
    activeStickerCategory = 'animal',
    customStickers = [],
    manageCustomMode = false,
    pasteStep = 0,
    past = [],
    future = [],
    timer,
    flight,
    dirty = false,
    blocked = false;

let factor = 1,
    pan = { x: 0, y: 0 },
    opening = false,
    writingId = '',
    bindingNew = false,
    pendingExport = null,
    activeSheet = '',
    lastTap = { id: '', time: 0 },
    previewObjectUrl = '',
    previewPeekTimer = null,
    draftCoverCrop = { zoom: 1, x: 0, y: 0 },
    spaceDown = false,
    activeCap = '',
    capSnapshot = null,
    pageLocked = false,
    fontMgrOpen = false;

const brushPrefs = Object.fromEntries(
    BRUSHES.map((b) => [b.id, { width: b.defaultWidth, alpha: b.defaultAlpha }]),
);

const page = () => book.pages[index];
const element = () => page()?.elements.find((e) => e.id === selected);
const say = (s) => {
    $('status').textContent = s;
};
const safe = (fn) => async (event) => {
    try {
        await fn(event);
    } catch (e) {
        say(e.message);
    }
};

function button(parent, label, fn, cls = '') {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.className = cls;
    b.onclick = safe(fn);
    parent.append(b);
    return b;
}

function options(el, values) {
    el.replaceChildren(...Object.entries(values).map(([k, v]) => new Option(v, k)));
}

async function api(path = '', method = 'GET', data) {
    const r = await fetch('/api/notebooks' + path, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: data === undefined ? undefined : JSON.stringify(data),
    });
    const v = await r.json().catch(() => ({}));
    if (!r.ok)
        throw Object.assign(
            Error(v.error || (r.status === 413 ? '这本手账已超过单次保存容量' : '请求失败 ' + r.status)),
            { status: r.status },
        );
    return v;
}

// ==================== 本地草稿与自动保存 ====================
function draftKey() {
    return 'cloudrift.notebook.draft.' + book.id;
}
function clearDraft() {
    try {
        sessionStorage.removeItem(draftKey());
    } catch {}
}
function readDraft() {
    try {
        return sessionStorage.getItem(draftKey());
    } catch {
        return null;
    }
}
function cacheDraft() {
    try {
        sessionStorage.setItem(draftKey(), JSON.stringify(book));
    } catch {}
}
function mark() {
    dirty = true;
    cacheDraft();
    clearTimeout(timer);
    if (!blocked) {
        say('待保存…');
        timer = setTimeout(() => flush().catch(() => {}), 600);
    }
}
async function flush() {
    clearTimeout(timer);
    if (flight) await flight;
    if (blocked) throw Error('保存冲突，请先保留本地副本');
    if (!book || !dirty) return;
    const run = async () => {
        while (dirty) {
            dirty = false;
            say('保存中…');
            try {
                const r = await api('/' + book.id, 'PUT', book);
                book.rev = r.rev;
                if (dirty) cacheDraft();
                else {
                    clearDraft();
                    say('已保存');
                    $('retry').hidden = $('copy').hidden = true;
                }
            } catch (e) {
                dirty = true;
                blocked = e.status === 409;
                cacheDraft();
                say(e.message);
                $('retry').hidden = blocked;
                $('copy').hidden = false;
                throw e;
            }
        }
    };
    flight = run();
    try {
        await flight;
    } finally {
        flight = null;
    }
}

$('retry').onclick = safe(flush);
$('copy').onclick = () =>
    download(
        new Blob([JSON.stringify(book, null, 2)], { type: 'application/json' }),
        book.settings.name + '-本地副本.json',
    );
window.addEventListener('beforeunload', (e) => {
    if (dirty || flight) {
        e.preventDefault();
        e.returnValue = '';
    }
});
document.addEventListener('visibilitychange', () => {
    if (document.hidden && dirty) flush().catch(() => {});
});

// ==================== 撤销 / 重做历史 ====================
const historyPages = new WeakMap();
function snapshot() {
    return {
        index,
        pages: book.pages.map((p) => {
            if (!historyPages.has(p)) historyPages.set(p, clone(p));
            return historyPages.get(p);
        }),
    };
}
function remember(state) {
    past.push(state);
    if (past.length > 35) past.shift();
    future = [];
}
function change(fn) {
    const old = snapshot();
    historyPages.delete(page());
    fn();
    remember(old);
    mark();
    render();
}
function history(from, to) {
    if (!from.length) return;
    to.push(snapshot());
    const state = from.pop();
    book.pages = clone(state.pages);
    index = state.index;
    selected = '';
    mark();
    render();
}

// ==================== 移动端抽屉与贴纸盒面板 ====================
function isMobileLayout() {
    return window.matchMedia('(max-width: 900px)').matches;
}

function closeSheets() {
    activeSheet = '';
    $('tools').classList.remove('sheet-open');
    $('inspector').classList.remove('sheet-open');
    $('stickerStudio').hidden = true;
    $('sheetBackdrop').hidden = true;
    syncMobileDock();
    syncCapsuleUI();
}

function openSheet(name) {
    if (activeSheet === name) {
        closeSheets();
        return;
    }
    closeSheets();
    activeSheet = name;
    if (name === 'brush') {
        $('tools').classList.add('sheet-open');
        $('sheetBackdrop').hidden = false;
    } else if (name === 'layers') {
        $('inspector').classList.add('sheet-open');
        $('sheetBackdrop').hidden = false;
    } else if (name === 'stickers') {
        $('stickerStudio').hidden = false;
        refreshStickers();
        if (isMobileLayout()) $('sheetBackdrop').hidden = false;
    }
    syncMobileDock();
    syncCapsuleUI();
}

function syncMobileDock() {
    for (const btn of $('mobileDock').querySelectorAll('[data-dock]')) {
        const key = btn.dataset.dock;
        const isActive =
            activeSheet === key || (!activeSheet && ['select', 'pen', 'erase'].includes(key) && mode === key);
        btn.classList.toggle('active', isActive);
    }
}

$('sheetBackdrop').onclick = closeSheets;
for (const btn of document.querySelectorAll('[data-close-sheet]')) {
    btn.onclick = closeSheets;
}

$('mobileDock').onclick = (e) => {
    const btn = e.target.closest('[data-dock]');
    if (!btn || !book) return;
    const action = btn.dataset.dock;
    if (['select', 'pen', 'erase'].includes(action)) {
        closeSheets();
        setMode(action);
        return;
    }
    if (action === 'brush' || action === 'stickers' || action === 'layers') {
        openSheet(action);
        return;
    }
    if (action === 'text') {
        closeSheets();
        writing(false);
        return;
    }
    if (action === 'photo') {
        closeSheets();
        $('file').click();
    }
};

// ==================== 笔刷、色盘与实时笔触预览 ====================
function renderBrushUI() {
    const list = $('brushList');
    list.replaceChildren();
    for (const b of BRUSHES) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'brush-btn' + (b.id === currentBrush ? ' active' : '');
        btn.dataset.brush = b.id;
        btn.setAttribute('role', 'radio');
        btn.setAttribute('aria-checked', String(b.id === currentBrush));
        btn.title = `${b.name} · ${b.hint}`;
        btn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${b.icon}</svg><span>${b.short}</span>`;
        btn.onclick = () => selectBrush(b.id);
        list.append(btn);
    }
    $('brushHint').textContent = brushMeta(currentBrush).hint;
}

function renderSwatches() {
    const wrap = $('swatches');
    wrap.replaceChildren();
    const cur = $('ink').value.toLowerCase();
    for (const sw of INK_SWATCHES) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'swatch' + (sw.hex.toLowerCase() === cur ? ' active' : '');
        b.style.setProperty('--sw', sw.hex);
        b.title = sw.name;
        b.setAttribute('aria-label', sw.name);
        b.onclick = () => {
            $('ink').value = sw.hex;
            renderSwatches();
            updateStrokePreview();
            if (mode !== 'pen') setMode('pen');
        };
        wrap.append(b);
    }
}

function updateStrokePreview() {
    const color = $('ink').value;
    const width = Number($('width').value);
    const alpha = Number($('alpha').value) / 100;
    $('widthVal').textContent = width + 'px';
    $('alphaVal').textContent = Math.round(alpha * 100) + '%';

    const previewSvg = $('strokePreview');
    previewSvg.replaceChildren();

    const pts = [];
    for (let i = 0; i <= 24; i++) {
        const t = i / 24;
        const x = 14 + t * 152;
        const y = 17 + Math.sin(t * Math.PI * 2) * 7.5;
        pts.push([x, y]);
    }
    const visualW = Math.min(20, Math.max(1.5, width * 0.72));

    if (currentBrush === 'fountain') {
        const ribbon = buildFountainRibbon(pts, visualW);
        if (ribbon) {
            previewSvg.append(svg('path', { d: ribbon, fill: color, opacity: alpha }));
        }
    } else if (currentBrush === 'crayon') {
        previewSvg.append(
            svg('path', {
                d: smoothPath(pts),
                stroke: color,
                'stroke-width': visualW,
                opacity: alpha * 0.8,
                'stroke-linecap': 'round',
                'stroke-dasharray': '4 1.5 2 1',
                fill: 'none',
            }),
            svg('path', {
                d: smoothPath(pts.map(([x, y], i) => [x + ((i % 2) - 0.5) * 2, y + ((i % 3) - 1) * 1.4])),
                stroke: color,
                'stroke-width': Math.max(1.2, visualW * 0.35),
                opacity: alpha * 0.55,
                'stroke-linecap': 'round',
                'stroke-dasharray': '1.5 3',
                fill: 'none',
            }),
        );
    } else if (currentBrush === 'pencil') {
        previewSvg.append(
            svg('path', {
                d: smoothPath(pts),
                stroke: color,
                'stroke-width': visualW,
                opacity: alpha * 0.72,
                'stroke-linecap': 'round',
                'stroke-dasharray': '2.4 1.2',
                fill: 'none',
            }),
        );
    } else if (currentBrush === 'marker') {
        previewSvg.append(
            svg('path', {
                d: smoothPath(pts),
                stroke: color,
                'stroke-width': visualW,
                opacity: alpha,
                'stroke-linecap': 'square',
                'stroke-linejoin': 'bevel',
                fill: 'none',
                style: 'mix-blend-mode:multiply',
            }),
        );
    } else if (currentBrush === 'highlighter') {
        previewSvg.append(
            svg('path', {
                d: smoothPath(pts),
                stroke: color,
                'stroke-width': Math.max(8, visualW),
                opacity: Math.min(0.62, alpha),
                'stroke-linecap': 'butt',
                fill: 'none',
                style: 'mix-blend-mode:multiply',
            }),
        );
    } else {
        previewSvg.append(
            svg('path', {
                d: smoothPath(pts),
                stroke: color,
                'stroke-width': visualW,
                opacity: alpha,
                'stroke-linecap': 'round',
                'stroke-linejoin': 'round',
                fill: 'none',
            }),
        );
    }
}

function selectBrush(brushId) {
    currentBrush = brushMeta(brushId).id;
    const pref = brushPrefs[currentBrush];
    $('width').value = pref.width;
    $('alpha').value = pref.alpha;
    renderBrushUI();
    updateStrokePreview();
    setMode('pen');
}

$('ink').oninput = () => {
    renderSwatches();
    updateStrokePreview();
    if (mode !== 'pen') setMode('pen');
};

$('width').oninput = () => {
    brushPrefs[currentBrush].width = Number($('width').value);
    updateStrokePreview();
};

$('alpha').oninput = () => {
    brushPrefs[currentBrush].alpha = Number($('alpha').value);
    updateStrokePreview();
};

$('straightLine').onclick = () => {
    straightLine = !straightLine;
    $('straightLine').setAttribute('aria-pressed', String(straightLine));
    if (straightLine && mode !== 'pen') setMode('pen');
};

// ==================== 自定义贴纸库：服务器名称与素材索引为准 ====================
const CUSTOM_STICKERS_KEY = 'cloudrift.notebook.customStickers.v1';
let stickerQueue = Promise.resolve();
function loadCustomStickers() {
    try {const arr=JSON.parse(localStorage.getItem(CUSTOM_STICKERS_KEY)||'[]');if(Array.isArray(arr))customStickers=arr.filter(x=>x&&typeof x.src==='string'&&/^\/uploads\/notebook_[a-f0-9]{16}\.(jpg|png|webp)$/.test(x.src)).slice(0,200);} catch{}
}
function cacheStickers(){try{localStorage.setItem(CUSTOM_STICKERS_KEY,JSON.stringify(customStickers));}catch{}}
function syncStickers(body){
    const run=async()=>{const r=await fetch('/api/notebook-stickers',{method:body?'POST':'GET',cache:'no-store',headers:body?{'Content-Type':'application/json'}:undefined,body:body?JSON.stringify(body):undefined});const data=await r.json().catch(()=>({}));if(!r.ok||!Array.isArray(data))throw Error(data.error||'贴纸同步失败 HTTP '+r.status);customStickers=data;cacheStickers();renderStickerStudio();return data;};
    const task=stickerQueue.then(run);stickerQueue=task.catch(()=>{});return task;
}
function refreshStickers(){return syncStickers().catch(e=>say(e.message+'（保留本地缓存）'));}
function harvestCustomStickersFromDoc(doc) {
    if (!doc || !Array.isArray(doc.pages)) return;
    const known=new Set(),items=[];
    for(const p of doc.pages)for(const el of p.elements||[])if(el.type==='image'&&el.data?.customSticker&&typeof el.data.src==='string'&&!known.has(el.data.src)){
        known.add(el.data.src);items.push({src:el.data.src,name:String(el.data.stickerName||'我的贴纸').slice(0,24),ratio:el.w&&el.h?el.w/el.h:1});
    }
    if(items.length)syncStickers({op:'merge',items:items.slice(0,200)}).catch(e=>say(e.message));
}

async function uploadStickerAsset(file, stickerName) {
    if (!file || (!file.type.startsWith('image/') && !file.name.toLowerCase().endsWith('.svg'))) {
        throw Error('请选择 PNG、WebP、JPG 或 SVG 图片');
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    try {
        await new Promise((res, rej) => {
            img.onload = res;
            img.onerror = () => rej(Error('无法读取这张贴纸图片'));
            img.src = url;
        });
        const nw = img.naturalWidth || 320;
        const nh = img.naturalHeight || 320;
        const scale = Math.min(1, 720 / Math.max(nw, nh));
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(nw * scale));
        c.height = Math.max(1, Math.round(nh * scale));
        const ctx = c.getContext('2d');
        ctx.clearRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0, c.width, c.height);
        // 优先导出 PNG 完整保留透明底；超大不透明图再降级 JPEG
        let blob = await new Promise((r) => c.toBlob(r, 'image/png'));
        if (!blob || blob.size > 5800000) {
            blob = await new Promise((r) => c.toBlob(r, 'image/webp', 0.9));
        }
        if (!blob || blob.size > 5800000) {
            ctx.globalCompositeOperation = 'destination-over';
            ctx.fillStyle = '#fff';
            ctx.fillRect(0, 0, c.width, c.height);
            blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.88));
        }
        if (!blob) throw Error('贴纸压缩失败');
        const r = await api('/media', 'POST', { src: await dataURL(blob) });
        const cleanName = String(stickerName || '我的贴纸').trim().slice(0, 24) || '我的贴纸';
        return {
            id: 'cs_' + id().slice(0, 12),
            name: cleanName,
            src: r.src,
            ratio: Math.round((c.width / c.height) * 1000) / 1000,
            addedAt: Date.now(),
        };
    } finally {
        URL.revokeObjectURL(url);
    }
}

function pasteCustomSticker(item) {
    const ratio = Number.isFinite(item.ratio) && item.ratio > 0 ? item.ratio : 1;
    const base = 152;
    const w = ratio >= 1 ? base : Math.max(44, Math.round(base * ratio));
    const h = ratio >= 1 ? Math.max(44, Math.round(base / ratio)) : base;
    const offset = (pasteStep++ % 5) * 18 - 36;
    add(
        'image',
        w,
        h,
        {
            src: item.src,
            customSticker: true,
            stickerName: item.name,
        },
        offset,
        offset,
    );
    say(`已贴上「${item.name}」`);
    if (isMobileLayout()) closeSheets();
}

// ==================== 原创 SVG 贴纸盒 + 我的自定义贴纸 ====================
function renderStickerStudio() {
    if (!STICKER_CATEGORIES.some(c=>c.id===activeStickerCategory)) activeStickerCategory="animal";
    const category = $('stickerCategory');
    category.replaceChildren(...STICKER_CATEGORIES.map(cat => new Option(`${cat.icon} ${cat.label}${cat.id === 'custom' && customStickers.length ? ` (${customStickers.length})` : ''}`, cat.id)));
    category.value = activeStickerCategory;

    const manageBtn = $('manageCustomStickers');
    if (manageBtn) {
        manageBtn.hidden = activeStickerCategory !== 'custom' || !customStickers.length;
        manageBtn.textContent = manageCustomMode ? '完成' : '管理';
        manageBtn.setAttribute('aria-pressed', String(manageCustomMode));
    }

    const grid = $('stickerGrid');
    grid.replaceChildren();

    if (activeStickerCategory === 'custom') {
        // 上传新贴纸卡片
        const uploadCard = document.createElement('button');
        uploadCard.type = 'button';
        uploadCard.className = 'sticker-card upload-card';
        uploadCard.innerHTML = '<div class="upload-plus">＋</div><span>上传贴纸</span>';
        uploadCard.onclick = () => $('customStickerFile').click();
        grid.append(uploadCard);

        if (!customStickers.length) {
            const empty = document.createElement('div');
            empty.className = 'custom-empty-hint';
            empty.textContent =
                '上传手机或电脑里的透明底 PNG / 抠图贴纸 / 表情包，一次上传全本通用，换其他日记本也能直接取用 ✿';
            grid.append(empty);
            return;
        }

        for (const item of customStickers) {
            const card = document.createElement('div');
            card.className = 'sticker-card';
            card.role = 'button';
            card.tabIndex = 0;
            card.title = manageCustomMode ? `点击右上角删除「${item.name}」` : `贴上「${item.name}」`;

            const thumb = document.createElement('div');
            thumb.className = 'sticker-thumb checkerboard';
            const img = document.createElement('img');
            img.src = item.src;
            img.alt = item.name;
            img.loading = 'lazy';
            thumb.append(img);

            const label = document.createElement('span');
            label.textContent = item.name;

            card.append(thumb, label);

            if (manageCustomMode) {
                const del = document.createElement('button');
                del.type = 'button';
                del.className = 'custom-del-badge';
                del.textContent = '✕';
                del.title = `从贴纸库移除「${item.name}」`;
                del.onclick = safe(async (ev) => {
                    ev.stopPropagation();
                    await syncStickers({op:'delete',src:item.src});
                    if (!customStickers.length) manageCustomMode = false;
                    renderStickerStudio();
                    say(`已从贴纸库移除「${item.name}」`);
                });
                const rename = document.createElement('button');
                rename.type = 'button';
                rename.className = 'custom-rename-badge';
                rename.textContent = '改名';
                rename.onclick = safe(async (ev) => {
                    ev.stopPropagation();
                    const name = prompt('贴纸名称（最多24字）', item.name);
                    if (name === null || !name.trim()) return;
                    await syncStickers({op:'rename',src:item.src,name:name.trim().slice(0,24)});
                    say(`已改名为「${name.trim().slice(0,24)}」`);
                });
                card.append(rename, del);
            } else {
                card.onclick = () => pasteCustomSticker(item);
                card.onkeydown = (ev) => {
                    if (ev.key === 'Enter' || ev.key === ' ') {
                        ev.preventDefault();
                        pasteCustomSticker(item);
                    }
                };
            }
            grid.append(card);
        }
        return;
    }

    const items = STICKER_CATALOG.filter((item) => item.category === activeStickerCategory && !item.hidden);
    for (const item of items) {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'sticker-card';
        card.title = `贴上「${item.name}」`;

        const thumb = document.createElement('div');
        thumb.className = 'sticker-thumb';
        const iconSvg = svg('svg', {
            viewBox: item.viewBox || '0 0 100 100',
            preserveAspectRatio: 'xMidYMid meet',
        });
        iconSvg.innerHTML = scopedStickerMarkup(item, `thumb_${item.id}`);
        thumb.append(iconSvg);

        const label = document.createElement('span');
        label.textContent = item.name;

        card.append(thumb, label);
        card.onclick = () => {
            const offset = (pasteStep++ % 5) * 18 - 36;
            add('sticker', item.w, item.h, { key: item.key, variant: item.id }, offset, offset);
            say(`已贴上「${item.name}」`);
            if (isMobileLayout()) closeSheets();
        };
        grid.append(card);
    }
}

$('stickerCategory').onchange = (e) => {
    activeStickerCategory = e.target.value;
    manageCustomMode = false;
    renderStickerStudio();
    $('stickerGrid').scrollTop = 0;
};
$('openStickers').onclick = () => openSheet('stickers');
$('closeStickers').onclick = closeSheets;
$('uploadStickerBtn').onclick = () => $('customStickerFile').click();
$('manageCustomStickers').onclick = () => {
    manageCustomMode = !manageCustomMode;
    renderStickerStudio();
};

$('customStickerFile').onchange = safe(async (e) => {
    const files = [...(e.target.files || [])];
    e.target.value = '';
    if (!files.length) return;
    activeStickerCategory = 'custom';
    manageCustomMode = false;
    let added = 0;
    for (let i = 0; i < files.length; i++) {
        say(`正在上传自定义贴纸 (${i + 1}/${files.length})…`);
        const defaultName = files[i].name.replace(/\.[^.]+$/, '').trim().slice(0, 24) || '我的贴纸';
        const name = prompt(`给第 ${i + 1}/${files.length} 张贴纸命名（取消则跳过）`, defaultName);
        if (name === null) continue;
        const asset = await uploadStickerAsset(files[i], name.trim() || defaultName);
        await syncStickers({op:'upsert',item:asset});
        added++;
    }
    renderStickerStudio();
    say(`已加入 ${added} 张自定义贴纸（所有日记本通用）`);
});

// ==================== 实体书本渲染器（书架与预览台共用，支持自由缩放拖动构图） ====================
function computeCoverMetrics(artEl, imgEl, zoom) {
    const bw = artEl.clientWidth;
    const bh = artEl.clientHeight;
    const nw = imgEl.naturalWidth;
    const nh = imgEl.naturalHeight;
    if (!bw || !bh || !nw || !nh) return null;
    const baseScale = Math.max(bw / nw, bh / nh);
    const sW = nw * baseScale * zoom;
    const sH = nh * baseScale * zoom;
    return {
        sW,
        sH,
        maxDx: Math.max(0, (sW - bw) / 2),
        maxDy: Math.max(0, (sH - bh) / 2),
    };
}

function applyCoverImageTransform(artEl, imgEl, crop) {
    if (!artEl || !imgEl) return null;
    const zoom = Math.max(1, Math.min(2.6, crop.zoom ?? 1));
    const cx = Math.max(-1, Math.min(1, crop.x ?? 0));
    const cy = Math.max(-1, Math.min(1, crop.y ?? 0));
    const m = computeCoverMetrics(artEl, imgEl, zoom);
    if (!m) return null;
    const tx = cx * m.maxDx;
    const ty = cy * m.maxDy;
    imgEl.style.width = m.sW + 'px';
    imgEl.style.height = m.sH + 'px';
    imgEl.style.transform = `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px))`;
    return m;
}

const coverCropObservers = new WeakMap();

function buildBookShell(s, { coverUrl = s.cover, onOpen = null, ariaLabel = '', cropOverride = null } = {}) {
    const design = normalizeDesign(s.design);
    const crop = cropOverride || { zoom: design.coverZoom, x: design.coverX, y: design.coverY };
    const shell = document.createElement('div');
    shell.className = 'book-shell';
    shell.dataset.tint = resolvePaperTint(s).id;
    shell.dataset.paper = s.paper || 'dots';

    const pagesBlock = document.createElement('div');
    pagesBlock.className = 'book-pages-block';
    pagesBlock.setAttribute('aria-hidden', 'true');
    const lines = document.createElement('span');
    lines.className = 'underleaf-lines';
    pagesBlock.append(lines);
    shell.append(pagesBlock);

    const cover = document.createElement('button');
    cover.type = 'button';
    cover.className = [
        'cover',
        s.material || 'linen',
        s.spine || 'stitched',
        'fit-' + design.coverFit,
        'frame-' + design.frame,
        coverUrl ? 'has-photo' : '',
        'ribbon-' + design.ribbon,
    ]
        .filter(Boolean)
        .join(' ');
    cover.style.setProperty('--cloth', s.color || '#849287');
    if (RIBBON_COLORS[design.ribbon]) {
        cover.style.setProperty('--ribbon-color', RIBBON_COLORS[design.ribbon]);
    }
    if (ariaLabel) cover.setAttribute('aria-label', ariaLabel);

    const face = document.createElement('span');
    face.className = 'cover-face';
    face.setAttribute('aria-hidden', 'true');

    const art = document.createElement('span');
    art.className = 'cover-art' + (coverUrl ? '' : ' no-photo');

    let imgEl = null;
    if (coverUrl) {
        imgEl = document.createElement('img');
        imgEl.className = 'cover-img';
        imgEl.alt = '';
        imgEl.draggable = false;
        imgEl.src = coverUrl;
        const sync = () => applyCoverImageTransform(art, imgEl, crop);
        imgEl.addEventListener('load', sync);
        const ro = new ResizeObserver(sync);
        ro.observe(art);
        coverCropObservers.set(art, ro);
        art.append(imgEl);
        requestAnimationFrame(sync);
    }

    const texture = document.createElement('span');
    texture.className = 'cover-texture';

    const spineEl = document.createElement('span');
    spineEl.className = 'cover-spine';

    const frameEl = document.createElement('span');
    frameEl.className = 'cover-frame';

    const sheen = document.createElement('span');
    sheen.className = 'cover-sheen';

    face.append(art, texture, spineEl, frameEl, sheen);

    const ribbon = document.createElement('span');
    ribbon.className = 'cover-ribbon';
    ribbon.setAttribute('aria-hidden', 'true');

    cover.append(face, ribbon);
    if (onOpen) cover.onclick = safe(onOpen);

    shell.append(cover);
    return { shell, cover, art, imgEl };
}

// ==================== 书架界面与轻掀小动画 ====================
async function shelf() {
    if (opening) return;
    const discard = blocked;
    if (discard && !confirm('返回书架将关闭当前编辑。请先下载本地副本。继续返回？')) return;
    closeSheets();
    opening = true;
    $('editor').inert = true;
    let books;
    try {
        if (!discard) await flush();
        books = await api();
        if (discard) clearDraft();
    } finally {
        opening = false;
        $('editor').inert = false;
    }
    book = null;
    dirty = blocked = false;
    document.body.classList.remove('in-editor');
    $('retry').hidden = $('copy').hidden = true;
    $('editor').hidden = true;
    $('shelf').hidden = false;
    $('books').replaceChildren();
    say(books.length + ' 本笔记本');

    for (const item of books) {
        const s = item.settings,
            box = document.createElement('article');
        box.className = 'volume';
        $('books').append(box);

        let bookShell = null;
        const triggerOpen = async () => {
            if (opening) return;
            opening = true;
            bookShell.classList.add('opening');
            try {
                const [doc] = await Promise.all([
                    api('/' + item.id),
                    new Promise((r) => setTimeout(r, 340)),
                ]);
                open(doc);
            } finally {
                opening = false;
                bookShell.classList.remove('opening');
            }
        };

        const stage = document.createElement('div');
        stage.className = 'book-stage';
        const built = buildBookShell(s, {
            onOpen: triggerOpen,
            ariaLabel: '打开《' + s.name + '》',
        });
        bookShell = built.shell;
        stage.append(bookShell);
        box.append(stage);

        const ledge = document.createElement('div');
        ledge.className = 'shelf-ledge';
        ledge.setAttribute('aria-hidden', 'true');
        box.append(ledge);

        const nameplate = button(box, s.name, triggerOpen, 'shelf-nameplate');
        nameplate.title = s.name;

        const foot = document.createElement('div');
        foot.className = 'bookfoot';
        box.append(foot);

        const badgeInfo = accessLabels[s.access] || accessLabels.none;
        const badge = document.createElement('span');
        badge.className = 'access-pill' + (badgeInfo.cls ? ' ' + badgeInfo.cls : '');
        badge.textContent = badgeInfo.text;
        foot.append(badge);

        button(
            foot,
            '删除',
            async () => {
                if (confirm('删除《' + s.name + '》及其全部页面？此操作无法撤销。')) {
                    await api('/' + item.id, 'DELETE', { rev: item.rev });
                    await shelf();
                }
            },
            'danger-soft',
        );
    }

    if (!books.length) button($('books'), '＋ 第一本手账', () => binding(true), 'empty');
}

function open(doc) {
    book = doc;
    index = 0;
    selected = '';
    past = [];
    future = [];
    pasteStep = 0;
    blocked = dirty = false;
    closeSheets();

    const cached = readDraft();
    if (cached) {
        try {
            const local = JSON.parse(cached);
            if (confirm('这个标签页留有未确认保存的草稿。恢复草稿？')) {
                book = local;
                blocked = local.rev !== doc.rev;
                dirty = true;
            } else clearDraft();
        } catch {
            clearDraft();
        }
    }

    harvestCustomStickersFromDoc(book);
    document.body.classList.add('in-editor');
    $('shelf').hidden = true;
    $('editor').hidden = false;
    $('copy').hidden = !dirty;
    $('retry').hidden = true;
    say(blocked ? '草稿与服务器版本冲突，可下载本地副本' : '已保存');
    syncPageLockUI();
    resetView();
    setMode('select');
    render('open');
    requestAnimationFrame(() => layout());
    setTimeout(() => layout(), 120);
    if (dirty && !blocked) mark();
}

$('back').onclick = safe(shelf);

// ==================== 视图缩放与布局（Procreate 级固定纸面 + 双指缩放平移） ====================
function getPaperBaseSize() {
    const v = $('viewport');
    if (!v.clientWidth || !v.clientHeight) return { w: 0, h: 0 };
    // Phone: fit a complete 3:4 page; use full width whenever height permits.
    const w = isMobileLayout() ? Math.min(v.clientWidth, v.clientHeight * WIDTH / HEIGHT) : Math.min(v.clientWidth * 0.94, v.clientHeight * 0.94 * (WIDTH / HEIGHT));
    return { w, h: (w * HEIGHT) / WIDTH };
}

function clampPanToViewport(nextFactor = factor, nextPan = pan) {
    if (!isMobileLayout() && nextFactor <= 1.005) return { x: 0, y: 0 };
    const v = $('viewport');
    const base = getPaperBaseSize();
    if (!base.w || !v.clientWidth) return { x: 0, y: 0 };
    const scaledW = base.w * nextFactor;
    const scaledH = base.h * nextFactor;
    const bleed = isMobileLayout() ? 0 : 28;
    const maxPanX = Math.max(0, (scaledW - v.clientWidth) / 2 + bleed);
    const maxPanY = Math.max(0, (scaledH - v.clientHeight) / 2 + bleed);
    return {
        x: clamp(nextPan.x, -maxPanX, maxPanX),
        y: clamp(nextPan.y, -maxPanY, maxPanY),
    };
}

function minViewFactor() {
    if (!isMobileLayout()) return 1;
    const base = getPaperBaseSize();
    return base.h ? Math.min(0.75, $('viewport').clientHeight / base.h) : 0.75;
}

function resetView(animate = false) {
    factor = 1;
    pan = { x: 0, y: 0 };
    if (animate) {
        const p = $('paper');
        p.classList.add('paper-snap');
        setTimeout(() => p.classList.remove('paper-snap'), 260);
    }
    layout();
}

function layout() {
    const base = getPaperBaseSize();
    if (!base.w) return;
    pan = clampPanToViewport(factor, pan);
    const p = $('paper');
    p.style.width = base.w + 'px';
    p.style.height = base.h + 'px';
    const center = isMobileLayout() ? 'translate(-50%, -50%) ' : '';
    p.style.transform = `${center}translate(${pan.x}px,${pan.y}px) scale(${factor})`;
    const pct = Math.round(factor * 100) + '%';
    if ($('zoomLabel')) $('zoomLabel').textContent = pct;
    const pill = $('zoomPill');
    if (pill) {
        const showPill = Math.abs(factor - 1) > 0.02;
        pill.hidden = !showPill;
        if (showPill) pill.textContent = pct + ' · 复位';
    }
}

function syncPageLockUI() {
    const btn = $('pageLock');
    if (!btn) return;
    btn.setAttribute('aria-pressed', String(pageLocked));
    btn.textContent = pageLocked ? '🔒 已锁页' : '🔓 锁页';
}

new ResizeObserver(layout).observe($('viewport'));
window.visualViewport?.addEventListener('resize', () => layout());

$('pageLock').onclick = () => {
    pageLocked = !pageLocked;
    syncPageLockUI();
    say(pageLocked ? '已锁定页面：双指不会缩放纸页，选中素材后可直接双指缩放旋转' : '已解锁页面：双指可自由缩放和平移纸页');
};

$('zoomOut').onclick = () => {
    if (pageLocked) {
        say('页面已锁定，点「🔒 已锁页」解除后再缩放纸页');
        return;
    }
    factor = clamp(factor * 0.85, minViewFactor(), 4);
    layout();
};
$('zoomIn').onclick = () => {
    if (pageLocked) {
        say('页面已锁定，点「🔒 已锁页」解除后再缩放纸页');
        return;
    }
    factor = clamp(factor * 1.18, minViewFactor(), 4);
    layout();
};
$('zoomLabel').onclick = () => resetView(true);
$('zoomPill').onclick = (e) => {
    e.stopPropagation();
    resetView(true);
};

// ==================== 渲染当前页、对页与图层 ====================
function applyBookChrome() {
    const s = book.settings;
    const design = normalizeDesign(s.design);
    $('title').textContent = s.name;
    document.documentElement.style.setProperty('--book-cloth', s.color || '#849287');
    $('spread').dataset.material = s.material || 'linen';
    $('spread').dataset.spine = s.spine || 'stitched';



    const badge = $('roleBadge');
    const info = accessLabels[s.access] || accessLabels.none;
    badge.hidden = false;
    badge.textContent = info.text;
    $("r10SharePage").hidden = !s.role || s.access === "none";
}

function render(turnAnim = '') {
    if (!book) return;
    applyBookChrome();

    const adjacent = index % 2 ? index - 1 : index + 1;
    const hasFacing = Boolean(book.pages[adjacent]);
    const activeSide = hasFacing ? (adjacent < index ? 'right' : 'left') : 'single';
    $('spread').dataset.activeSide = activeSide === 'single' ? 'right' : activeSide;

    const node = pageNode(page(), book.settings, selected, { side: activeSide });
    if (turnAnim === 'open') node.classList.add('turn-open');
    else if (turnAnim === 'next') node.classList.add('turn-next');
    else if (turnAnim === 'prev') node.classList.add('turn-prev');
    $('paper').replaceChildren(node);

    const facing = $('facing');
    facing.hidden = !hasFacing;
    facing.replaceChildren();
    if (hasFacing) {
        const facingSide = adjacent < index ? 'left' : 'right';
        facing.append(pageNode(book.pages[adjacent], book.settings, '', { side: facingSide }));
        facing.onclick = () => turn(adjacent);
        facing.style.order = adjacent < index ? '0' : '2';
    }

    $('pages').replaceChildren(
        ...book.pages.map((p, i) => new Option(`第 ${i + 1} / ${book.pages.length} 页`, i)),
    );
    $('pages').value = index;
    $('prev').disabled = $('earlier').disabled = index === 0;
    $('next').disabled = $('later').disabled = index === book.pages.length - 1;
    $('dropPage').disabled = book.pages.length === 1;
    $('addPage').disabled = book.pages.length >= 200;
    $('undo').disabled = !past.length;
    $('redo').disabled = !future.length;
    $('r11Undo').disabled = !past.length;
    $('r11Redo').disabled = !future.length;

    const elems = page().elements;
    $('layerCount').textContent = String(elems.length);
    const layers = $('layers');
    layers.replaceChildren();

    if (!elems.length) {
        const empty = document.createElement('div');
        empty.className = 'layers-empty';
        empty.textContent = '这一页还是空白的，提笔写点什么或贴一张贴纸吧 ✿';
        layers.append(empty);
    } else {
        const visualList = elems.slice().reverse();
        visualList.forEach((e, vIdx) => {
            const isSelected = selected === e.id;
            const row = document.createElement('div');
            row.className = 'layer-row' + (isSelected ? ' active' : '');
            row.dataset.id = e.id;
            row.dataset.vidx = String(vIdx);

            const head = document.createElement('div');
            head.className = 'layer-head';

            const grip = document.createElement('button');
            grip.type = 'button';
            grip.className = 'layer-grip';
            grip.textContent = '⋮⋮';
            grip.title = '按住上下拖动调整图层顺序';
            grip.setAttribute('aria-label', '拖动调整顺序');
            grip.onpointerdown = (ev) => startLayerDrag(ev, row, vIdx);

            const item = document.createElement('button');
            item.type = 'button';
            item.className = 'layer-main';

            if (e.type === 'stroke') {
                const dot = document.createElement('span');
                dot.className = 'layer-dot';
                dot.style.background = e.data.color;
                item.append(dot);
            } else {
                const ic = document.createElement('span');
                ic.className = 'layer-icon';
                ic.textContent =
                    e.type === 'sticker'
                        ? '✿'
                        : e.type === 'image'
                          ? e.data?.customSticker
                              ? '★'
                              : '🖼'
                          : e.type === 'annotation'
                            ? '❝'
                            : 'T';
                item.append(ic);
            }

            const titleSpan = document.createElement('span');
            titleSpan.className = 'layer-text';
            const prefix = e.locked ? '🔒 ' : '';
            if (e.type === 'text' || e.type === 'annotation') {
                titleSpan.textContent = prefix + (e.data.text.trim().slice(0, 14) || labels[e.type]);
            } else if (e.type === 'sticker') {
                titleSpan.textContent = prefix + stickerLabel(e.data);
            } else if (e.type === 'stroke') {
                titleSpan.textContent = prefix + brushMeta(e.data.brush || 'gel').name + '笔迹';
            } else if (e.type === 'image' && e.data?.customSticker) {
                titleSpan.textContent = prefix + (customStickers.find(x=>x.src===e.data.src)?.name || e.data.stickerName || '自定义贴纸');
            } else {
                titleSpan.textContent = prefix + labels[e.type];
            }
            item.append(titleSpan);

            if (e.author?.type === 'role') {
                const tag = document.createElement('span');
                tag.className = 'layer-author';
                tag.textContent = '角色';
                item.append(tag);
            }

            item.onclick = () => {
                selected = isSelected ? '' : e.id;
                if (selected) setMode('select');
                render();
            };

            head.append(grip, item);
            row.append(head);

            // 点击图层即展开快捷操作条（可视化调节透明度/属性 + 一键删除）
            if (isSelected) {
                const qbar = document.createElement('div');
                qbar.className = 'layer-quickbar';

                const tuneBtn = document.createElement('button');
                tuneBtn.type = 'button';
                tuneBtn.className = 'accent-soft';
                tuneBtn.textContent = '💧 调透明/样式';
                tuneBtn.onclick = () => {
                    if (isMobileLayout()) closeSheets();
                    openCapsuleControl('opacity');
                };
                qbar.append(tuneBtn);

                const lockBtn = document.createElement('button');
                lockBtn.type = 'button';
                lockBtn.textContent = e.locked ? '🔓 解锁' : '🔒 锁定';
                lockBtn.onclick = () =>
                    change(() => {
                        const target = page().elements.find((el) => el.id === e.id);
                        if (target) target.locked = !target.locked;
                    });
                qbar.append(lockBtn);

                const delBtn = document.createElement('button');
                delBtn.type = 'button';
                delBtn.className = 'danger-soft';
                delBtn.textContent = '🗑 删除';
                delBtn.disabled = e.locked;
                delBtn.title = e.locked ? '已锁定，请先解锁再删除' : '删除这个图层';
                delBtn.onclick = () =>
                    change(() => {
                        page().elements = page().elements.filter((el) => el.id !== e.id);
                        selected = '';
                    });
                qbar.append(delBtn);

                row.append(qbar);
            }

            layers.append(row);
        });
    }

    const e = element();
    $('properties').hidden = !e;
    if (e) {
        const isStroke = e.type === 'stroke';
        const opPct = Math.round(getElementOpacity(e) * 100);
        $('propOpacity').value = String(opPct);
        $('propOpacity').disabled = e.locked;
        $('propOpacityVal').textContent = opPct + '%';
        $('lock').textContent = e.locked ? '🔓 解锁' : '🔒 锁定';
        for (const key of ['remove', 'duplicate', 'up', 'down', 'transform', 'editText']) {
            $(key).disabled = e.locked;
        }
        $('editText').hidden = !['text', 'annotation'].includes(e.type);
        $('duplicate').hidden = isStroke;
        $('propNumbers').hidden = isStroke;
        $('strokeLockedNote').hidden = !isStroke;
        $('angle').value = Math.round(e.rotation);
        $('scale').value = 100;
    } else {
        activeCap = '';
        capSnapshot = null;
    }
    syncCapsuleUI();
    layout();
}

// ==================== 图层透明度 & 实时悬浮胶囊气泡控制 ====================
function getElementOpacity(el) {
    if (!el || !el.data) return 1;
    return Number.isFinite(el.data.opacity) ? clamp(el.data.opacity, 0.05, 1) : 1;
}

function previewElementOpacity(el, op) {
    const node = $('paper')?.querySelector(`[data-id="${el.id}"]`);
    if (!node) return;
    const content = node.querySelector('[data-content]');
    if (!content) return;
    if (el.type === 'stroke') {
        const child = content.firstElementChild;
        if (child) child.setAttribute('opacity', String(op));
    } else {
        content.setAttribute('opacity', String(op));
    }
}

function commitElementOpacity(op) {
    const cur = element();
    if (!cur || cur.locked) return;
    const next = Math.round(clamp(op, 0.05, 1) * 100) / 100;
    if (Math.abs(getElementOpacity(cur) - next) < 0.005) {
        render();
        return;
    }
    change(() => {
        cur.data.opacity = next;
    });
}

$('propOpacity').oninput = () => {
    const cur = element();
    if (!cur || cur.locked) return;
    const val = Number($('propOpacity').value);
    $('propOpacityVal').textContent = val + '%';
    previewElementOpacity(cur, val / 100);
    const capBtn = $('quickCapsules')?.querySelector('[data-cap="opacity"] span');
    if (capBtn) capBtn.textContent = val + '%';
};

$('propOpacity').onchange = () => {
    commitElementOpacity(Number($('propOpacity').value) / 100);
};

function syncCapsuleUI() {
    const stage = $('capsuleStage');
    if (!stage) return;
    const cur = book ? element() : null;
    const blockedBySheet = Boolean(activeSheet);
    stage.hidden = !cur || blockedBySheet;
    if (stage.hidden) {
        $('capsulePopover').hidden = true;
        return;
    }

    const isStroke = cur.type === 'stroke';
    const isText = ['text', 'annotation'].includes(cur.type);
    const opPct = Math.round(getElementOpacity(cur) * 100);

    const setCap = (name, { hidden = false, disabled = false, active = false, text = null } = {}) => {
        const b = $('quickCapsules').querySelector(`[data-cap="${name}"]`);
        if (!b) return;
        b.hidden = hidden;
        b.disabled = disabled;
        b.classList.toggle('active', active);
        if (text !== null) {
            const sp = b.querySelector('span');
            if (sp) sp.textContent = text;
        }
    };

    if (cur.locked && ['opacity', 'scale', 'angle'].includes(activeCap)) activeCap = '';
    if (isStroke && ['scale', 'angle'].includes(activeCap)) activeCap = '';

    setCap('opacity', { disabled: cur.locked, active: activeCap === 'opacity', text: opPct + '%' });
    setCap('scale', { hidden: isStroke, disabled: cur.locked, active: activeCap === 'scale' });
    setCap('angle', { hidden: isStroke, disabled: cur.locked, active: activeCap === 'angle', text: Math.round(cur.rotation) + '°' });
    setCap('edit', { hidden: !isText, disabled: cur.locked });
    setCap('duplicate', { hidden: isStroke, disabled: cur.locked });
    setCap('lock', { text: cur.locked ? '解锁' : '锁定' });
    setCap('delete', { disabled: cur.locked });

    const pop = $('capsulePopover');
    if (!activeCap) {
        pop.hidden = true;
        return;
    }
    pop.hidden = false;
    const slider = $('capSlider');
    if (activeCap === 'opacity') {
        $('capSliderLabel').textContent = '透明度';
        slider.min = '5';
        slider.max = '100';
        slider.value = String(opPct);
        $('capSliderVal').textContent = opPct + '%';
        $('capSliderReset').textContent = '100%';
    } else if (activeCap === 'scale') {
        $('capSliderLabel').textContent = '大小';
        slider.min = '30';
        slider.max = '250';
        slider.value = '100';
        $('capSliderVal').textContent = '100%';
        $('capSliderReset').textContent = '重置';
    } else if (activeCap === 'angle') {
        $('capSliderLabel').textContent = '角度';
        slider.min = '-180';
        slider.max = '180';
        const deg = Math.round(cur.rotation);
        slider.value = String(clamp(deg, -180, 180));
        $('capSliderVal').textContent = deg + '°';
        $('capSliderReset').textContent = '回正';
    }
}

function openCapsuleControl(name) {
    const cur = element();
    if (!cur || cur.locked) return;
    if (activeCap === name) {
        activeCap = '';
        capSnapshot = null;
    } else {
        activeCap = name;
        capSnapshot = {
            w: cur.w,
            h: cur.h,
            cx: cur.x + cur.w / 2,
            cy: cur.y + cur.h / 2,
            rot: cur.rotation,
            size: cur.data.size,
        };
    }
    syncCapsuleUI();
}

$('quickCapsules').onclick = (ev) => {
    const btn = ev.target.closest('[data-cap]');
    if (!btn || btn.disabled) return;
    const cur = element();
    if (!cur) return;
    const action = btn.dataset.cap;

    if (action === 'opacity' || action === 'scale' || action === 'angle') {
        openCapsuleControl(action);
        return;
    }
    if (action === 'edit') {
        activeCap = '';
        writing(true);
        return;
    }
    if (action === 'duplicate') {
        activeCap = '';
        $('duplicate').click();
        return;
    }
    if (action === 'lock') {
        activeCap = '';
        $('lock').click();
        return;
    }
    if (action === 'delete') {
        activeCap = '';
        $('remove').click();
        return;
    }
    if (action === 'done') {
        activeCap = '';
        selected = '';
        render();
    }
};

$('capSlider').oninput = () => {
    const cur = element();
    if (!cur || cur.locked || !activeCap) return;
    const val = Number($('capSlider').value);
    const node = $('paper')?.querySelector(`[data-id="${cur.id}"]`);

    if (activeCap === 'opacity') {
        $('capSliderVal').textContent = val + '%';
        $('propOpacity').value = String(val);
        $('propOpacityVal').textContent = val + '%';
        previewElementOpacity(cur, val / 100);
        const sp = $('quickCapsules').querySelector('[data-cap="opacity"] span');
        if (sp) sp.textContent = val + '%';
    } else if (activeCap === 'scale' && capSnapshot) {
        const k = clamp(val / 100, 0.3, 2.5);
        $('capSliderVal').textContent = Math.round(k * 100) + '%';
        if (node) {
            node.setAttribute(
                'transform',
                `translate(${capSnapshot.cx} ${capSnapshot.cy}) rotate(${cur.rotation}) scale(${k}) translate(${-capSnapshot.w / 2} ${-capSnapshot.h / 2})`,
            );
        }
    } else if (activeCap === 'angle') {
        $('capSliderVal').textContent = val + '°';
        $('angle').value = String(val);
        const sp = $('quickCapsules').querySelector('[data-cap="angle"] span');
        if (sp) sp.textContent = val + '°';
        if (node) {
            node.setAttribute(
                'transform',
                `translate(${cur.x} ${cur.y}) rotate(${val} ${cur.w / 2} ${cur.h / 2})`,
            );
        }
    }
};

$('capSlider').onchange = () => {
    const cur = element();
    if (!cur || cur.locked || !activeCap) return;
    const val = Number($('capSlider').value);

    if (activeCap === 'opacity') {
        commitElementOpacity(val / 100);
    } else if (activeCap === 'scale' && capSnapshot) {
        const k = clamp(val / 100, 0.3, 2.5);
        if (Math.abs(k - 1) > 0.005) {
            const snap = capSnapshot;
            change(() => {
                cur.w = Math.max(14, Math.min(4800, Math.round(snap.w * k * 100) / 100));
                cur.h = Math.max(14, Math.min(4800, Math.round(snap.h * k * 100) / 100));
                cur.x = Math.round((snap.cx - cur.w / 2) * 100) / 100;
                cur.y = Math.round((snap.cy - cur.h / 2) * 100) / 100;
                if (cur.data.size && snap.size) {
                    cur.data.size = Math.min(120, Math.max(8, Math.round(snap.size * k * 10) / 10));
                }
            });
            capSnapshot = {
                w: cur.w,
                h: cur.h,
                cx: cur.x + cur.w / 2,
                cy: cur.y + cur.h / 2,
                rot: cur.rotation,
                size: cur.data.size,
            };
        }
    } else if (activeCap === 'angle') {
        if (Math.abs(cur.rotation - val) > 0.1) {
            change(() => {
                cur.rotation = val;
            });
        }
    }
};

$('capSliderReset').onclick = () => {
    const cur = element();
    if (!cur || cur.locked || !activeCap) return;
    if (activeCap === 'opacity') {
        commitElementOpacity(1);
    } else if (activeCap === 'scale') {
        $('capSlider').value = '100';
        $('capSliderVal').textContent = '100%';
        render();
    } else if (activeCap === 'angle') {
        if (cur.rotation !== 0) {
            change(() => {
                cur.rotation = 0;
            });
        }
    }
};

// 兼容手机触屏与桌面鼠标的指针式图层拖拽排序
function startLayerDrag(ev, sourceRow, fromVIdx) {
    if (ev.button !== 0 || !book) return;
    const elems = page().elements;
    if (elems.length < 2) return;
    ev.preventDefault();
    ev.stopPropagation();

    const grip = ev.currentTarget;
    grip.setPointerCapture(ev.pointerId);
    sourceRow.classList.add('is-dragging');

    const container = $('layers');
    let targetSlot = fromVIdx; // 0..elems.length in visual list

    const clearMarkers = () => {
        for (const r of container.querySelectorAll('.layer-row')) {
            r.classList.remove('drop-before', 'drop-after');
        }
    };

    const updateTarget = (clientY) => {
        clearMarkers();
        const rows = [...container.querySelectorAll('.layer-row')];
        if (!rows.length) return;
        let slot = rows.length;
        for (let i = 0; i < rows.length; i++) {
            const rect = rows[i].getBoundingClientRect();
            const mid = rect.top + rect.height / 2;
            if (clientY < mid) {
                slot = i;
                break;
            }
        }
        targetSlot = slot;
        if (slot < rows.length) {
            rows[slot].classList.add('drop-before');
        } else {
            rows[rows.length - 1].classList.add('drop-after');
        }
    };

    const onMove = (mEv) => {
        if (mEv.pointerId !== ev.pointerId) return;
        updateTarget(mEv.clientY);
        // Auto-scroll layers list near top/bottom edges
        const crect = container.getBoundingClientRect();
        if (mEv.clientY < crect.top + 28) container.scrollTop -= 8;
        else if (mEv.clientY > crect.bottom - 28) container.scrollTop += 8;
    };

    const onEnd = (endEv) => {
        if (endEv.pointerId !== ev.pointerId) return;
        grip.removeEventListener('pointermove', onMove);
        grip.removeEventListener('pointerup', onEnd);
        grip.removeEventListener('pointercancel', onCancel);
        clearMarkers();
        sourceRow.classList.remove('is-dragging');

        const insertVIdx = targetSlot > fromVIdx ? targetSlot - 1 : targetSlot;
        if (insertVIdx !== fromVIdx) {
            change(() => {
                const visual = page().elements.slice().reverse();
                const [moved] = visual.splice(fromVIdx, 1);
                visual.splice(clamp(insertVIdx, 0, visual.length), 0, moved);
                page().elements = visual.reverse();
            });
        }
    };

    const onCancel = (cEv) => {
        if (cEv.pointerId !== ev.pointerId) return;
        grip.removeEventListener('pointermove', onMove);
        grip.removeEventListener('pointerup', onEnd);
        grip.removeEventListener('pointercancel', onCancel);
        clearMarkers();
        sourceRow.classList.remove('is-dragging');
    };

    grip.addEventListener('pointermove', onMove);
    grip.addEventListener('pointerup', onEnd);
    grip.addEventListener('pointercancel', onCancel);
}

function setMode(value) {
    mode = value;
    for (const b of $('modes').children) b.classList.toggle('active', b.dataset.mode === mode);
    $('viewport').style.cursor =
        mode === 'pen' ? 'crosshair' : mode === 'erase' ? 'cell' : 'default';
    syncMobileDock();
}

$('modes').onclick = (e) => {
    const btn = e.target.closest('[data-mode]');
    if (btn) setMode(btn.dataset.mode);
};
$('fit').onclick = resetView;

function turn(i) {
    if (i < 0 || i >= book.pages.length || i === index) return;
    const dir = i > index ? 'next' : 'prev';
    cancelGesture();
    index = i;
    selected = '';
    resetView();
    render(dir);
}

$('pages').onchange = (e) => turn(Number(e.target.value));
$('prev').onclick = () => turn(index - 1);
$('next').onclick = () => turn(index + 1);

$('addPage').onclick = () =>
    change(() => {
        book.pages.splice(++index, 0, { id: id(), elements: [] });
        selected = '';
        resetView();
    });

$('dropPage').onclick = () => {
    if (confirm('删除当前页？可以随时撤销恢复。'))
        change(() => {
            book.pages.splice(index, 1);
            index = Math.min(index, book.pages.length - 1);
            selected = '';
        });
};

function shiftPage(delta) {
    change(() => {
        const [p] = book.pages.splice(index, 1);
        index += delta;
        book.pages.splice(index, 0, p);
    });
}
$('earlier').onclick = () => shiftPage(-1);
$('later').onclick = () => shiftPage(1);
$('undo').onclick = () => history(past, future);
$('redo').onclick = () => history(future, past);
$('r11Undo').onclick = $('undo').onclick;
$('r11Redo').onclick = $('redo').onclick;

$('lock').onclick = () =>
    change(() => {
        element().locked = !element().locked;
    });

$('duplicate').onclick = () => {
    const cur = element();
    if (!cur || cur.locked || cur.type === 'stroke') return;
    const copy = clone(cur);
    copy.id = id();
    copy.x = clamp(copy.x + 20, -copy.w + 15, WIDTH - 15);
    copy.y = clamp(copy.y + 20, -copy.h + 15, HEIGHT - 15);
    delete copy.author;
    delete copy.created;
    delete copy.modified;
    delete copy.layer;
    change(() => {
        page().elements.push(copy);
        selected = copy.id;
    });
};

$('remove').onclick = () =>
    change(() => {
        page().elements = page().elements.filter((e) => e.id !== selected);
        selected = '';
    });

function layer(delta) {
    const a = page().elements,
        i = a.indexOf(element()),
        j = i + delta;
    if (j >= 0 && j < a.length)
        change(() => {
            [a[i], a[j]] = [a[j], a[i]];
        });
}
$('up').onclick = () => layer(1);
$('down').onclick = () => layer(-1);

$('transform').onclick = safe(() => {
    const e = element(),
        k = Number($('scale').value) / 100,
        angle = Number($('angle').value);
    if (
        !(
            k > 0 &&
            k <= 5 &&
            Math.abs(angle) <= 360 &&
            Math.max(e.w, e.h) * k <= 5000 &&
            Math.min(e.w, e.h) * k >= 0.01
        )
    )
        throw Error('缩放或角度超出范围');
    change(() => {
        const cx = e.x + e.w / 2;
        const cy = e.y + e.h / 2;
        e.w *= k;
        e.h *= k;
        e.x = cx - e.w / 2;
        e.y = cy - e.h / 2;
        e.rotation = angle;
        if (e.data.size) e.data.size = Math.min(120, Math.max(8, Math.round(e.data.size * k * 10) / 10));
    });
});

function add(type, w, h, data, ox = 0, oy = 0) {
    const e = {
        id: id(),
        type,
        x: clamp((WIDTH - w) / 2 + ox, 12, Math.max(12, WIDTH - w - 12)),
        y: clamp((HEIGHT - h) / 2 + oy, 12, Math.max(12, HEIGHT - h - 12)),
        w,
        h,
        rotation: 0,
        locked: false,
        data,
    };
    change(() => {
        page().elements.push(e);
        selected = e.id;
    });
    setMode('select');
}

options($('stickers'), stickerNames);
$('sticker').onclick = () => add('sticker', 112, 112, { key: $('stickers').value });

// ==================== 图片上传 ====================
async function upload(file) {
    if (!file || !file.type.startsWith('image/')) throw Error('请选择图片文件');
    const url = URL.createObjectURL(file),
        img = new Image();
    try {
        await new Promise((res, rej) => {
            img.onload = res;
            img.onerror = () => rej(Error('浏览器无法解码这张图片'));
            img.src = url;
        });
        const scale = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(img.naturalWidth * scale));
        c.height = Math.max(1, Math.round(img.naturalHeight * scale));
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        let blob = await new Promise((r) => c.toBlob(r, 'image/png'));
        if (!blob || blob.size > 5900000) {
            const ctx = c.getContext('2d');
            ctx.globalCompositeOperation = 'destination-over';
            ctx.fillStyle = '#fff';
            ctx.fillRect(0, 0, c.width, c.height);
            blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.88));
        }
        if (!blob) throw Error('图片转换失败');
        const r = await api('/media', 'POST', { src: await dataURL(blob) });
        return { ...r, ratio: c.width / c.height };
    } finally {
        URL.revokeObjectURL(url);
    }
}

$('photo').onclick = () => $('file').click();
$('file').onchange = safe(async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    const target = page();
    say('读取图片…');
    const r = await upload(file);
    if (!book || page() !== target) throw Error('页面已切换，请在目标页重新添加图片');
    const w = Math.min(380, 480 * r.ratio);
    add('image', w, w / r.ratio, { src: r.src });
});

// ==================== 文字弹窗、自定义字体导入与装帧弹窗 ====================
const wf = $('writingForm').elements,
    bf = $('bindingForm').elements;

function encodeFontValue(fontKey, customFontId = '') {
    if (customFontId && listCustomFonts().some((f) => f.id === customFontId)) {
        return 'custom:' + customFontId;
    }
    return Object.hasOwn(fonts, fontKey) ? fontKey : 'serif';
}

function decodeFontValue(val) {
    if (typeof val === 'string' && val.startsWith('custom:')) {
        return { font: 'sans-serif', customFont: val.slice(7) };
    }
    return { font: Object.hasOwn(fonts, val) ? val : 'serif', customFont: '' };
}

function populateFontSelect(selectEl, includeCustom = true) {
    if (!selectEl) return;
    const prev = selectEl.value;
    selectEl.replaceChildren();

    const builtinGroup = document.createElement('optgroup');
    builtinGroup.label = '内置字体';
    for (const [k, label] of Object.entries(fonts)) {
        builtinGroup.append(new Option(label, k));
    }
    selectEl.append(builtinGroup);

    const customList = includeCustom ? listCustomFonts() : [];
    if (customList.length) {
        const customGroup = document.createElement('optgroup');
        customGroup.label = '我的导入字体（全本通用）';
        for (const f of customList) {
            customGroup.append(new Option('★ ' + f.name, 'custom:' + f.id));
        }
        selectEl.append(customGroup);
    }

    if (prev && [...selectEl.options].some((o) => o.value === prev)) {
        selectEl.value = prev;
    }
}

function refreshAllFontSelects() {
    populateFontSelect(wf.font, true);
    populateFontSelect(bf.font, true);
    options(bf.styleFont, fonts);
    renderCustomFontManager();
    syncWritingPreview();
}

function renderCustomFontManager() {
    const list = listCustomFonts();
    const toggleBtn = $('toggleFontMgr');
    const box = $('customFontList');
    if (toggleBtn) {
        toggleBtn.hidden = !list.length;
        toggleBtn.textContent = fontMgrOpen ? '收起字体' : `已导入 (${list.length})`;
    }
    if (!box) return;
    if (!list.length || !fontMgrOpen) {
        box.hidden = true;
        return;
    }
    box.hidden = false;
    box.replaceChildren();
    for (const f of list) {
        const chip = document.createElement('span');
        chip.className = 'font-chip';
        const nameSpan = document.createElement('span');
        nameSpan.textContent = f.name;
        nameSpan.style.fontFamily = `"${f.family}", sans-serif`;
        const del = document.createElement('button');
        del.type = 'button';
        del.textContent = '✕';
        del.title = `移除字体「${f.name}」`;
        del.onclick = safe(async () => {
            if (!confirm(`移除「${f.name}」的本机字体及服务器同步副本？其他设备已缓存的字体不受影响。`)) return;
            await deleteCustomFont(f.id);
            if (!listCustomFonts().length) fontMgrOpen = false;
            refreshAllFontSelects();
            if (book) render();
            say(`已移除字体「${f.name}」`);
        });
        chip.append(nameSpan, del);
        box.append(chip);
    }
}

function syncWritingPreview() {
    if (!wf.words) return;
    const { font, customFont } = decodeFontValue(wf.font.value);
    wf.words.style.fontFamily = resolveFontFamily(font, customFont);
    const sz = clamp(Number(wf.size.value) || 24, 14, 42);
    wf.words.style.fontSize = sz + 'px';
}

wf.font.addEventListener('change', syncWritingPreview);
wf.size.addEventListener('input', syncWritingPreview);

$('toggleFontMgr').onclick = () => {
    fontMgrOpen = !fontMgrOpen;
    renderCustomFontManager();
};

for (const btn of document.querySelectorAll('[data-import-font]')) {
    btn.onclick = () => $('fontFileInput').click();
}

$('r13SyncFonts').onclick = safe(async()=>{if(!confirm('将此设备已导入的字体同步到自己的 ClouDrift 服务器，供其他设备使用？请仅同步有权保存的字体。'))return;say('同步字体中…');const n=await syncCustomFonts();refreshAllFontSelects();if(book)render();say('字体同步完成（'+n+' 个）');});

$('fontFileInput').onchange = safe(async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    say(`正在导入字体「${file.name}」…`);
    const rec = await importFontFile(file);
    refreshAllFontSelects();
    const encoded = 'custom:' + rec.id;
    if ($('writing').open) {
        wf.font.value = encoded;
        syncWritingPreview();
    } else if ($('binding').open) {
        bf.font.value = encoded;
    }
    if (book) render();
    say(`已导入字体「${rec.name}」（所有日记本通用）`);
});


function writing(edit) {
    const e = edit ? element() : null,
        d = e?.data;
    writingId = e?.id || '';
    refreshAllFontSelects();
    const bookDefaultCustom = normalizeDesign(book?.settings?.design).customFont;
    wf.words.value = d?.text || '';
    wf.font.value = encodeFontValue(
        d?.font || book.settings.font,
        d ? d.customFont || '' : bookDefaultCustom,
    );
    wf.color.value = d?.color || $('ink').value;
    wf.size.value = d?.size || 26;
    wf.card.value = d?.card || 'plain';
    syncWritingPreview();
    $('writing').showModal();
    wf.words.focus();
}

$('text').onclick = () => writing(false);
$('editText').onclick = () => writing(true);

$('writingForm').onsubmit = (e) => {
    e.preventDefault();
    const card = wf.card.value || 'plain';
    const { font, customFont } = decodeFontValue(wf.font.value);
    const prevOpacity = writingId ? element()?.data?.opacity : undefined;
    const data = {
        text: wf.words.value,
        font,
        color: wf.color.value,
        size: Number(wf.size.value),
        ...(customFont ? { customFont } : {}),
        ...(card !== 'plain' ? { card } : {}),
        ...(Number.isFinite(prevOpacity) && prevOpacity < 0.999 ? { opacity: prevOpacity } : {}),
    };
    if (writingId)
        change(() => {
            element().data = data;
        });
    else
        add(
            'text',
            430,
            Math.min(
                840,
                Math.max(
                    130,
                    (data.text.split('\n').length + Math.ceil(data.text.length / 14)) * data.size * 1.38 +
                        (card === 'plain' ? 12 : 34),
                ),
            ),
            data,
        );
    $('writing').close();
};

for (const b of document.querySelectorAll('[data-close]')) b.onclick = () => b.closest('dialog').close();

function clearPreviewObjectUrl() {
    if (previewObjectUrl) {
        URL.revokeObjectURL(previewObjectUrl);
        previewObjectUrl = '';
    }
}

function syncCoverCropControls(hasPhoto) {
    const bar = $('coverCropBar');
    if (bar) bar.hidden = !hasPhoto;
    $('coverZoom').value = String(Math.round(draftCoverCrop.zoom * 100));
    $('coverZoomVal').textContent = Math.round(draftCoverCrop.zoom * 100) + '%';
    const mount = $('coverPreviewMount');
    if (mount) mount.classList.toggle('can-crop', Boolean(hasPhoto));
}

function renderPaperTintSwatches() {
    const wrap = $('paperTintSwatches');
    if (!wrap) return;
    wrap.replaceChildren();
    const activeId = bf.paperTint.value || 'ivory';
    const activeTint = PAPER_TINTS.find((t) => t.id === activeId) || PAPER_TINTS[0];
    if ($('paperTintLabel')) $('paperTintLabel').textContent = activeTint.name;
    bf.tint.value = activeTint.base;

    for (const t of PAPER_TINTS) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'paper-tint-btn' + (t.id === activeTint.id ? ' active' : '');
        b.setAttribute('role', 'radio');
        b.setAttribute('aria-checked', String(t.id === activeTint.id));
        b.title = t.name;

        const chip = document.createElement('span');
        chip.className = 'tint-chip';
        chip.style.setProperty('--tint-bg', t.bg);

        const label = document.createElement('span');
        label.textContent = t.name.slice(0, 4);

        b.append(chip, label);
        b.onclick = () => {
            bf.paperTint.value = t.id;
            bf.tint.value = t.base;
            renderPaperTintSwatches();
            refreshCoverPreview();
        };
        wrap.append(b);
    }
}

function renderCoverSwatches() {
    const wrap = $('coverSwatches');
    if (!wrap) return;
    wrap.replaceChildren();
    const cur = (bf.color.value || '').toLowerCase();
    for (const sw of COVER_SWATCHES) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'swatch' + (sw.hex.toLowerCase() === cur ? ' active' : '');
        b.style.setProperty('--sw', sw.hex);
        b.title = sw.name;
        b.setAttribute('aria-label', sw.name);
        b.onclick = () => {
            bf.color.value = sw.hex;
            renderCoverSwatches();
            refreshCoverPreview();
        };
        wrap.append(b);
    }
}

function triggerPreviewPeek() {
    const shell = $('coverPreviewMount')?.querySelector('.book-shell');
    if (!shell) return;
    clearTimeout(previewPeekTimer);
    shell.classList.add('opening');
    previewPeekTimer = setTimeout(() => {
        shell.classList.remove('opening');
    }, 680);
}

function bindPreviewCropGestures(coverEl, artEl, imgEl) {
    const pointers = new Map();
    let modeCrop = null;

    const pairDist = () => {
        const [a, b] = [...pointers.values()];
        return {
            x: (a.x + b.x) / 2,
            y: (a.y + b.y) / 2,
            d: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)),
        };
    };

    coverEl.onpointerdown = (ev) => {
        if (ev.button !== 0) return;
        ev.preventDefault();
        coverEl.setPointerCapture(ev.pointerId);
        pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
        $('coverPreviewMount').classList.add('is-panning');

        if (pointers.size === 2) {
            modeCrop = {
                type: 'pinch',
                base: pairDist(),
                startZoom: draftCoverCrop.zoom,
                startX: draftCoverCrop.x,
                startY: draftCoverCrop.y,
            };
            return;
        }
        if (pointers.size === 1) {
            modeCrop = {
                type: 'drag',
                startClientX: ev.clientX,
                startClientY: ev.clientY,
                startX: draftCoverCrop.x,
                startY: draftCoverCrop.y,
            };
        }
    };

    coverEl.onpointermove = (ev) => {
        if (!pointers.has(ev.pointerId) || !modeCrop) return;
        pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });

        if (modeCrop.type === 'pinch' && pointers.size === 2) {
            const cur = pairDist();
            draftCoverCrop.zoom = clamp(
                Math.round(((modeCrop.startZoom * cur.d) / modeCrop.base.d) * 100) / 100,
                1,
                2.6,
            );
            const m = computeCoverMetrics(artEl, imgEl, draftCoverCrop.zoom);
            if (m) {
                const dx = cur.x - modeCrop.base.x;
                const dy = cur.y - modeCrop.base.y;
                if (m.maxDx > 1) draftCoverCrop.x = clamp(modeCrop.startX + dx / m.maxDx, -1, 1);
                if (m.maxDy > 1) draftCoverCrop.y = clamp(modeCrop.startY + dy / m.maxDy, -1, 1);
            }
            applyCoverImageTransform(artEl, imgEl, draftCoverCrop);
            syncCoverCropControls(true);
            return;
        }

        if (modeCrop.type === 'drag' && pointers.size === 1) {
            const m = computeCoverMetrics(artEl, imgEl, draftCoverCrop.zoom);
            if (!m) return;
            const dx = ev.clientX - modeCrop.startClientX;
            const dy = ev.clientY - modeCrop.startClientY;
            if (m.maxDx > 1) {
                draftCoverCrop.x = Math.round(clamp(modeCrop.startX + dx / m.maxDx, -1, 1) * 1000) / 1000;
            }
            if (m.maxDy > 1) {
                draftCoverCrop.y = Math.round(clamp(modeCrop.startY + dy / m.maxDy, -1, 1) * 1000) / 1000;
            }
            applyCoverImageTransform(artEl, imgEl, draftCoverCrop);
        }
    };

    const endCrop = (ev) => {
        pointers.delete(ev.pointerId);
        if (!pointers.size) {
            modeCrop = null;
            $('coverPreviewMount').classList.remove('is-panning');
        }
    };
    coverEl.onpointerup = endCrop;
    coverEl.onpointercancel = endCrop;
    coverEl.onlostpointercapture = endCrop;
}

function refreshCoverPreview() {
    const mount = $('coverPreviewMount');
    if (!mount) return;
    const baseCover = bindingNew ? '' : book?.settings?.cover || '';
    const coverUrl = bf.clear.checked ? '' : previewObjectUrl || baseCover;
    const previewSettings = {
        name: bf.name.value.trim() || '未命名手账',
        color: bf.color.value || '#849287',
        material: bf.material.value || 'linen',
        spine: bf.spine.value || 'stitched',
        paper: bf.paper.value || 'dots',
        tint: bf.tint.value || 'ivory',
        cover: coverUrl,
        design: {
            coverFit: bf.coverFit.value || 'full',
            frame: bf.frame.value || 'none',
            ribbon: bf.ribbon.value || 'terracotta',
            paperTint: bf.paperTint.value || 'ivory',
            coverZoom: draftCoverCrop.zoom,
            coverX: draftCoverCrop.x,
            coverY: draftCoverCrop.y,
        },
    };
    const { shell, cover, art, imgEl } = buildBookShell(previewSettings, {
        coverUrl,
        onOpen: coverUrl ? null : triggerPreviewPeek,
        ariaLabel: coverUrl ? '拖动调整封面图片构图' : '点击试看掀盖动画',
        cropOverride: draftCoverCrop,
    });
    mount.replaceChildren(shell);
    $('coverPreviewName').textContent = previewSettings.name;
    syncCoverCropControls(Boolean(coverUrl));
    if (coverUrl && imgEl) {
        bindPreviewCropGestures(cover, art, imgEl);
    }
}

$('previewPeek').onclick = triggerPreviewPeek;

$('coverZoom').oninput = () => {
    draftCoverCrop.zoom = clamp(Number($('coverZoom').value) / 100, 1, 2.6);
    $('coverZoomVal').textContent = Math.round(draftCoverCrop.zoom * 100) + '%';
    const art = $('coverPreviewMount')?.querySelector('.cover-art');
    const img = $('coverPreviewMount')?.querySelector('.cover-img');
    if (art && img) applyCoverImageTransform(art, img, draftCoverCrop);
};

$('coverCropReset').onclick = () => {
    draftCoverCrop = { zoom: 1, x: 0, y: 0 };
    syncCoverCropControls(true);
    const art = $('coverPreviewMount')?.querySelector('.cover-art');
    const img = $('coverPreviewMount')?.querySelector('.cover-img');
    if (art && img) applyCoverImageTransform(art, img, draftCoverCrop);
};

for (const fieldName of ['name', 'color', 'material', 'spine', 'paper', 'tint', 'frame', 'ribbon', 'coverFit', 'clear']) {
    const ctrl = bf.namedItem(fieldName);
    if (!ctrl) continue;
    const handler = () => {
        if (fieldName === 'color') renderCoverSwatches();
        refreshCoverPreview();
    };
    ctrl.addEventListener('input', handler);
    ctrl.addEventListener('change', handler);
}

bf.image.addEventListener('change', () => {
    clearPreviewObjectUrl();
    const file = bf.image.files?.[0];
    if (file && file.type.startsWith('image/')) {
        previewObjectUrl = URL.createObjectURL(file);
        bf.clear.checked = false;
        draftCoverCrop = { zoom: 1, x: 0, y: 0 };
    }
    refreshCoverPreview();
});

$('binding').addEventListener('close', () => {
    clearTimeout(previewPeekTimer);
    clearPreviewObjectUrl();
});

async function binding(isNew) {
    roles = await api('/roles');
    bindingNew = isNew;
    clearPreviewObjectUrl();
    const s = isNew ? defaults : book.settings;
    const d = normalizeDesign(s.design);
    draftCoverCrop = { zoom: d.coverZoom, x: d.coverX, y: d.coverY };
    bf.role.replaceChildren(new Option('仅自己', ''), ...roles.map((r) => new Option(r.name, r.key)));
    if (s.role && !roles.some((r) => r.key === s.role)) bf.role.add(new Option('已移除的角色', s.role));
    refreshAllFontSelects();
    for (const k of ['name', 'color', 'material', 'spine', 'paper', 'tint', 'role', 'access'])
        bf.namedItem(k).value = s[k];
    bf.font.value = encodeFontValue(s.font, d.customFont);
    for (const k of ['coverFit', 'frame', 'ribbon']) bf.namedItem(k).value = d[k];
    const resolvedTint = resolvePaperTint(s);
    bf.paperTint.value = resolvedTint.id;
    bf.tint.value = resolvedTint.base;
    for (const [field, key] of Object.entries({
        styleFont: 'font',
        size: 'size',
        styleInk: 'ink',
        signature: 'signature',
        stamp: 'stamp',
        fav: 'sticker',
        hand: 'hand',
    }))
        bf[field].value = s.style[key];
    bf.image.value = '';
    bf.clear.checked = false;
    bf.role.onchange();
    renderCoverSwatches();
    renderPaperTintSwatches();
    refreshCoverPreview();
    $('binding').showModal();
}

bf.role.onchange = () => {
    bf.access.disabled = !bf.role.value;
    if (!bf.role.value) bf.access.value = 'none';
};
$('new').onclick = safe(() => binding(true));
$('settings').onclick = safe(() => binding(false));
initComm(()=>book?.settings?.role || '');
$('r10SharePage').onclick = safe(async () => {
    if (!book || !book.settings.role || book.settings.access === 'none') throw Error('请先绑定角色并授予阅读权限');
    const target = book.settings.role, name = roles.find(r => r.key === target)?.name || target;
    const currentBook = book, currentPage = page();
    const dlg = $('r11ShareDialog'), form = dlg.querySelector('form');
    $('r11ShareTarget').textContent = `《${book.settings.name}》 · 第 ${index + 1} 页 → ${name}`;
    form.reset(); dlg.returnValue = 'cancel';
    const choice = await new Promise(resolve => {
        dlg.addEventListener('close', () => resolve(dlg.returnValue === 'send' ? form.elements.r11Mode.value : ''), {once:true});
        dlg.showModal();
    });
    if (!choice) return;
    const btn = $('r10SharePage'); btn.disabled = true;
    try {
        await flush();
        const check = () => {
            if (book !== currentBook || page() !== currentPage || book.settings.role !== target || book.settings.access === 'none') throw Error('页面或角色已切换，请重新分享');
        };
        check();
        const snapshotPage = clone(currentPage), snapshotSettings = clone(book.settings);
        const revision = book.rev;
        const summary = choice === 'image' ? '' : snapshotPage.elements.map(el => {
            const d = el.data || {};
            if (el.type === 'text' || el.type === 'annotation') return '[' + (el.author?.type === 'role' ? '角色' : '文字/批注') + '] ' + String(d.text || '');
            if (el.type === 'sticker') return '[贴纸] ' + stickerLabel(d);
            if (el.type === 'image') return d.customSticker ? '[自定义贴纸] '+(customStickers.find(x=>x.src===d.src)?.name||d.stickerName||'未命名') : '[图片素材，未识别]';
            if (el.type === 'stroke') return '[笔迹，未识别]';
            return '';
        }).filter(Boolean).join('\n');
        if (summary.length > 18000) throw Error('本页摘要超过 18000 字符，请拆页后发送');
        const imageData = choice === 'summary' ? '' : await dataURL(await raster(snapshotPage, snapshotSettings));
        if (imageData.length > 8000000) throw Error('整页图片过大，请使用摘要模式或减少图片素材');
        check();
        if (book.rev !== revision || dirty) throw Error('页面已修改，请保存后重新分享');
        const id = requestId();
        let result = null, response = null;
        try {
            response = await fetch('/api/chat?contact=' + encodeURIComponent(target), {
                method:'POST', headers:{'Content-Type':'application/json'},
                body:JSON.stringify({content:summary,imageData,notebookShare:{bookId:book.id,pageId:currentPage.id,mode:choice,revision,requestId:id}})
            });
            result = await response.json();
        } catch {} // transport failure is not proof of failed delivery
        if(response && !response.ok && result && result.success===false) throw Error(result.message || 'HTTP '+response.status);
        if(response && !response.ok && [401,403,404,409,413].includes(response.status)) throw Error('HTTP '+response.status+'，请求未获接受');
        say('正在确认分享状态…');
        if(result?.accepted) notifyComm(target,'已分享给 '+name,'等待角色回复 · 点击打开通讯');
        const receipt=await awaitReceipt(id,r=>{if(r.state==='processing')say('已保存分享 · 等待角色回复');});
        if(!receipt){say('分享状态未确认，请先查看通讯');notifyComm(target,'分享状态待确认','连接可能中断；请核对通讯，不要重复发送');}
        else if(receipt.state==='model_replied'||receipt.state==='reply_saved'){say('角色已回复');notifyComm(target,'✉ '+name+' 已回复','点击在笔记本内查看通讯');}
        else if(receipt.state==='mcp_queued'){say('已分享，等待 MCP 回复');notifyComm(target,'已发给 '+name,'已进入 MCP 队列 · 点击打开通讯');}
        else {say('分享处理异常，请核对通讯');notifyComm(target,'分享处理异常','消息可能已保存，请先查看通讯或日志');}
    } catch(e) {
        say('分享异常：' + e.message); alert('分享异常：' + e.message + '\n如请求已经发出，请先核对通讯和运行日志。');
    } finally { btn.disabled = false; }
});

$('bindingForm').onsubmit = safe(async (e) => {
    e.preventDefault();
    const submit = e.submitter;
    if (submit.disabled) return;
    submit.disabled = true;
    try {
        const s = clone(bindingNew ? defaults : book.settings);
        for (const k of ['name', 'color', 'material', 'spine', 'paper', 'tint', 'font', 'role', 'access'])
            s[k] = bf.namedItem(k).value;
        s.name = s.name.trim();
        if (!s.name) throw Error('请填写书名');
        const pickedTint = PAPER_TINTS.find((t) => t.id === bf.paperTint.value) || PAPER_TINTS[0];
        const decodedBookFont = decodeFontValue(bf.font.value);
        s.font = decodedBookFont.font;
        s.tint = pickedTint.base;
        s.design = {
            coverFit: bf.coverFit.value,
            frame: bf.frame.value,
            ribbon: bf.ribbon.value,
            paperTint: pickedTint.id,
            customFont: decodedBookFont.customFont,
            coverZoom: Math.round(draftCoverCrop.zoom * 100) / 100,
            coverX: Math.round(draftCoverCrop.x * 1000) / 1000,
            coverY: Math.round(draftCoverCrop.y * 1000) / 1000,
        };
        s.style = {
            font: bf.styleFont.value,
            size: Number(bf.size.value),
            ink: bf.styleInk.value,
            signature: bf.signature.value,
            stamp: bf.stamp.value,
            sticker: bf.fav.value,
            hand: bf.hand.value,
        };
        if (bf.clear.checked) {
            s.cover = '';
            s.design.coverZoom = 1;
            s.design.coverX = 0;
            s.design.coverY = 0;
        } else if (bf.image.files.length) {
            s.cover = (await upload(bf.image.files[0])).src;
        }
        if (bindingNew) open(await api('', 'POST', s));
        else {
            book.settings = s;
            mark();
            render();
        }
        $('binding').close();
    } catch (err) {
        alert(err.message);
    } finally {
        submit.disabled = false;
    }
});

// ==================== 单页 PNG / 整本 PDF 导出前二次确认 ====================
function promptExport(kind) {
    if (!book) return;
    const meta = getExportMeta(kind, book, index);
    pendingExport = kind;
    $('exportBadge').textContent = meta.badge;
    $('exportTitle').textContent = meta.title;
    $('exportFilename').textContent = meta.filename;
    $('exportDetail').textContent = meta.detail;
    $('exportNote').textContent = meta.note;
    $('exportConfirm').showModal();
}

async function runConfirmedExport(kind) {
    const btn = kind === 'png' ? $('png') : $('pdf');
    btn.disabled = true;
    $('png').disabled = $('pdf').disabled = true;
    try {
        say(kind === 'png' ? '正在渲染高清单页 PNG…' : '正在合成整本手账 PDF…');
        if (kind === 'png') {
            await exportPNG(clone(page()), clone(book.settings), index);
            say('单页 PNG 已保存到本地');
        } else {
            await exportPDF(clone(book), say);
            say('整本 PDF 已保存到本地');
        }
    } finally {
        $('png').disabled = $('pdf').disabled = false;
        btn.disabled = false;
    }
}

$('png').onclick = () => promptExport('png');
$('pdf').onclick = () => promptExport('pdf');

$('exportConfirmForm').onsubmit = safe(async (e) => {
    e.preventDefault();
    const kind = pendingExport;
    pendingExport = null;
    $('exportConfirm').close();
    if (kind) await runConfirmedExport(kind);
});

$('exportCancel').onclick = () => {
    pendingExport = null;
    $('exportConfirm').close();
    say('已取消导出');
};
$('exportConfirm').oncancel = () => {
    pendingExport = null;
    say('已取消导出');
};

// ==================== 画布手势：防幽灵触点双指缩放、锁页双指缩放素材、单指稳定取消选中 ====================
const viewport = $('viewport'),
    touches = new Map();
let gesture = null,
    multi = false;

// One source of truth for all pointers. Explicit capture keeps touch events on the
// stable viewport even when render() replaces the selected SVG element.
window.addEventListener('blur', () => { if (touches.size) cancelGesture(); });
window.addEventListener('pagehide', () => { if (touches.size) cancelGesture(); });

function paperPoint(e) {
    const r = $('paper').getBoundingClientRect();
    return {
        x: ((e.clientX - r.left) * WIDTH) / r.width,
        y: ((e.clientY - r.top) * HEIGHT) / r.height,
    };
}

function hitHandle(e) {
    return document
        .elementsFromPoint(e.clientX, e.clientY)
        .map((node) => node.closest('#paper [data-handle]'))
        .find(Boolean)
        ?.getAttribute('data-handle');
}

function hit(e) {
    // 手绘笔迹固定在纸面上，选择模式下自动穿透不选中、不拖动
    const found = document
        .elementsFromPoint(e.clientX, e.clientY)
        .map((node) => node.closest('#paper [data-id]'))
        .find((node) => node && node.getAttribute('data-type') !== 'stroke');
    return found?.getAttribute('data-id') || '';
}

function cancelGesture() {
    gesture = null;
    multi = false;
    touches.clear();
    if (book) render();
}

function pair() {
    const [a, b] = [...touches.values()];
    return {
        x: (a.x + b.x) / 2,
        y: (a.y + b.y) / 2,
        d: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)),
        ang: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI,
    };
}

function commitPinchElement(g) {
    if (!g || g.type !== 'pinch-el') return;
    const ratioChanged = Math.abs(g.ratio - 1) > 0.006;
    const rotChanged = Math.abs(g.rot - g.baseRot) > 0.4;
    if (!ratioChanged && !rotChanged) {
        render();
        return;
    }
    change(() => {
        const k = g.ratio;
        g.el.w = Math.max(14, Math.min(4800, Math.round(g.el.w * k * 100) / 100));
        g.el.h = Math.max(14, Math.min(4800, Math.round(g.el.h * k * 100) / 100));
        g.el.x = Math.round((g.cx - g.el.w / 2) * 100) / 100;
        g.el.y = Math.round((g.cy - g.el.h / 2) * 100) / 100;
        g.el.rotation = g.rot;
        if (g.el.data.size) {
            g.el.data.size = Math.min(120, Math.max(8, Math.round(g.el.data.size * k * 10) / 10));
        }
    });
}

function eraseAt(e) {
    const p = paperPoint(e),
        scale = $('paper').getBoundingClientRect().width / WIDTH;
    for (const el of [...page().elements].reverse()) {
        if (el.type !== 'stroke' || el.locked || gesture.ids.has(el.id)) continue;
        const angle = (-el.rotation * Math.PI) / 180,
            dx = p.x - el.x - el.w / 2,
            dy = p.y - el.y - el.h / 2;
        const x = dx * Math.cos(angle) - dy * Math.sin(angle) + el.w / 2;
        const y = dx * Math.sin(angle) + dy * Math.cos(angle) + el.h / 2;
        const radius = el.data.width / 2 + (e.pointerType === 'touch' ? 12 : 5) / scale;
        if (x < -radius || y < -radius || x > el.w + radius || y > el.h + radius) continue;
        const points = el.data.points;
        const matches = points.some(([nx, ny], i) => {
            const px = nx * el.w,
                py = ny * el.h,
                previous = points[i ? i - 1 : 0];
            const vx = previous[0] * el.w - px,
                vy = previous[1] * el.h - py;
            const t = clamp(((x - px) * vx + (y - py) * vy) / (vx * vx + vy * vy || 1), 0, 1);
            return Math.hypot(x - px - t * vx, y - py - t * vy) <= radius;
        });
        if (matches) {
            gesture.ids.add(el.id);
            $('paper')
                .querySelector('[data-id="' + el.id + '"]')
                ?.setAttribute('visibility', 'hidden');
            break;
        }
    }
}

function interpolateLine(a, b) {
    const dist = Math.hypot(b.x - a.x, b.y - a.y);
    const steps = Math.max(2, Math.min(80, Math.ceil(dist / 6)));
    const pts = [];
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        pts.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
    }
    return pts;
}

function createLiveStrokeNode(brush, color, width, alpha, scope) {
    if (brush === 'fountain') {
        return svg('path', {
            d: '',
            fill: color,
            opacity: alpha,
            'pointer-events': 'none',
        });
    }
    const attrs = {
        d: '',
        stroke: color,
        'stroke-width': width,
        opacity: brush === 'highlighter' ? Math.min(0.68, alpha) : alpha,
        fill: 'none',
        'stroke-linejoin': brush === 'marker' ? 'bevel' : 'round',
        'stroke-linecap':
            brush === 'highlighter' ? 'butt' : brush === 'marker' ? 'square' : 'round',
        'pointer-events': 'none',
    };
    if (brush === 'marker' || brush === 'highlighter') attrs.style = 'mix-blend-mode:multiply';
    if (brush === 'crayon' && scope) attrs.filter = `url(#${scope}_crayon)`;
    if (brush === 'pencil' && scope) attrs.filter = `url(#${scope}_pencil)`;
    return svg('path', attrs);
}

viewport.onpointerdown = (e) => {
    if (!book) return;
    if (e.target.closest('#zoomPill')) return;

    const isDesktopPan = !pageLocked && (e.button === 1 || (e.button === 0 && spaceDown)) && factor > 1.02;
    if (e.button !== 0 && !isDesktopPan) return;
    e.preventDefault();
    if (activeSheet && isMobileLayout()) closeSheets();

    if (e.pointerType === 'touch' && e.isPrimary && touches.size) cancelGesture();
    if (touches.size >= 2 || multi) return;
    try { viewport.setPointerCapture(e.pointerId); } catch {}
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (touches.size === 2) {
        // 若正在单指画笔/擦除中临时并入第二指，取消临时半截笔迹
        if (gesture && ['pen', 'erase', 'move', 'rotate', 'resize'].includes(gesture.type)) {
            render();
        }
        multi = true;
        if (pageLocked) {
            const cur = element();
            if (cur && !cur.locked && cur.type !== 'stroke') {
                const node = $('paper').querySelector('[data-id="' + cur.id + '"]');
                gesture = {
                    type: 'pinch-el',
                    el: cur,
                    node,
                    cx: cur.x + cur.w / 2,
                    cy: cur.y + cur.h / 2,
                    base: pair(),
                    baseRot: cur.rotation,
                    ratio: 1,
                    rot: cur.rotation,
                };
            } else {
                gesture = { type: 'locked-noop' };
                say('页面已锁定 · 选中素材后可直接双指缩放与旋转');
            }
            return;
        }
        gesture = { type: 'pinch', base: pair(), factor, pan: { ...pan } };
        return;
    }

    if (multi || touches.size !== 1) return;

    if (isDesktopPan) {
        gesture = { type: 'pan', x: e.clientX, y: e.clientY, base: { ...pan } };
        return;
    }

    const p = paperPoint(e);

    // 画笔模式
    if (mode === 'pen' && p.x >= 0 && p.x <= WIDTH && p.y >= 0 && p.y <= HEIGHT) {
        const color = $('ink').value;
        const width = Number($('width').value);
        const alpha = Number($('alpha').value) / 100;
        const rootSvg = $('paper').firstChild;
        const scope = rootSvg?.getAttribute('data-scope') || '';
        const line = createLiveStrokeNode(currentBrush, color, width, alpha, scope);
        rootSvg.append(line);
        const startPt = { x: Math.round(p.x * 10) / 10, y: Math.round(p.y * 10) / 10 };
        const initP = e.pointerType === 'pen' && e.pressure > 0 ? clamp(0.45 + e.pressure * 0.95, 0.35, 1.4) : 0.88;
        gesture = {
            type: 'pen',
            brush: currentBrush,
            color,
            width,
            alpha,
            straight: straightLine || e.shiftKey,
            start: startPt,
            points: [startPt],
            pressures: [initP],
            lastTime: performance.now(),
            line,
        };
        if (currentBrush !== 'fountain') {
            line.setAttribute('d', smoothPath([[startPt.x, startPt.y]]));
        } else {
            const r = Math.max(1, width * 0.45);
            line.setAttribute('d', `M${startPt.x - r} ${startPt.y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`);
        }
        return;
    }

    // 橡皮擦模式
    if (mode === 'erase') {
        gesture = { type: 'erase', ids: new Set() };
        eraseAt(e);
        return;
    }

    // 选择模式：仅允许非笔迹、未锁定元素拖拽旋转与缩放手柄
    if (mode === 'select' && selected) {
        const handle = hitHandle(e);
        const el = element();
        if (handle && el && !el.locked && el.type !== 'stroke') {
            const cx = el.x + el.w / 2;
            const cy = el.y + el.h / 2;
            const node = $('paper').querySelector('[data-id="' + el.id + '"]');
            if (handle === 'rotate') {
                const startAngle = (Math.atan2(p.y - cy, p.x - cx) * 180) / Math.PI;
                gesture = {
                    type: 'rotate',
                    el,
                    node,
                    cx,
                    cy,
                    baseRot: el.rotation,
                    startAngle,
                    rot: el.rotation,
                };
                return;
            }
            if (handle === 'resize') {
                const startDist = Math.max(8, Math.hypot(p.x - cx, p.y - cy));
                gesture = {
                    type: 'resize',
                    el,
                    node,
                    cx,
                    cy,
                    startDist,
                    ratio: 1,
                };
                return;
            }
        }
    }

    const key = hit(e);
    if (mode === 'select' && key) {
        const now = Date.now();
        const isDoubleTap = lastTap.id === key && now - lastTap.time < 340;
        lastTap = { id: key, time: now };

        selected = key;
        render();
        const el = element();

        if (isDoubleTap && el && !el.locked && ['text', 'annotation'].includes(el.type)) {
            writing(true);
            return;
        }

        if (el && !el.locked && el.type !== 'stroke') {
            gesture = {
                type: 'move',
                p,
                el,
                dx: 0,
                dy: 0,
                node: $('paper').querySelector('[data-id="' + key + '"]'),
            };
        }
        return;
    }

    // Defer touch deselection until release so a second finger can join a locked-page gesture.
    if (e.pointerType === 'touch' && mode === 'select') {
        gesture = { type: 'blank-touch', x: e.clientX, y: e.clientY, base: { ...pan }, moved: false };
        return;
    }
    if (selected) {
        selected = '';
        activeCap = '';
        capSnapshot = null;
        render();
    }
};

viewport.onpointermove = (e) => {
    if (!touches.has(e.pointerId)) return;
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gesture;
    if (!g) return;

    if (g.type === 'pinch' && touches.size === 2) {
        const t = pair(),
            r = viewport.getBoundingClientRect();
        factor = clamp((g.factor * t.d) / g.base.d, minViewFactor(), 4);
        const k = factor / g.factor,
            cx = r.left + r.width / 2,
            cy = r.top + r.height / 2;
        pan = { x: t.x - cx - (g.base.x - cx - g.pan.x) * k, y: t.y - cy - (g.base.y - cy - g.pan.y) * k };
        layout();
        return;
    }

    // 锁页模式下：双指直接缩放 + 旋转选中素材，页面纹丝不动！
    if (g.type === 'pinch-el' && touches.size === 2) {
        const t = pair();
        const maxScale = 4800 / Math.max(g.el.w, g.el.h);
        const minScale = 14 / Math.min(g.el.w, g.el.h);
        g.ratio = clamp(t.d / g.base.d, Math.max(0.2, minScale), Math.min(5, maxScale));

        let deltaAng = t.ang - g.base.ang;
        while (deltaAng > 180) deltaAng -= 360;
        while (deltaAng < -180) deltaAng += 360;
        let rot = g.baseRot + deltaAng;
        while (rot > 180) rot -= 360;
        while (rot < -180) rot += 360;
        for (const snap of [-180, -90, 0, 90, 180]) {
            if (Math.abs(rot - snap) < 3.5) {
                rot = snap;
                break;
            }
        }
        g.rot = Math.round(rot * 10) / 10;

        if (g.node) {
            g.node.setAttribute(
                'transform',
                `translate(${g.cx} ${g.cy}) rotate(${g.rot}) scale(${g.ratio}) translate(${-g.el.w / 2} ${-g.el.h / 2})`,
            );
        }
        return;
    }

    if (multi || g.type === 'locked-noop') return;

    if (g.type === 'blank-touch') {
        if (Math.hypot(e.clientX - g.x, e.clientY - g.y) > 6) g.moved = true;
        if (g.moved && !pageLocked) {
            pan = { x: g.base.x + e.clientX - g.x, y: g.base.y + e.clientY - g.y };
            layout();
        }
        return;
    }
    if (g.type === 'pan') {
        pan = { x: g.base.x + e.clientX - g.x, y: g.base.y + e.clientY - g.y };
        layout();
        return;
    }

    const p = paperPoint(e);

    if (g.type === 'move') {
        const el = g.el;
        g.dx = clamp(el.x + p.x - g.p.x, -el.w + 8, WIDTH - 8) - el.x;
        g.dy = clamp(el.y + p.y - g.p.y, -el.h + 8, HEIGHT - 8) - el.y;
        g.node.setAttribute(
            'transform',
            `translate(${el.x + g.dx} ${el.y + g.dy}) rotate(${el.rotation} ${el.w / 2} ${el.h / 2})`,
        );
    } else if (g.type === 'rotate') {
        const curAngle = (Math.atan2(p.y - g.cy, p.x - g.cx) * 180) / Math.PI;
        let rot = g.baseRot + (curAngle - g.startAngle);
        while (rot > 180) rot -= 360;
        while (rot < -180) rot += 360;
        if (e.shiftKey) {
            rot = Math.round(rot / 15) * 15;
        } else {
            for (const snap of [-180, -90, 0, 90, 180]) {
                if (Math.abs(rot - snap) < 3.2) {
                    rot = snap;
                    break;
                }
            }
        }
        g.rot = Math.round(rot * 10) / 10;
        g.node.setAttribute(
            'transform',
            `translate(${g.el.x} ${g.el.y}) rotate(${g.rot} ${g.el.w / 2} ${g.el.h / 2})`,
        );
        $('angle').value = Math.round(g.rot);
    } else if (g.type === 'resize') {
        const curDist = Math.max(8, Math.hypot(p.x - g.cx, p.y - g.cy));
        const maxScale = 4900 / Math.max(g.el.w, g.el.h);
        const minScale = 14 / Math.min(g.el.w, g.el.h);
        g.ratio = clamp(curDist / g.startDist, Math.max(0.15, minScale), Math.min(5, maxScale));
        g.node.setAttribute(
            'transform',
            `translate(${g.cx} ${g.cy}) rotate(${g.el.rotation}) scale(${g.ratio}) translate(${-g.el.w / 2} ${-g.el.h / 2})`,
        );
        $('scale').value = Math.round(g.ratio * 100);
    } else if (g.type === 'erase') {
        eraseAt(e);
    } else if (g.type === 'pen' && g.points.length < 16000) {
        p.x = clamp(Math.round(p.x * 10) / 10, 0, WIDTH);
        p.y = clamp(Math.round(p.y * 10) / 10, 0, HEIGHT);

        if (g.straight || e.shiftKey) {
            let endPt = p;
            if (e.shiftKey) {
                const dx = p.x - g.start.x;
                const dy = p.y - g.start.y;
                const ang = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) * (Math.PI / 4);
                const len = Math.hypot(dx, dy);
                endPt = {
                    x: clamp(Math.round((g.start.x + Math.cos(ang) * len) * 10) / 10, 0, WIDTH),
                    y: clamp(Math.round((g.start.y + Math.sin(ang) * len) * 10) / 10, 0, HEIGHT),
                };
            }
            g.points = interpolateLine(g.start, endPt);
            g.pressures = g.points.map(() => 0.95);
        } else {
            const last = g.points.at(-1);
            const dist = Math.hypot(last.x - p.x, last.y - p.y);
            if (dist < 1.2) return;
            const now = performance.now();
            const dt = Math.max(1, now - g.lastTime);
            g.lastTime = now;
            const velocity = dist / dt;
            const pr =
                e.pointerType === 'pen' && e.pressure > 0
                    ? clamp(0.38 + e.pressure * 1.02, 0.35, 1.42)
                    : clamp(1.26 - velocity * 0.42, 0.42, 1.32);
            g.points.push(p);
            g.pressures.push(Math.round(pr * 100) / 100);
        }

        const coords = g.points.map((pt) => [pt.x, pt.y]);
        if (g.brush === 'fountain') {
            const rib = buildFountainRibbon(coords, g.width, g.pressures);
            if (rib) g.line.setAttribute('d', rib);
        } else {
            g.line.setAttribute('d', smoothPath(coords));
        }
    }
};

function finish(e, cancel) {
    if (!touches.has(e.pointerId)) return;
    touches.delete(e.pointerId);
    if (multi) {
        if (gesture?.type === 'pinch-el') {
            const committed = gesture;
            gesture = null;
            if (!cancel) commitPinchElement(committed);
            else render();
        } else {
            gesture = null;
        }
        if (!touches.size) {
            touches.clear();
            multi = false;
            if (!pageLocked) {
                layout();
            }
        }
        return;
    }
    const g = gesture;
    gesture = null;
    if (!g) return;
    if (cancel) {
        render();
        return;
    }

    if (g.type === 'blank-touch' && !g.moved && selected) {
        selected = '';
        activeCap = '';
        capSnapshot = null;
        render();
    } else if (g.type === 'move' && (g.dx || g.dy)) {
        change(() => {
            g.el.x += g.dx;
            g.el.y += g.dy;
        });
    } else if (g.type === 'rotate' && g.rot !== g.baseRot) {
        change(() => {
            g.el.rotation = g.rot;
        });
    } else if (g.type === 'resize' && Math.abs(g.ratio - 1) > 0.005) {
        change(() => {
            const k = g.ratio;
            g.el.w = Math.round(g.el.w * k * 100) / 100;
            g.el.h = Math.round(g.el.h * k * 100) / 100;
            g.el.x = Math.round((g.cx - g.el.w / 2) * 100) / 100;
            g.el.y = Math.round((g.cy - g.el.h / 2) * 100) / 100;
            if (g.el.data.size) {
                g.el.data.size = Math.min(120, Math.max(8, Math.round(g.el.data.size * k * 10) / 10));
            }
        });
    } else if (g.type === 'erase' && g.ids.size) {
        change(() => {
            page().elements = page().elements.filter((el) => !g.ids.has(el.id));
            selected = '';
        });
    } else if (g.type === 'pen') {
        const xs = g.points.map((p) => p.x),
            ys = g.points.map((p) => p.y),
            x = Math.min(...xs),
            y = Math.min(...ys);
        const w = Math.max(1, Math.max(...xs) - x),
            h = Math.max(1, Math.max(...ys) - y);
        const strokeData = {
            color: g.color,
            width: g.width,
            opacity: g.alpha,
            points: g.points.map((p) => [(p.x - x) / w, (p.y - y) / h]),
            brush: g.brush,
        };
        if (g.brush === 'fountain') strokeData.pr = g.pressures;
        if (g.brush === 'crayon') strokeData.seed = Math.floor(Math.random() * 1e9);

        change(() => {
            selected = '';
            page().elements.push({
                id: id(),
                type: 'stroke',
                x,
                y,
                w,
                h,
                rotation: 0,
                locked: false,
                data: strokeData,
            });
        });
    }
}

// Safari-specific gesture events: don't let the browser zoom the entire document.
for (const type of ['gesturestart', 'gesturechange', 'gestureend']) {
    viewport.addEventListener(type, (e) => e.preventDefault(), { passive: false });
}
viewport.onpointerup = (e) => finish(e, false);
viewport.onpointercancel = (e) => finish(e, true);
viewport.onlostpointercapture = (e) => finish(e, true);

// 桌面端滚轮：锁页时不缩放/平移页面；未锁页时 Ctrl/Cmd+滚轮围绕光标缩放，放大后滚轮平移
viewport.addEventListener(
    'wheel',
    (e) => {
        if (!book || pageLocked) return;
        if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            const r = viewport.getBoundingClientRect();
            const cx = r.left + r.width / 2;
            const cy = r.top + r.height / 2;
            const prevFactor = factor;
            const delta = e.deltaY < 0 ? 1.1 : 0.9;
            factor = clamp(prevFactor * delta, 1, 4);
            if (factor <= 1.01) {
                resetView(true);
            } else {
                const k = factor / prevFactor;
                pan = {
                    x: e.clientX - cx - (e.clientX - cx - pan.x) * k,
                    y: e.clientY - cy - (e.clientY - cy - pan.y) * k,
                };
                layout();
            }
            return;
        }
        if (factor > 1.02) {
            e.preventDefault();
            pan = { x: pan.x - e.deltaX, y: pan.y - e.deltaY };
            layout();
        }
    },
    { passive: false },
);

// ==================== 键盘快捷键 ====================
window.addEventListener('keyup', (e) => {
    if (e.code === 'Space') spaceDown = false;
});
window.addEventListener('blur', () => {
    spaceDown = false;
});

window.addEventListener('keydown', (e) => {
    if (!book) return;
    if (document.querySelector('dialog[open]')) return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.code === 'Space') {
        spaceDown = true;
        if (factor > 1.02) e.preventDefault();
        return;
    }

    const mod = e.ctrlKey || e.metaKey;
    if (mod && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) history(future, past);
        else history(past, future);
        return;
    }
    if (mod && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        history(future, past);
        return;
    }
    if (e.key === 'Escape') {
        if (activeSheet) closeSheets();
        else if (selected) {
            selected = '';
            render();
        }
        return;
    }
    if ((e.key === 'Delete' || e.key === 'Backspace') && selected) {
        const cur = element();
        if (cur && !cur.locked) {
            e.preventDefault();
            change(() => {
                page().elements = page().elements.filter((el) => el.id !== selected);
                selected = '';
            });
        }
        return;
    }
    if (mod) return;
    const k = e.key.toLowerCase();
    if (k === 'v') setMode('select');
    else if (k === 'p') setMode('pen');
    else if (k === 'e') setMode('erase');
    else if (e.key === 'ArrowLeft') turn(index - 1);
    else if (e.key === 'ArrowRight') turn(index + 1);
});

// ==================== 初始化 ====================
refreshAllFontSelects();
options(bf.fav, stickerNames);
loadCustomStickers();
// Import old device-only names without overwriting names already on the server.
syncStickers({op:'merge',items:customStickers.slice(0,200)}).catch(e=>say(e.message+'（保留本地缓存）'));
window.addEventListener('focus',()=>{if(!$('stickerStudio').hidden)refreshStickers();});
renderBrushUI();
renderSwatches();
updateStrokePreview();
renderStickerStudio();
syncPageLockUI();
initCustomFonts().then(() => {
    refreshAllFontSelects();
    if (book) render();
    document.fonts?.ready.then(()=>{if(book)render();});
});
shelf().catch((e) => say(e.message));
