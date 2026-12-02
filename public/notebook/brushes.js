// Multi-texture stationery brush engine for ClouDrift Notebook.
// Compatible with existing stroke schema ({ color, width, opacity, points })
// while persisting optional `brush`, `pr` (pressure/velocity), and `seed` inside stroke.data.

export const BRUSHES = [
    {
        id: 'gel',
        name: '水笔',
        short: '水笔',
        hint: '顺滑匀速，日常书写',
        defaultWidth: 4,
        defaultAlpha: 100,
        minW: 1,
        maxW: 24,
        icon: '<path d="M5 19l3.2-.8L18.5 7.9a1.8 1.8 0 0 0-2.5-2.5L5.7 15.7 5 19z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M14.2 7.2l2.6 2.6" stroke="currentColor" stroke-width="1.6"/>',
    },
    {
        id: 'fountain',
        name: '钢笔',
        short: '钢笔',
        hint: '速度笔锋，粗细变化',
        defaultWidth: 5,
        defaultAlpha: 96,
        minW: 2,
        maxW: 28,
        icon: '<path d="M12 3l5 7-3.6 9H10.6L7 10l5-7z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><line x1="12" y1="3" x2="12" y2="11.5" stroke="currentColor" stroke-width="1.4"/><circle cx="12" cy="12.5" r="1.4" fill="currentColor"/>',
    },
    {
        id: 'pencil',
        name: '铅笔',
        short: '铅笔',
        hint: '微粒石墨，纸面沙沙感',
        defaultWidth: 4,
        defaultAlpha: 74,
        minW: 1,
        maxW: 24,
        icon: '<path d="M4.5 19.5l1.4-4.7L15.6 5.1a2 2 0 0 1 2.8 2.8L8.7 17.6l-4.2 1.9z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M13.5 7.2l3.3 3.3" stroke="currentColor" stroke-width="1.4"/>',
    },
    {
        id: 'crayon',
        name: '蜡笔',
        short: '蜡笔',
        hint: '油画棒颗粒，手账涂鸦',
        defaultWidth: 13,
        defaultAlpha: 88,
        minW: 4,
        maxW: 48,
        icon: '<path d="M6 18l2-5 8.5-8.5 3 3L11 16l-5 2z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M11.5 9.5l3 3M9.5 11.5l3 3" stroke="currentColor" stroke-width="1.4"/>',
    },
    {
        id: 'marker',
        name: '马克笔',
        short: '马克笔',
        hint: '斜头叠加，叠色通透',
        defaultWidth: 14,
        defaultAlpha: 78,
        minW: 4,
        maxW: 52,
        icon: '<path d="M7 18l1.2-3.8L15.8 6.6l3.6 3.6-7.6 7.6L7 18z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><line x1="13.8" y1="8.6" x2="17.4" y2="12.2" stroke="currentColor" stroke-width="1.6"/>',
    },
    {
        id: 'highlighter',
        name: '荧光笔',
        short: '荧光笔',
        hint: '平头半透，重点标注',
        defaultWidth: 24,
        defaultAlpha: 38,
        minW: 8,
        maxW: 60,
        icon: '<rect x="5" y="13" width="14" height="5" rx="1.5" fill="currentColor" opacity="0.32"/><path d="M9 14l7.5-7.5 3 3L12 17H9v-3z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
    },
];

export const BRUSH_MAP = new Map(BRUSHES.map((b) => [b.id, b]));

export const INK_SWATCHES = [
    { name: '松烟炭', hex: '#38342e' },
    { name: '焦茶棕', hex: '#5c4738' },
    { name: '复古红', hex: '#a94f47' },
    { name: '落日橘', hex: '#cf7d4e' },
    { name: '秋杏黄', hex: '#d8a645' },
    { name: '松针绿', hex: '#597458' },
    { name: '雾海蓝', hex: '#4f718d' },
    { name: '暮紫灰', hex: '#746387' },
    { name: '干枯粉', hex: '#c88088' },
    { name: '柔荧光', hex: '#f3db69' },
];

export function brushMeta(id) {
    return BRUSH_MAP.get(id) || BRUSHES[0];
}

// Smooth quadratic midpoint Bezier path through screen/paper coordinates [[x, y], ...]
export function smoothPath(points) {
    if (!points.length) return '';
    if (points.length === 1) {
        const [x, y] = points[0];
        return `M${r1(x)} ${r1(y)} l0.01 0`;
    }
    if (points.length === 2) {
        return `M${r1(points[0][0])} ${r1(points[0][1])} L${r1(points[1][0])} ${r1(points[1][1])}`;
    }
    let d = `M${r1(points[0][0])} ${r1(points[0][1])}`;
    for (let i = 1; i < points.length - 1; i++) {
        const mx = (points[i][0] + points[i + 1][0]) / 2;
        const my = (points[i][1] + points[i + 1][1]) / 2;
        d += ` Q${r1(points[i][0])} ${r1(points[i][1])} ${r1(mx)} ${r1(my)}`;
    }
    const last = points[points.length - 1];
    d += ` L${r1(last[0])} ${r1(last[1])}`;
    return d;
}

