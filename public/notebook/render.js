// Shared fixed paper coordinates (720x960) for editing, spread previews, thumbnails, and export.
import { CANONICAL_STICKER_NAMES, resolveSticker, scopedStickerMarkup } from './stickers.js?v=r10-assets1';
import { appendBrushDefs, appendStrokeVisuals } from './brushes.js';
import { resolveFontFamily } from './fonts.js?v=r13';

export const WIDTH = 720,
    HEIGHT = 960;
const NS = 'http://www.w3.org/2000/svg';

let renderSeq = 0;

export function svg(tag, attrs = {}, children = []) {
    const node = document.createElementNS(NS, tag);
    for (const [key, val] of Object.entries(attrs)) {
        if (val !== undefined && val !== null) node.setAttribute(key, String(val));
    }
    node.append(...children);
    return node;
}

export const stickerNames = CANONICAL_STICKER_NAMES;

// 10 curated eye-friendly stationery paper tints.
// `base` maps to the 3 canonical backend tint values ('ivory' | 'sage' | 'mist') so DB validation stays untouched.
export const PAPER_TINTS = [
    {
        id: 'ivory',
        base: 'ivory',
        name: '象牙奶油',
        bg: '#faf4e6',
        dot: '#a89f8e',
        line: '#d4cab6',
        major: '#c3b79f',
        accent: '#c9a68b',
        dark: false,
    },
    {
        id: 'peach',
        base: 'ivory',
        name: '蜜桃奶杏',
        bg: '#fbf0e6',
        dot: '#b89f8f',
        line: '#e0cbbd',
        major: '#cfb6a5',
        accent: '#d69d83',
        dark: false,
    },
    {
        id: 'sakura',
        base: 'ivory',
        name: '樱花雾粉',
        bg: '#f9eef1',
        dot: '#b79da4',
        line: '#e0cbd2',
        major: '#cfb4bd',
        accent: '#d49aa9',
        dark: false,
    },
    {
        id: 'butter',
        base: 'ivory',
        name: '鹅黄手账',
        bg: '#faf4da',
        dot: '#aba07d',
        line: '#dbd0a9',
        major: '#c9bc90',
        accent: '#cfa968',
        dark: false,
    },
    {
        id: 'kraft',
        base: 'ivory',
        name: '复古牛皮',
        bg: '#ead8bc',
        dot: '#8f795c',
        line: '#bfa989',
        major: '#ab9270',
        accent: '#9c7853',
        dark: false,
    },
    {
        id: 'sage',
        base: 'sage',
        name: '鼠尾草绿',
        bg: '#eaf0e1',
        dot: '#94a28b',
        line: '#c5d1bc',
        major: '#b0bfa6',
        accent: '#9bb193',
        dark: false,
    },
    {
        id: 'matcha',
        base: 'sage',
        name: '奶盖抹茶',
        bg: '#e2ecd9',
        dot: '#839979',
        line: '#b9ccb0',
        major: '#a2b997',
        accent: '#88a67c',
        dark: false,
    },
    {
        id: 'mist',
        base: 'mist',
        name: '晴空雾蓝',
        bg: '#e8f0f2',
        dot: '#8fa1a8',
        line: '#c2d1d6',
        major: '#acc0c7',
        accent: '#90aab5',
        dark: false,
    },
    {
        id: 'lavender',
        base: 'mist',
        name: '芋泥淡紫',
        bg: '#efeaf5',
        dot: '#9f94b0',
        line: '#d1c7de',
        major: '#bdb0cf',
        accent: '#aa96c4',
        dark: false,
    },
    {
        id: 'slate',
        base: 'mist',
        name: '静谧夜纸',
        bg: '#2c3035',
        dot: '#6e767f',
        line: '#454c54',
        major: '#555e68',
        accent: '#8e8274',
        dark: true,
    },
];

const tintById = new Map(PAPER_TINTS.map((t) => [t.id, t]));

export const palette = Object.fromEntries(PAPER_TINTS.map((t) => [t.id, t.bg]));

export function resolvePaperTint(settings) {
    const ext = settings?.design?.paperTint;
    if (ext && tintById.has(ext)) return tintById.get(ext);
    if (settings?.tint && tintById.has(settings.tint)) return tintById.get(settings.tint);
    return PAPER_TINTS[0];
}

const fontStacks = {
    serif: '"Noto Serif SC", "Songti SC", "STSongti-SC-Regular", "Source Han Serif SC", "STSong", Georgia, serif',
    'sans-serif': '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif',
    monospace: '"JetBrains Mono", "SFMono-Regular", Consolas, monospace',
    cursive: '"Kaiti SC", "STKaiti", "BiauKai", "KaiTi", Georgia, cursive',
};

