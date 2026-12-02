import { pageNode, WIDTH, HEIGHT } from './render.js?v=r13';
import { buildExportFontCss } from './fonts.js?v=r13';

export const dataURL = (blob) =>
    new Promise((resolve, reject) => {
        const r = new FileReader();
        r.onload = () => resolve(r.result);
        r.onerror = () => reject(Error('图片读取失败'));
        r.readAsDataURL(blob);
    });

export function download(blob, name) {
    const url = URL.createObjectURL(blob),
        a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
}

function safeFileName(name) {
    return String(name || '未命名手账')
        .replace(/[\\/:*?"<>|]+/g, '_')
        .trim() || '未命名手账';
}

export function getExportMeta(kind, doc, pageIndex = 0) {
    const base = safeFileName(doc?.settings?.name);
    const total = doc?.pages?.length || 1;
    if (kind === 'png') {
        return {
            kind: 'png',
            badge: '单页高清图片',
            title: '确认导出当前页到本地？',
            filename: `${base}-第${pageIndex + 1}页.png`,
            detail: `当前导出第 ${pageIndex + 1} / ${total} 页 · ${WIDTH * 2} × ${HEIGHT * 2} px 高清 PNG`,
            note: '包含纸张肌理、所有笔刷质感、原创贴纸与照片，将直接下载到你的本地设备。',
        };
    }
    return {
        kind: 'pdf',
        badge: '整本手账合集',
        title: '确认导出整本手账到本地？',
        filename: `${base}.pdf`,
        detail: `共 ${total} 页完整收录 · 高清装帧比例 PDF 文档`,
        note: total > 15
            ? '页数较多，逐页合成可能需要数秒时间，请耐心等待下载完成。'
            : '所有页面将按顺序合成一本完整 PDF 手账，并保存到你的本地设备。',
    };
}

export async function raster(page, settings) {
    const root = pageNode(page, settings, '', { forExport: true, side: 'single' });
    const customFontCss = buildExportFontCss(page?.elements || []);
    if (customFontCss) {
        const styleEl = document.createElementNS('http://www.w3.org/2000/svg', 'style');
        styleEl.textContent = customFontCss;
        root.prepend(styleEl);
    }
    for (const image of root.querySelectorAll('image')) {
        const href = image.getAttribute('href') || image.getAttributeNS('http://www.w3.org/1999/xlink', 'href');
        if (!href || href.startsWith('data:')) continue;
        const r = await fetch(href);
        if (!r.ok) throw Error('图片无法读取，导出已停止');
        const src = await dataURL(await r.blob());
        image.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', src);
        image.setAttribute('href', src);
    }
    const source = new XMLSerializer().serializeToString(root);
    const img = new Image();
    await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = () => reject(Error('纸页渲染失败'));
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(source);
    });
    const canvas = document.createElement('canvas');
    canvas.width = WIDTH * 2;
    canvas.height = HEIGHT * 2;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    try {
        return await new Promise((resolve, reject) =>
            canvas.toBlob((b) => (b ? resolve(b) : reject(Error('画布导出失败'))), 'image/png'),
        );
    } finally {
        canvas.width = canvas.height = 1;
    }
}

export async function exportPNG(page, s, index) {
    const name = `${safeFileName(s.name)}-第${index + 1}页.png`;
    download(await raster(page, s), name);
}

export async function exportPDF(doc, progress) {
    if (!window.PDFLib)
        await new Promise((resolve, reject) => {
            const s = document.createElement('script');
            s.src = '/notebook-pdf.js';
            s.onload = resolve;
            s.onerror = () => reject(Error('PDF 组件加载失败'));
            document.head.append(s);
        });
    const pdf = await PDFLib.PDFDocument.create();
    pdf.setTitle(doc.settings.name || 'ClouDrift Notebook');
    for (const [i, p] of doc.pages.entries()) {
        progress?.('导出中 ' + (i + 1) + ' / ' + doc.pages.length);
        const png = await pdf.embedPng(await (await raster(p, doc.settings)).arrayBuffer());
        pdf.addPage([432, 576]).drawImage(png, { x: 0, y: 0, width: 432, height: 576 });
        await pdf.flush();
    }
    download(new Blob([await pdf.save()], { type: 'application/pdf' }), `${safeFileName(doc.settings.name)}.pdf`);
}