function r1(n) {
    return Math.round(n * 10) / 10;
}

function hashSeed(str) {
    let h = 2166136261;
    const s = String(str || 'cloudrift');
    for (let i = 0; i < s.length; i++) {
        h ^= s.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return h >>> 0;
}

function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

// Compute organic fountain-pen variable-width closed ribbon path
export function buildFountainRibbon(points, baseWidth, recordedPressures) {
    const n = points.length;
    if (n < 2) return null;
    const left = [];
    const right = [];
    let prevW = baseWidth * 0.65;

    for (let i = 0; i < n; i++) {
        const p = points[i];
        const prev = points[Math.max(0, i - 1)];
        const next = points[Math.min(n - 1, i + 1)];
        let dx = next[0] - prev[0];
        let dy = next[1] - prev[1];
        const len = Math.hypot(dx, dy) || 1;
        dx /= len;
        dy /= len;

        // Normal perpendicular vector
        const nx = -dy;
        const ny = dx;

        let factor = 1;
        if (Array.isArray(recordedPressures) && Number.isFinite(recordedPressures[i])) {
            factor = Math.max(0.32, Math.min(1.42, recordedPressures[i]));
        } else {
            const stepDist = i === 0 ? 0 : Math.hypot(p[0] - prev[0], p[1] - prev[1]);
            // Slower strokes pool slightly wider, faster strokes thin naturally
            const velFactor = 1.24 - Math.min(0.68, stepDist / 26);
            // Subtle calligraphic nib angle bias (40 deg nib)
            const nibBias = 0.82 + 0.34 * Math.abs(dx * 0.64 - dy * 0.76);
            factor = velFactor * nibBias;
        }

        // Gentle entry/exit taper
        const edgeDist = Math.min(i, n - 1 - i);
        const taper = edgeDist < 3 ? 0.45 + 0.19 * edgeDist : 1;
        const rawW = baseWidth * factor * taper;
        const w = prevW * 0.45 + rawW * 0.55;
        prevW = w;
        const half = Math.max(0.45, w * 0.5);

        left.push([p[0] + nx * half, p[1] + ny * half]);
        right.push([p[0] - nx * half, p[1] - ny * half]);
    }

    const parts = [`M${r1(left[0][0])} ${r1(left[0][1])}`];
    for (let i = 1; i < left.length - 1; i++) {
        const mx = (left[i][0] + left[i + 1][0]) / 2;
        const my = (left[i][1] + left[i + 1][1]) / 2;
        parts.push(`Q${r1(left[i][0])} ${r1(left[i][1])} ${r1(mx)} ${r1(my)}`);
    }
    const lEnd = left[left.length - 1];
    const rEnd = right[right.length - 1];
    const pEnd = points[n - 1];
    parts.push(`L${r1(lEnd[0])} ${r1(lEnd[1])}`);
    parts.push(`Q${r1(pEnd[0])} ${r1(pEnd[1])} ${r1(rEnd[0])} ${r1(rEnd[1])}`);

    for (let i = right.length - 2; i > 0; i--) {
        const mx = (right[i][0] + right[i - 1][0]) / 2;
        const my = (right[i][1] + right[i - 1][1]) / 2;
        parts.push(`Q${r1(right[i][0])} ${r1(right[i][1])} ${r1(mx)} ${r1(my)}`);
    }
    const rStart = right[0];
    const pStart = points[0];
    parts.push(`L${r1(rStart[0])} ${r1(rStart[1])}`);
    parts.push(`Q${r1(pStart[0])} ${r1(pStart[1])} ${r1(left[0][0])} ${r1(left[0][1])} Z`);
    return parts.join(' ');
}

// Deterministic wax-pastel speckles for crayon texture (never flickers on re-render or export)
function buildCrayonGrainPath(points, width, seedVal) {
    const rand = mulberry32(seedVal);
    const cmds = [];
    const spread = Math.max(2, width * 0.44);
    const stride = points.length > 260 ? Math.ceil(points.length / 260) : 1;

    for (let i = 0; i < points.length; i += stride) {
        const [x, y] = points[i];
        const count = width > 18 ? 3 : 2;
        for (let k = 0; k < count; k++) {
            const ox = (rand() - 0.5) * 2 * spread;
            const oy = (rand() - 0.5) * 2 * spread;
            const len = 0.8 + rand() * Math.min(4.2, width * 0.28);
            const ang = rand() * Math.PI * 2;
            const x1 = x + ox;
            const y1 = y + oy;
            const x2 = x1 + Math.cos(ang) * len;
            const y2 = y1 + Math.sin(ang) * len;
            cmds.push(`M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}`);
        }
    }
    return cmds.join('');
}

// Add scoped SVG texture filters for pencil & crayon into page <defs>
export function appendBrushDefs(svg, defs, scopePrefix) {
    const crayonFilter = svg(
        'filter',
        {
            id: `${scopePrefix}_crayon`,
            x: '-12%',
            y: '-12%',
            width: '124%',
            height: '124%',
        },
        [
            svg('feTurbulence', {
                type: 'fractalNoise',
                baseFrequency: '0.65',
                numOctaves: '2',
                seed: '7',
                result: 'noise',
            }),
            svg('feDisplacementMap', {
                in: 'SourceGraphic',
                in2: 'noise',
                scale: '4.2',
                xChannelSelector: 'R',
                yChannelSelector: 'G',
            }),
        ],
    );

    const pencilFilter = svg(
        'filter',
        {
            id: `${scopePrefix}_pencil`,
            x: '-8%',
            y: '-8%',
            width: '116%',
            height: '116%',
        },
        [
            svg('feTurbulence', {
                type: 'fractalNoise',
                baseFrequency: '1.15',
                numOctaves: '2',
                seed: '3',
                result: 'grain',
            }),
            svg('feDisplacementMap', {
                in: 'SourceGraphic',
                in2: 'grain',
                scale: '1.7',
                xChannelSelector: 'R',
                yChannelSelector: 'G',
            }),
        ],
    );

    defs.append(crayonFilter, pencilFilter);
}

// Render any persisted stroke element into its SVG container group
export function appendStrokeVisuals(svg, container, e, scopePrefix) {
    const d = e.data;
    const brush = d.brush || 'gel';
    const points = d.points.map(([x, y]) => [x * e.w, y * e.h]);
    const pathD = smoothPath(points);

    if (brush === 'fountain') {
        const ribbon = buildFountainRibbon(points, d.width, d.pr);
        if (ribbon) {
            container.append(
                svg('path', {
                    d: ribbon,
                    fill: d.color,
                    opacity: d.opacity,
                    'fill-rule': 'nonzero',
                }),
            );
            return;
        }
        container.append(
            svg('circle', {
                cx: points[0][0],
                cy: points[0][1],
                r: Math.max(1, d.width * 0.5),
                fill: d.color,
                opacity: d.opacity,
            }),
        );
        return;
    }

    if (brush === 'crayon') {
        const seedVal = Number.isFinite(d.seed) ? d.seed : hashSeed(e.id);
        const layer = svg('g', { opacity: d.opacity });
        layer.append(
            svg('path', {
                d: pathD,
                stroke: d.color,
                'stroke-width': d.width,
                'stroke-linecap': 'round',
                'stroke-linejoin': 'round',
                'stroke-opacity': '0.78',
                fill: 'none',
                filter: scopePrefix ? `url(#${scopePrefix}_crayon)` : undefined,
            }),
        );
        const grainD = buildCrayonGrainPath(points, d.width, seedVal);
        if (grainD) {
            layer.append(
                svg('path', {
                    d: grainD,
                    stroke: d.color,
                    'stroke-width': Math.max(1.2, d.width * 0.2),
                    'stroke-linecap': 'round',
                    'stroke-opacity': '0.52',
                    fill: 'none',
                }),
            );
        }
        container.append(layer);
        return;
    }

    if (brush === 'pencil') {
        const layer = svg('g', { opacity: d.opacity });
        layer.append(
            svg('path', {
                d: pathD,
                stroke: d.color,
                'stroke-width': d.width,
                'stroke-linecap': 'round',
                'stroke-linejoin': 'round',
                'stroke-opacity': '0.76',
                fill: 'none',
                filter: scopePrefix ? `url(#${scopePrefix}_pencil)` : undefined,
            }),
        );
        layer.append(
            svg('path', {
                d: pathD,
                stroke: d.color,
                'stroke-width': Math.max(0.8, d.width * 0.45),
                'stroke-linecap': 'round',
                'stroke-linejoin': 'round',
                'stroke-dasharray': '1.6 1.8',
                'stroke-opacity': '0.35',
                fill: 'none',
            }),
        );
        container.append(layer);
        return;
    }

    if (brush === 'marker') {
        container.append(
            svg('path', {
                d: pathD,
                stroke: d.color,
                'stroke-width': d.width,
                opacity: d.opacity,
                'stroke-linecap': 'square',
                'stroke-linejoin': 'bevel',
                fill: 'none',
                style: 'mix-blend-mode:multiply',
            }),
        );
        return;
    }

    if (brush === 'highlighter') {
        container.append(
            svg('path', {
                d: pathD,
                stroke: d.color,
                'stroke-width': d.width,
                opacity: Math.min(0.68, d.opacity),
                'stroke-linecap': 'butt',
                'stroke-linejoin': 'round',
                fill: 'none',
                style: 'mix-blend-mode:multiply',
            }),
        );
        return;
    }

    // Default: gel pen (水笔)
    container.append(
        svg('path', {
            d: pathD,
            stroke: d.color,
            'stroke-width': d.width,
            opacity: d.opacity,
            'stroke-linecap': 'round',
            'stroke-linejoin': 'round',
            fill: 'none',
        }),
    );
}