function textRows(text, width, size) {
    const rows = [];
    const safeWidth = Math.max(size * 1.5, width);
    for (const paragraph of String(text || '').split('\n')) {
        let row = '',
            used = 0;
        for (const ch of paragraph) {
            const step = (ch.codePointAt(0) > 255 ? 1.02 : 0.58) * size;
            if (row && used + step > safeWidth) {
                rows.push(row);
                row = '';
                used = 0;
            }
            row += ch;
            used += step;
        }
        rows.push(row);
    }
    return rows;
}

export function elementNode(e, scopePrefix = 'el') {
    const g = svg('g', {
        'data-id': e.id,
        'data-type': e.type,
        transform: `translate(${e.x} ${e.y}) rotate(${e.rotation} ${e.w / 2} ${e.h / 2})`,
    });
    const d = e.data;
    const hitRect = svg('rect', { width: e.w, height: e.h, fill: 'transparent' });
    g.append(hitRect);

    // Content sub-group carries universal opacity for non-stroke elements (keeping selection frame crisp!)
    const elOpacity = Number.isFinite(d.opacity) ? Math.max(0.05, Math.min(1, d.opacity)) : 1;
    const content = svg('g', {
        'data-content': '1',
        ...(e.type !== 'stroke' && elOpacity < 0.999 ? { opacity: elOpacity } : {}),
    });

    if (e.type === 'stroke') {
        appendStrokeVisuals(svg, content, e, scopePrefix);
        // Let eraser reach strokes underneath another stroke's empty bounding box.
        hitRect.setAttribute('pointer-events', 'none');
    } else if (e.type === 'image') {
        if (d.customSticker) {
            // Custom uploaded transparent sticker: frameless die-cut look (no rectangular box border!)
            content.append(
                svg('image', {
                    href: d.src,
                    width: e.w,
                    height: e.h,
                    preserveAspectRatio: 'none',
                }),
            );
        } else {
            const clipId = `${scopePrefix}_img_${e.id.slice(0, 8)}`;
            const defs = svg('defs', {}, [
                svg('clipPath', { id: clipId }, [
                    svg('rect', { width: e.w, height: e.h, rx: 4, ry: 4 }),
                ]),
            ]);
            content.append(
                defs,
                svg('rect', {
                    x: 2,
                    y: 3,
                    width: e.w,
                    height: e.h,
                    rx: 4,
                    fill: '#2e251c',
                    opacity: '0.12',
                    'pointer-events': 'none',
                }),
                svg('image', {
                    href: d.src,
                    width: e.w,
                    height: e.h,
                    preserveAspectRatio: 'none',
                    'clip-path': `url(#${clipId})`,
                }),
                svg('rect', {
                    width: e.w,
                    height: e.h,
                    rx: 4,
                    fill: 'none',
                    stroke: '#ffffff',
                    'stroke-opacity': '0.55',
                    'stroke-width': '1.5',
                    'pointer-events': 'none',
                }),
            );
        }
    } else if (e.type === 'sticker') {
        const item = resolveSticker(d);
        const icon = svg('svg', {
            width: e.w,
            height: e.h,
            viewBox: item.viewBox || '0 0 100 100',
            preserveAspectRatio: 'xMidYMid meet',
        });
        icon.innerHTML = scopedStickerMarkup(item, `${scopePrefix}_st_${e.id.slice(0, 8)}`);
        content.append(icon);
    } else {
        const style = d.card || 'plain';
        const padX = style === 'plain' ? 0 : style === 'quote' ? 16 : 14;
        const padY = style === 'plain' ? 0 : 12;

        if (style === 'note') {
            content.append(
                svg('rect', {
                    x: 2,
                    y: 4,
                    width: e.w,
                    height: e.h,
                    rx: 6,
                    fill: '#463726',
                    opacity: '0.1',
                    'pointer-events': 'none',
                }),
                svg('rect', {
                    width: e.w,
                    height: e.h,
                    rx: 6,
                    fill: '#fff9e6',
                    stroke: '#dfd2b3',
                    'stroke-width': '1.2',
                }),
                svg('rect', {
                    x: Math.max(12, e.w * 0.34),
                    y: -7,
                    width: Math.min(92, e.w * 0.32),
                    height: 15,
                    rx: 2,
                    fill: '#e3c499',
                    opacity: '0.78',
                    'pointer-events': 'none',
                }),
            );
        } else if (style === 'quote') {
            content.append(
                svg('rect', {
                    width: e.w,
                    height: e.h,
                    rx: 5,
                    fill: '#f5efe2',
                    'fill-opacity': '0.58',
                }),
                svg('rect', {
                    x: 0,
                    y: 4,
                    width: 4,
                    height: Math.max(8, e.h - 8),
                    rx: 2,
                    fill: d.color,
                    opacity: '0.72',
                }),
            );
        } else if (style === 'label') {
            content.append(
                svg('rect', {
                    width: e.w,
                    height: e.h,
                    rx: 8,
                    fill: '#fffdf7',
                    stroke: d.color,
                    'stroke-opacity': '0.45',
                    'stroke-width': '1.4',
                    'stroke-dasharray': '5 3',
                }),
            );
        }

        const innerW = Math.max(24, e.w - padX * 2);
        const innerH = Math.max(20, e.h - padY * 2);
        const box = svg('svg', {
            x: padX,
            y: padY,
            width: innerW,
            height: innerH,
            overflow: 'hidden',
        });
        const stack = resolveFontFamily(d.font, d.customFont);
        textRows(d.text, innerW, d.size).forEach((row, i) => {
            if (i * d.size * 1.32 < innerH) {
                box.append(
                    svg(
                        'text',
                        {
                            x: 0,
                            y: d.size + i * d.size * 1.32,
                            'font-size': d.size,
                            'font-family': stack,
                            style: `font-family:${stack}`, 
                            fill: d.color,
                            'xml:space': 'preserve',
                        },
                        [row],
                    ),
                );
            }
        });
        content.append(box);
    }

    g.append(content);
    return g;
}

export function pageNode(page, s, selected = '', options = {}) {
    const scope = `p${++renderSeq}_${String(page.id || 'pg').slice(0, 6)}`;
    const tint = resolvePaperTint(s);
    const side = options.side || 'single';
    const forExport = Boolean(options.forExport);

    const root = svg('svg', {
        xmlns: NS,
        viewBox: `0 0 ${WIDTH} ${HEIGHT}`,
        width: WIDTH,
        height: HEIGHT,
        'aria-label': '手账纸页',
        'data-scope': scope,
    });

    const defs = svg('defs');

    // Subtle organic cotton-paper fiber texture
    const fiberFilter = svg(
        'filter',
        { id: `${scope}_fiber`, x: '0%', y: '0%', width: '100%', height: '100%' },
        [
            svg('feTurbulence', {
                type: 'fractalNoise',
                baseFrequency: '0.82',
                numOctaves: '3',
                seed: '11',
                result: 'noise',
            }),
            svg('feColorMatrix', {
                type: 'matrix',
                values: tint.dark
                    ? '0 0 0 0 0.85  0 0 0 0 0.86  0 0 0 0 0.90  0 0 0 0.032 0'
                    : '0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.28  0 0 0 0.044 0',
                in: 'noise',
            }),
        ],
    );
    defs.append(fiberFilter);

    // Subtle bookbinding gutter gradient along the binding edge
    const gutterFromLeft = side !== 'left';
    const gutterGrad = svg(
        'linearGradient',
        {
            id: `${scope}_gutter`,
            x1: gutterFromLeft ? '0%' : '100%',
            y1: '0%',
            x2: gutterFromLeft ? '100%' : '0%',
            y2: '0%',
        },
        [
            svg('stop', { offset: '0%', 'stop-color': tint.dark ? '#090a0d' : '#3e3022', 'stop-opacity': forExport ? '0.07' : '0.15' }),
            svg('stop', { offset: '2.6%', 'stop-color': tint.dark ? '#111419' : '#564331', 'stop-opacity': forExport ? '0.03' : '0.07' }),
            svg('stop', { offset: '6.5%', 'stop-color': '#ffffff', 'stop-opacity': forExport || tint.dark ? '0' : '0.16' }),
            svg('stop', { offset: '11%', 'stop-color': '#564331', 'stop-opacity': '0' }),
            svg('stop', { offset: '96%', 'stop-color': '#564331', 'stop-opacity': '0' }),
            svg('stop', { offset: '100%', 'stop-color': tint.dark ? '#0a0b0e' : '#423526', 'stop-opacity': forExport ? '0.02' : '0.05' }),
        ],
    );
    defs.append(gutterGrad);

    appendBrushDefs(svg, defs, scope);

    // Paper ruling pattern
    if (s.paper === 'dots') {
        const pattern = svg('pattern', {
            id: `${scope}_pat`,
            width: 24,
            height: 24,
            patternUnits: 'userSpaceOnUse',
        });
        pattern.append(svg('circle', { cx: 12, cy: 12, r: 1.15, fill: tint.dot, opacity: '0.68' }));
        defs.append(pattern);
    } else if (s.paper === 'grid') {
        const pattern = svg('pattern', {
            id: `${scope}_pat`,
            width: 96,
            height: 96,
            patternUnits: 'userSpaceOnUse',
        });
        pattern.append(
            svg('path', {
                d: 'M24 0V96M48 0V96M72 0V96M0 24H96M0 48H96M0 72H96',
                fill: 'none',
                stroke: tint.line,
                'stroke-width': 0.9,
                opacity: '0.65',
            }),
            svg('path', {
                d: 'M96 0V96H0',
                fill: 'none',
                stroke: tint.major,
                'stroke-width': 1.2,
                opacity: '0.78',
            }),
        );
        defs.append(pattern);
    } else if (s.paper === 'ruled') {
        const pattern = svg('pattern', {
            id: `${scope}_pat`,
            width: 36,
            height: 36,
            patternUnits: 'userSpaceOnUse',
        });
        pattern.append(
            svg('path', {
                d: 'M0 35.5 H36',
                fill: 'none',
                stroke: tint.line,
                'stroke-width': 1.15,
                opacity: '0.78',
            }),
        );
        defs.append(pattern);
    }

    root.append(defs);

    // 1. Base paper sheet
    root.append(svg('rect', { width: WIDTH, height: HEIGHT, fill: tint.bg }));

    // 2. Organic paper fiber texture
    root.append(
        svg('rect', {
            width: WIDTH,
            height: HEIGHT,
            fill: tint.bg,
            filter: `url(#${scope}_fiber)`,
            'pointer-events': 'none',
        }),
    );

    // 3. Ruling lines / dots / grid
    if (s.paper !== 'blank') {
        if (s.paper === 'ruled') {
            root.append(
                svg('rect', {
                    x: 34,
                    y: 72,
                    width: WIDTH - 68,
                    height: HEIGHT - 108,
                    fill: `url(#${scope}_pat)`,
                    'pointer-events': 'none',
                }),
                svg('line', {
                    x1: 34,
                    y1: 68,
                    x2: WIDTH - 34,
                    y2: 68,
                    stroke: tint.accent,
                    'stroke-width': 1.4,
                    opacity: '0.55',
                    'pointer-events': 'none',
                }),
                svg('line', {
                    x1: 34,
                    y1: 72,
                    x2: WIDTH - 34,
                    y2: 72,
                    stroke: tint.accent,
                    'stroke-width': 0.8,
                    opacity: '0.45',
                    'pointer-events': 'none',
                }),
            );
        } else {
            root.append(
                svg('rect', {
                    x: 24,
                    y: 24,
                    width: WIDTH - 48,
                    height: HEIGHT - 48,
                    fill: `url(#${scope}_pat)`,
                    'pointer-events': 'none',
                }),
            );
        }
    }

    // 4. Elements in z-order
    for (const e of page.elements) {
        const node = elementNode(e, scope);
        if (e.id === selected && !forExport) {
            const isStroke = e.type === 'stroke';
            const boxColor = e.locked || isStroke ? '#8a8275' : tint.dark ? '#e4b39c' : '#a85b4c';
            node.append(
                svg('rect', {
                    x: -2,
                    y: -2,
                    width: e.w + 4,
                    height: e.h + 4,
                    rx: 4,
                    fill: 'none',
                    stroke: boxColor,
                    'stroke-dasharray': e.locked || isStroke ? '3 4' : '6 4',
                    'stroke-width': isStroke ? 1.5 : 2,
                    'pointer-events': 'none',
                }),
            );
            if (!e.locked && !isStroke) {
                node.append(
                    svg('line', {
                        x1: e.w / 2,
                        y1: -2,
                        x2: e.w / 2,
                        y2: -24,
                        stroke: boxColor,
                        'stroke-width': 1.8,
                        'pointer-events': 'none',
                    }),
                    svg('circle', {
                        cx: e.w / 2,
                        cy: -28,
                        r: 10,
                        fill: '#fffaf0',
                        stroke: boxColor,
                        'stroke-width': 2,
                        'data-handle': 'rotate',
                        style: 'cursor:grab',
                    }),
                    svg('circle', {
                        cx: e.w / 2,
                        cy: -28,
                        r: 3,
                        fill: boxColor,
                        'pointer-events': 'none',
                    }),
                    svg('rect', {
                        x: e.w - 9,
                        y: e.h - 9,
                        width: 20,
                        height: 20,
                        rx: 5,
                        fill: '#fffaf0',
                        stroke: boxColor,
                        'stroke-width': 2,
                        'data-handle': 'resize',
                        style: 'cursor:nwse-resize',
                    }),
                    svg('path', {
                        d: `M${e.w - 3} ${e.h + 5} L${e.w + 5} ${e.h - 3} M${e.w + 1} ${e.h + 5} L${e.w + 5} ${e.h + 1}`,
                        stroke: boxColor,
                        'stroke-width': 1.5,
                        'stroke-linecap': 'round',
                        'pointer-events': 'none',
                    }),
                );
            }
        }
        root.append(node);
    }

    // 5. Realistic bookbinding gutter & page lighting overlay
    root.append(
        svg('rect', {
            width: WIDTH,
            height: HEIGHT,
            fill: `url(#${scope}_gutter)`,
            'pointer-events': 'none',
        }),
    );

    return root;
}
