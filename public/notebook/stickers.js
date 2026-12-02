// Original handcrafted SVG stationery assets for ClouDrift Notebook.
// Every item maps to one of the 4 canonical backend sticker keys ('flower' | 'leaf' | 'tape' | 'stamp')
// while carrying a rich `variant` identifier so DB validation & MCP compatibility remain 100% intact.

export const CANONICAL_STICKER_NAMES = {
    flower: '压花',
    leaf: '枝叶',
    tape: '纸胶带',
    stamp: '邮票',
};

export const STICKER_CATEGORIES = [
    { id: 'custom', label: '我的贴纸', icon: '★' },
    { id: 'animal', label: '萌宠动物', icon: '🐾' },
    { id: 'cafe', label: '咖啡甜点', icon: '☕' },
    { id: 'weather', label: '天气自然', icon: '⛅' },
    { id: 'botanical', label: '压花植物', icon: '✿' },
    { id: 'tape', label: '和纸胶带', icon: '▤' },
    { id: 'memo', label: '便签小物', icon: '❏' },
    { id: 'date', label: '星期手写', icon: '✎' },
    { id: 'stamp', label: '邮票票根', icon: '✉' },
    { id: 'seal', label: '火漆印章', icon: '◉' },
    { id: 'holo', label: '镭射幻彩', icon: '✦' },
];

export const STICKER_CATALOG = [
    // ==================== 1. 压花与植物 ====================
    {
        id: 'flower',
        key: 'flower',
        category: 'botanical',
        name: '干压蔷薇',
        w: 112,
        h: 112,
        viewBox: '0 0 100 100',
        markup: `
            <defs>
                <radialGradient id="fl_g1" cx="45%" cy="38%" r="65%">
                    <stop offset="0%" stop-color="#f2c4bd"/>
                    <stop offset="58%" stop-color="#d58b84"/>
                    <stop offset="100%" stop-color="#a8625e"/>
                </radialGradient>
                <radialGradient id="fl_c" cx="40%" cy="35%" r="60%">
                    <stop offset="0%" stop-color="#f7df99"/>
                    <stop offset="100%" stop-color="#c38e42"/>
                </radialGradient>
            </defs>
            <g opacity="0.22" transform="translate(2 3)">
                <circle cx="50" cy="50" r="36" fill="#4f352e"/>
            </g>
            <g fill="#7c9074" opacity="0.9">
                <path d="M22 72 Q8 64 16 49 Q31 55 27 72 Z"/>
                <path d="M77 30 Q92 34 86 50 Q71 46 73 30 Z"/>
            </g>
            <g fill="url(#fl_g1)" stroke="#9a5955" stroke-width="1.2">
                <path d="M50 10 C64 10 68 30 50 48 C32 30 36 10 50 10 Z"/>
                <path d="M50 10 C64 10 68 30 50 48 C32 30 36 10 50 10 Z" transform="rotate(72 50 50)"/>
                <path d="M50 10 C64 10 68 30 50 48 C32 30 36 10 50 10 Z" transform="rotate(144 50 50)"/>
                <path d="M50 10 C64 10 68 30 50 48 C32 30 36 10 50 10 Z" transform="rotate(216 50 50)"/>
                <path d="M50 10 C64 10 68 30 50 48 C32 30 36 10 50 10 Z" transform="rotate(288 50 50)"/>
            </g>
            <g fill="#f5d1ca" opacity="0.55">
                <ellipse cx="50" cy="30" rx="6" ry="11" transform="rotate(36 50 50)"/>
                <ellipse cx="50" cy="30" rx="6" ry="11" transform="rotate(108 50 50)"/>
                <ellipse cx="50" cy="30" rx="6" ry="11" transform="rotate(180 50 50)"/>
                <ellipse cx="50" cy="30" rx="6" ry="11" transform="rotate(252 50 50)"/>
                <ellipse cx="50" cy="30" rx="6" ry="11" transform="rotate(324 50 50)"/>
            </g>
            <circle cx="50" cy="50" r="11" fill="url(#fl_c)" stroke="#a37231" stroke-width="1.1"/>
            <g fill="#8c5a20" opacity="0.7">
                <circle cx="46" cy="47" r="1.3"/><circle cx="53" cy="46" r="1.2"/><circle cx="55" cy="52" r="1.3"/>
                <circle cx="48" cy="54" r="1.2"/><circle cx="50" cy="50" r="1.4"/>
            </g>
        `,
    },
    {
        id: 'sakura',
        key: 'flower',
        category: 'botanical',
        name: '樱花漫舞',
        w: 118,
        h: 114,
        viewBox: '0 0 110 105',
        markup: `
            <defs>
                <linearGradient id="sk_p" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#fff0f4"/>
                    <stop offset="65%" stop-color="#f8c2d0"/>
                    <stop offset="100%" stop-color="#e593a8"/>
                </linearGradient>
            </defs>
            <g transform="translate(52 48)">
                <g fill="url(#sk_p)" stroke="#d9899e" stroke-width="1">
                    <path d="M0 -4 C-11 -16 -14 -34 -3 -39 L0 -32 L3 -39 C14 -34 11 -16 0 -4 Z"/>
                    <path d="M0 -4 C-11 -16 -14 -34 -3 -39 L0 -32 L3 -39 C14 -34 11 -16 0 -4 Z" transform="rotate(72)"/>
                    <path d="M0 -4 C-11 -16 -14 -34 -3 -39 L0 -32 L3 -39 C14 -34 11 -16 0 -4 Z" transform="rotate(144)"/>
                    <path d="M0 -4 C-11 -16 -14 -34 -3 -39 L0 -32 L3 -39 C14 -34 11 -16 0 -4 Z" transform="rotate(216)"/>
                    <path d="M0 -4 C-11 -16 -14 -34 -3 -39 L0 -32 L3 -39 C14 -34 11 -16 0 -4 Z" transform="rotate(288)"/>
                </g>
                <g stroke="#d46b89" stroke-width="1.1" stroke-linecap="round">
                    <line x1="0" y1="0" x2="0" y2="-13"/>
                    <line x1="0" y1="0" x2="11" y2="-6"/>
                    <line x1="0" y1="0" x2="9" y2="9"/>
                    <line x1="0" y1="0" x2="-9" y2="9"/>
                    <line x1="0" y1="0" x2="-11" y2="-6"/>
                </g>
                <g fill="#f5c969">
                    <circle cx="0" cy="-14" r="2.2"/><circle cx="12" cy="-7" r="2.1"/>
                    <circle cx="9.5" cy="9.5" r="2.1"/><circle cx="-9.5" cy="9.5" r="2.1"/>
                    <circle cx="-12" cy="-7" r="2.1"/><circle cx="0" cy="0" r="3.4" fill="#e58ca4"/>
                </g>
            </g>
            <path d="M90 78 C96 72 104 75 103 83 C98 86 91 84 90 78 Z" fill="#f7c4d2" stroke="#d9899e" stroke-width="0.9" transform="rotate(-18 96 80)"/>
            <path d="M12 83 C18 77 25 80 23 87 C18 90 13 88 12 83 Z" fill="#fae0e7" stroke="#d9899e" stroke-width="0.8" transform="rotate(25 18 84)"/>
        `,
    },
    {
        id: 'daisy',
        key: 'flower',
        category: 'botanical',
        name: '标本雏菊',
        w: 114,
        h: 126,
        viewBox: '0 0 100 112',
        markup: `
            <path d="M51 54 Q46 82 54 106" fill="none" stroke="#6d815d" stroke-width="3.2" stroke-linecap="round"/>
            <path d="M49 84 Q31 76 28 86 Q39 93 49 88 Z" fill="#829870"/>
            <path d="M51 74 Q69 66 72 76 Q61 82 51 78 Z" fill="#778d66"/>
            <g transform="translate(50 44)">
                <g fill="#fffdf6" stroke="#c8c0ad" stroke-width="1">
                    <ellipse cx="0" cy="-21" rx="5.5" ry="15"/>
                    <ellipse cx="0" cy="-21" rx="5.5" ry="15" transform="rotate(30)"/>
                    <ellipse cx="0" cy="-21" rx="5.5" ry="15" transform="rotate(60)"/>
                    <ellipse cx="0" cy="-21" rx="5.5" ry="15" transform="rotate(90)"/>
                    <ellipse cx="0" cy="-21" rx="5.5" ry="15" transform="rotate(120)"/>
                    <ellipse cx="0" cy="-21" rx="5.5" ry="15" transform="rotate(150)"/>
                    <ellipse cx="0" cy="-21" rx="5.5" ry="15" transform="rotate(180)"/>
                    <ellipse cx="0" cy="-21" rx="5.5" ry="15" transform="rotate(210)"/>
                    <ellipse cx="0" cy="-21" rx="5.5" ry="15" transform="rotate(240)"/>
                    <ellipse cx="0" cy="-21" rx="5.5" ry="15" transform="rotate(270)"/>
                    <ellipse cx="0" cy="-21" rx="5.5" ry="15" transform="rotate(300)"/>
                    <ellipse cx="0" cy="-21" rx="5.5" ry="15" transform="rotate(330)"/>
                </g>
                <circle cx="0" cy="0" r="11" fill="#e4b34c" stroke="#be8b2d" stroke-width="1.2"/>
                <circle cx="-3" cy="-3" r="4" fill="#f5d47a" opacity="0.65"/>
            </g>
            <path d="M29 88 L72 79 L75 91 L32 100 Z" fill="#e6cfa9" opacity="0.72" stroke="#c7ae85" stroke-width="0.8"/>
        `,
    },
    {
        id: 'forgetmenot',
        key: 'flower',
        category: 'botanical',
        name: '勿忘我花束',
        w: 112,
        h: 124,
        viewBox: '0 0 100 112',
        markup: `
            <g stroke="#6a8161" stroke-width="2.2" fill="none" stroke-linecap="round">
                <path d="M50 98 Q47 72 34 40"/>
                <path d="M50 98 Q52 68 52 28"/>
                <path d="M50 98 Q56 72 70 42"/>
            </g>
            <g fill="#7c9674">
                <path d="M46 74 Q26 66 26 52 Q43 56 46 74 Z"/>
                <path d="M54 76 Q75 68 75 54 Q58 58 54 76 Z"/>
            </g>
            <g transform="translate(34 39)">
                <g fill="#94bce0" stroke="#6c93b8" stroke-width="0.9">
                    <circle cx="0" cy="-9" r="6"/><circle cx="8.5" cy="-3" r="6"/><circle cx="5.5" cy="7" r="6"/>
                    <circle cx="-5.5" cy="7" r="6"/><circle cx="-8.5" cy="-3" r="6"/>
                </g>
                <circle cx="0" cy="0" r="4" fill="#f7da78"/>
            </g>
            <g transform="translate(52 25)">
                <g fill="#a6c8e8" stroke="#6c93b8" stroke-width="0.9">
                    <circle cx="0" cy="-9.5" r="6.5"/><circle cx="9" cy="-3" r="6.5"/><circle cx="5.8" cy="7.5" r="6.5"/>
                    <circle cx="-5.8" cy="7.5" r="6.5"/><circle cx="-9" cy="-3" r="6.5"/>
                </g>
                <circle cx="0" cy="0" r="4.2" fill="#f7da78"/>
            </g>
            <g transform="translate(69 42)">
                <g fill="#8ab3da" stroke="#6489ad" stroke-width="0.9">
                    <circle cx="0" cy="-8.5" r="5.6"/><circle cx="8" cy="-2.6" r="5.6"/><circle cx="5" cy="6.6" r="5.6"/>
                    <circle cx="-5" cy="6.6" r="5.6"/><circle cx="-8" cy="-2.6" r="5.6"/>
                </g>
                <circle cx="0" cy="0" r="3.8" fill="#f7da78"/>
            </g>
            <path d="M40 84 Q50 88 60 83" fill="none" stroke="#c89e6b" stroke-width="3" stroke-linecap="round"/>
            <path d="M49 86 Q41 96 36 102 M51 86 Q59 95 65 101" fill="none" stroke="#c89e6b" stroke-width="2" stroke-linecap="round"/>
        `,
    },
    {
        id: 'leaf',
        key: 'leaf',
        category: 'botanical',
        name: '桉树枝叶',
        w: 112,
        h: 122,
        viewBox: '0 0 100 108',
        markup: `
            <defs>
                <linearGradient id="lf_g" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#a2b89a"/>
                    <stop offset="100%" stop-color="#697f62"/>
                </linearGradient>
            </defs>
            <path d="M22 100 Q48 62 76 12" fill="none" stroke="#5d6b4d" stroke-width="2.8" stroke-linecap="round"/>
            <g fill="url(#lf_g)" stroke="#556649" stroke-width="1">
                <path d="M35 80 C10 74 8 48 25 46 C40 46 43 66 35 80 Z"/>
                <path d="M44 65 C52 38 78 33 84 48 C82 64 59 68 44 65 Z"/>
                <path d="M53 49 C32 42 30 20 45 17 C57 18 61 35 53 49 Z"/>
                <path d="M63 32 C68 12 86 7 91 19 C88 32 73 36 63 32 Z"/>
                <path d="M74 15 C66 4 77 1 83 8 C84 13 79 16 74 15 Z"/>
            </g>
            <g stroke="#d5e2ce" stroke-width="0.9" opacity="0.65" fill="none">
                <path d="M34 77 Q24 62 21 51"/>
                <path d="M46 62 Q63 53 77 48"/>
                <path d="M52 46 Q45 32 44 22"/>
                <path d="M64 30 Q76 23 85 19"/>
            </g>
        `,
    },
    {
        id: 'ginkgo',
        key: 'leaf',
        category: 'botanical',
        name: '秋日银杏',
        w: 118,
        h: 118,
        viewBox: '0 0 108 108',
        markup: `
            <defs>
                <linearGradient id="gk_g" x1="15%" y1="10%" x2="85%" y2="90%">
                    <stop offset="0%" stop-color="#f7da74"/>
                    <stop offset="65%" stop-color="#e3ad42"/>
                    <stop offset="100%" stop-color="#bc7d26"/>
                </linearGradient>
            </defs>
            <path d="M54 58 Q50 82 40 99" fill="none" stroke="#9b6d2c" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M54 60 C25 56 12 36 22 18 C32 10 47 18 52 34 C54 20 69 9 82 17 C94 31 82 55 54 60 Z" fill="url(#gk_g)" stroke="#a87222" stroke-width="1.2"/>
            <g stroke="#b87e22" stroke-width="0.9" opacity="0.55" fill="none">
                <path d="M54 57 L27 25"/><path d="M54 57 L38 20"/><path d="M54 57 L48 27"/>
                <path d="M54 57 L61 24"/><path d="M54 57 L73 20"/><path d="M54 57 L81 31"/>
            </g>
            <g transform="translate(28 46) rotate(-32) scale(0.56)">
                <path d="M54 58 Q50 82 40 96" fill="none" stroke="#9b6d2c" stroke-width="3" stroke-linecap="round"/>
                <path d="M54 60 C25 56 12 36 22 18 C32 10 47 18 52 34 C54 20 69 9 82 17 C94 31 82 55 54 60 Z" fill="#f3cd63" stroke="#a87222" stroke-width="1.5"/>
            </g>
        `,
    },
    {
        id: 'clover',
        key: 'leaf',
        category: 'botanical',
        name: '幸运四叶草',
        w: 108,
        h: 118,
        viewBox: '0 0 100 108',
        markup: `
            <defs>
                <radialGradient id="cl_g" cx="50%" cy="50%" r="55%">
                    <stop offset="0%" stop-color="#b7d0a1"/>
                    <stop offset="100%" stop-color="#698b5b"/>
                </radialGradient>
            </defs>
            <path d="M50 56 Q52 80 62 102" fill="none" stroke="#5b7a4e" stroke-width="2.8" stroke-linecap="round"/>
            <g transform="translate(50 48)" fill="url(#cl_g)" stroke="#4f6c43" stroke-width="1.1">
                <path d="M0 0 C-12 -8 -18 -26 -6 -32 C-1 -34 0 -27 0 -27 C0 -27 1 -34 6 -32 C18 -26 12 -8 0 0 Z"/>
                <path d="M0 0 C-12 -8 -18 -26 -6 -32 C-1 -34 0 -27 0 -27 C0 -27 1 -34 6 -32 C18 -26 12 -8 0 0 Z" transform="rotate(90)"/>
                <path d="M0 0 C-12 -8 -18 -26 -6 -32 C-1 -34 0 -27 0 -27 C0 -27 1 -34 6 -32 C18 -26 12 -8 0 0 Z" transform="rotate(180)"/>
                <path d="M0 0 C-12 -8 -18 -26 -6 -32 C-1 -34 0 -27 0 -27 C0 -27 1 -34 6 -32 C18 -26 12 -8 0 0 Z" transform="rotate(270)"/>
            </g>
            <circle cx="50" cy="48" r="3.2" fill="#e6efcf"/>
        `,
    },
    {
        id: 'fern',
        key: 'leaf',
        category: 'botanical',
        name: '森系蕨叶',
        w: 96,
        h: 138,
        viewBox: '0 0 84 122',
        markup: `
            <path d="M40 116 Q44 64 46 8" fill="none" stroke="#566c4c" stroke-width="2.2" stroke-linecap="round"/>
            <g fill="#79936d" stroke="#516847" stroke-width="0.8">
                <path d="M42 96 Q18 93 12 84 Q28 84 42 91 Z"/>
                <path d="M42 94 Q66 90 72 81 Q56 81 42 89 Z"/>
                <path d="M43 80 Q15 76 10 66 Q29 67 43 75 Z"/>
                <path d="M43 78 Q71 73 76 63 Q57 65 43 73 Z"/>
                <path d="M44 64 Q18 59 14 50 Q31 51 44 59 Z"/>
                <path d="M44 62 Q70 57 73 48 Q56 50 44 57 Z"/>
                <path d="M45 48 Q22 44 19 36 Q34 37 45 44 Z"/>
                <path d="M45 46 Q67 42 70 34 Q55 36 45 42 Z"/>
                <path d="M45 33 Q28 29 26 23 Q37 24 45 29 Z"/>
                <path d="M45 31 Q62 28 64 21 Q53 23 45 28 Z"/>
                <path d="M46 19 Q36 14 46 6 Q55 13 46 19 Z"/>
            </g>
        `,
    },

    // ==================== 2. 和纸胶带 ====================
    {
        id: 'tape',
        key: 'tape',
        category: 'tape',
        name: '奶油条纹和纸',
        w: 204,
        h: 58,
        viewBox: '0 0 220 62',
        markup: `
            <path d="M8 10 L212 6 L207 15 L215 24 L208 33 L216 42 L209 53 L10 57 L4 47 L11 38 L5 28 L12 19 Z" fill="#dfc098" fill-opacity="0.82"/>
            <g stroke="#fbf1dd" stroke-width="2.4" opacity="0.72">
                <line x1="12" y1="21" x2="208" y2="17"/>
                <line x1="11" y1="32" x2="209" y2="28"/>
                <line x1="11" y1="43" x2="209" y2="39"/>
            </g>
            <path d="M8 10 L212 6 L207 15 L215 24 L208 33 L216 42 L209 53 L10 57 L4 47 L11 38 L5 28 L12 19 Z" fill="none" stroke="#b99364" stroke-opacity="0.35" stroke-width="1"/>
        `,
    },
    {
        id: 'tape-plaid',
        key: 'tape',
        category: 'tape',
        name: '复古格纹胶带',
        w: 204,
        h: 58,
        viewBox: '0 0 220 62',
        markup: `
            <defs>
                <clipPath id="tp_c">
                    <path d="M8 9 L211 7 L207 17 L214 27 L208 37 L215 47 L209 55 L9 57 L5 46 L11 36 L6 26 L12 17 Z"/>
                </clipPath>
                <pattern id="tp_p" width="22" height="22" patternUnits="userSpaceOnUse">
                    <rect width="22" height="22" fill="#efe3cf"/>
                    <rect x="0" y="0" width="11" height="22" fill="#c7957e" fill-opacity="0.35"/>
                    <rect x="0" y="0" width="22" height="11" fill="#8b6c5a" fill-opacity="0.24"/>
                    <line x1="11" y1="0" x2="11" y2="22" stroke="#fbf5e8" stroke-width="0.9" opacity="0.8"/>
                    <line x1="0" y1="11" x2="22" y2="11" stroke="#fbf5e8" stroke-width="0.9" opacity="0.8"/>
                </pattern>
            </defs>
            <g clip-path="url(#tp_c)" opacity="0.88">
                <rect width="220" height="62" fill="url(#tp_p)"/>
            </g>
            <path d="M8 9 L211 7 L207 17 L214 27 L208 37 L215 47 L209 55 L9 57 L5 46 L11 36 L6 26 L12 17 Z" fill="none" stroke="#a6816c" stroke-opacity="0.38" stroke-width="1"/>
        `,
    },
    {
        id: 'tape-star',
        key: 'tape',
        category: 'tape',
        name: '星月烫金胶带',
        w: 206,
        h: 58,
        viewBox: '0 0 220 62',
        markup: `
            <defs>
                <linearGradient id="ts_bg" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#3c4864"/>
                    <stop offset="50%" stop-color="#4e5877"/>
                    <stop offset="100%" stop-color="#37435e"/>
                </linearGradient>
                <linearGradient id="ts_gold" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#fff0b3"/>
                    <stop offset="55%" stop-color="#e3be69"/>
                    <stop offset="100%" stop-color="#b88b35"/>
                </linearGradient>
            </defs>
            <path d="M9 8 L212 7 L208 18 L215 29 L207 40 L214 52 L10 56 L4 44 L11 33 L5 21 Z" fill="url(#ts_bg)" fill-opacity="0.86"/>
            <g fill="url(#ts_gold)">
                <path d="M36 20 A10 10 0 1 0 36 42 A7.5 7.5 0 1 1 36 20 Z"/>
                <path d="M74 22 L76 28 L82 30 L76 32 L74 38 L72 32 L66 30 L72 28 Z"/>
                <path d="M112 16 L114 24 L122 26 L114 28 L112 36 L110 28 L102 26 L110 24 Z"/>
                <path d="M150 24 A9 9 0 1 0 150 43 A6.8 6.8 0 1 1 150 24 Z"/>
                <path d="M186 20 L188 26 L194 28 L188 30 L186 36 L184 30 L178 28 L184 26 Z"/>
                <circle cx="55" cy="39" r="1.8"/><circle cx="94" cy="42" r="2"/><circle cx="131" cy="20" r="1.7"/>
                <circle cx="169" cy="40" r="1.9"/><circle cx="24" cy="34" r="1.5"/>
            </g>
            <path d="M14 14 L204 13 M14 49 L204 48" stroke="url(#ts_gold)" stroke-width="0.9" stroke-dasharray="3 4" opacity="0.7"/>
        `,
    },
    {
        id: 'tape-floral',
        key: 'tape',
        category: 'tape',
        name: '碎花蕾丝胶带',
        w: 204,
        h: 58,
        viewBox: '0 0 220 62',
        markup: `
            <path d="M7 11 L212 9 L207 20 L215 31 L208 42 L214 52 L9 54 L4 42 L11 31 L5 20 Z" fill="#d9e3cf" fill-opacity="0.82"/>
            <path d="M12 15 Q38 8 64 15 T116 15 T168 15 T208 15" fill="none" stroke="#fffaf0" stroke-width="2" opacity="0.8"/>
            <path d="M12 49 Q38 56 64 49 T116 49 T168 49 T208 49" fill="none" stroke="#fffaf0" stroke-width="2" opacity="0.8"/>
            <g>
                <g transform="translate(36 31)"><circle cx="0" cy="-5" r="4" fill="#e8a7a3"/><circle cx="5" cy="0" r="4" fill="#e8a7a3"/><circle cx="0" cy="5" r="4" fill="#e8a7a3"/><circle cx="-5" cy="0" r="4" fill="#e8a7a3"/><circle cx="0" cy="0" r="2.8" fill="#f2cf72"/></g>
                <g transform="translate(82 32)"><circle cx="0" cy="-5" r="4" fill="#fffaf0"/><circle cx="5" cy="0" r="4" fill="#fffaf0"/><circle cx="0" cy="5" r="4" fill="#fffaf0"/><circle cx="-5" cy="0" r="4" fill="#fffaf0"/><circle cx="0" cy="0" r="2.8" fill="#e8b85a"/></g>
                <g transform="translate(128 31)"><circle cx="0" cy="-5" r="4" fill="#e8a7a3"/><circle cx="5" cy="0" r="4" fill="#e8a7a3"/><circle cx="0" cy="5" r="4" fill="#e8a7a3"/><circle cx="-5" cy="0" r="4" fill="#e8a7a3"/><circle cx="0" cy="0" r="2.8" fill="#f2cf72"/></g>
                <g transform="translate(174 32)"><circle cx="0" cy="-5" r="4" fill="#fffaf0"/><circle cx="5" cy="0" r="4" fill="#fffaf0"/><circle cx="0" cy="5" r="4" fill="#fffaf0"/><circle cx="-5" cy="0" r="4" fill="#fffaf0"/><circle cx="0" cy="0" r="2.8" fill="#e8b85a"/></g>
                <circle cx="59" cy="31" r="2.2" fill="#829973"/><circle cx="105" cy="31" r="2.2" fill="#829973"/><circle cx="151" cy="31" r="2.2" fill="#829973"/>
            </g>
        `,
    },
    {
        id: 'tape-check',
        key: 'tape',
        category: 'tape',
        name: '抹茶棋盘胶带',
        w: 204,
        h: 58,
        viewBox: '0 0 220 62',
        markup: `
            <defs>
                <clipPath id="tc_c">
                    <path d="M8 9 L212 8 L207 19 L214 30 L208 42 L213 53 L10 55 L4 44 L11 33 L6 21 Z"/>
                </clipPath>
                <pattern id="tc_p" width="24" height="24" patternUnits="userSpaceOnUse">
                    <rect width="24" height="24" fill="#f9f3e2"/>
                    <rect x="0" y="0" width="12" height="12" fill="#a2b591"/>
                    <rect x="12" y="12" width="12" height="12" fill="#a2b591"/>
                </pattern>
            </defs>
            <g clip-path="url(#tc_c)" opacity="0.86">
                <rect width="220" height="62" fill="url(#tc_p)"/>
            </g>
        `,
    },

    // ==================== 3. 复古邮票与票根 ====================
    {
        id: 'stamp',
        key: 'stamp',
        category: 'stamp',
        name: '山海云邮票',
        w: 112,
        h: 132,
        viewBox: '0 0 110 130',
        markup: `
            <defs>
                <linearGradient id="st_sky" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#d48c70"/>
                    <stop offset="55%" stop-color="#e9bd9b"/>
                    <stop offset="100%" stop-color="#f6e0c2"/>
                </linearGradient>
            </defs>
            <rect x="6" y="6" width="98" height="118" rx="3" fill="#fcf5e6" stroke="#c8b89b" stroke-width="1.4" stroke-dasharray="6 4"/>
            <rect x="13" y="13" width="84" height="104" fill="#9c5443"/>
            <rect x="17" y="17" width="76" height="72" fill="url(#st_sky)"/>
            <circle cx="72" cy="33" r="9.5" fill="#fff4d8"/>
            <path d="M17 70 Q34 50 51 64 T93 58 L93 89 L17 89 Z" fill="#6f4842"/>
            <path d="M17 77 Q38 62 59 75 T93 72 L93 89 L17 89 Z" fill="#4c3533"/>
            <path d="M26 43 Q34 38 42 43 Q48 39 54 44" fill="none" stroke="#fff5e4" stroke-width="2" stroke-linecap="round" opacity="0.85"/>
            <text x="55" y="102" text-anchor="middle" font-family="Georgia,serif" font-size="8.5" letter-spacing="1.6" fill="#fae4c3">CLOUDRIFT</text>
            <text x="55" y="112" text-anchor="middle" font-family="Georgia,serif" font-size="7" letter-spacing="1.2" fill="#e9c89f">POST · 20¢</text>
        `,
    },
    {
        id: 'stamp-cat',
        key: 'stamp',
        category: 'stamp',
        name: '午后猫咪邮票',
        w: 112,
        h: 132,
        viewBox: '0 0 110 130',
        markup: `
            <rect x="6" y="6" width="98" height="118" rx="3" fill="#faf3e3" stroke="#b9ad97" stroke-width="1.5" stroke-dasharray="5 4"/>
            <rect x="13" y="13" width="84" height="104" fill="#4a5e56"/>
            <rect x="17" y="17" width="76" height="74" fill="#efe6d1"/>
            <circle cx="55" cy="54" r="27" fill="#dce4d5"/>
            <g fill="#2e312e">
                <ellipse cx="53" cy="67" rx="18" ry="12"/>
                <circle cx="44" cy="53" r="10"/>
                <polygon points="35,48 38,37 44,44"/>
                <polygon points="46,44 52,37 54,48"/>
                <path d="M68 68 Q78 60 72 52" fill="none" stroke="#2e312e" stroke-width="3.6" stroke-linecap="round"/>
            </g>
            <path d="M39 53 Q41 55 43 53 M46 53 Q48 55 50 53" fill="none" stroke="#efe6d1" stroke-width="1.2" stroke-linecap="round"/>
            <circle cx="71" cy="31" r="4" fill="#d99079"/>
            <text x="55" y="103" text-anchor="middle" font-family="Georgia,serif" font-size="8" letter-spacing="1.5" fill="#f3e8d2">QUIET HOUR</text>
            <text x="55" y="112" text-anchor="middle" font-family="Georgia,serif" font-size="6.8" letter-spacing="1" fill="#c7d3c6">STUDY · 15¢</text>
        `,
    },
    {
        id: 'stamp-airmail',
        key: 'stamp',
        category: 'stamp',
        name: '航空云笺标',
        w: 176,
        h: 72,
        viewBox: '0 0 180 74',
        markup: `
            <rect x="4" y="4" width="172" height="66" rx="5" fill="#f8f2e4" stroke="#42638a" stroke-width="2"/>
            <rect x="9" y="9" width="162" height="56" rx="3" fill="none" stroke="#c35449" stroke-width="1.3" stroke-dasharray="7 4"/>
            <path d="M22 38 L52 24 L42 38 L52 44 L22 38 Z" fill="#42638a"/>
            <path d="M26 42 L40 42" stroke="#c35449" stroke-width="2" stroke-linecap="round"/>
            <text x="108" y="33" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="bold" letter-spacing="2.2" fill="#42638a">PAR AVION</text>
            <line x1="64" y1="40" x2="152" y2="40" stroke="#c35449" stroke-width="1.2"/>
            <text x="108" y="54" text-anchor="middle" font-family="Georgia,serif" font-size="9.5" letter-spacing="2.4" fill="#c35449">AIR MAIL · 云端</text>
        `,
    },
    {
        id: 'ticket-train',
        key: 'stamp',
        category: 'stamp',
        name: '云端列车票',
        w: 204,
        h: 84,
        viewBox: '0 0 210 86',
        markup: `
            <path d="M10 8 H152 A7 7 0 0 0 166 8 H200 V32 A11 11 0 0 0 200 54 V78 H166 A7 7 0 0 0 152 78 H10 V54 A11 11 0 0 0 10 32 Z" fill="#f4e6c9" stroke="#b39368" stroke-width="1.6"/>
            <line x1="159" y1="15" x2="159" y2="71" stroke="#b39368" stroke-width="1.2" stroke-dasharray="3 3"/>
            <rect x="20" y="16" width="128" height="16" rx="2" fill="#6b5142"/>
            <text x="84" y="27.5" text-anchor="middle" font-family="Georgia,serif" font-size="8.8" letter-spacing="1.8" fill="#fbf2df">CLOUDRIFT EXPRESS</text>
            <text x="22" y="49" font-family="Georgia,serif" font-size="11" font-weight="bold" fill="#4a392d">STUDY → DREAM</text>
            <text x="22" y="65" font-family="monospace" font-size="8.5" fill="#7c634c">NO. 0529 · SEAT 07A</text>
            <g transform="translate(179 43) rotate(-90)">
                <text x="0" y="4" text-anchor="middle" font-family="monospace" font-size="8" letter-spacing="1.4" fill="#7c634c">ADMIT ONE</text>
            </g>
        `,
    },
    {
        id: 'ticket-cinema',
        key: 'stamp',
        category: 'stamp',
        name: '午夜放映券',
        w: 204,
        h: 84,
        viewBox: '0 0 210 86',
        markup: `
            <path d="M12 8 H198 V29 A14 14 0 0 0 198 57 V78 H12 V57 A14 14 0 0 0 12 29 Z" fill="#3a4552" stroke="#d9bc82" stroke-width="1.8"/>
            <rect x="20" y="15" width="170" height="56" rx="2" fill="none" stroke="#d9bc82" stroke-width="1" stroke-dasharray="4 3" opacity="0.8"/>
            <text x="105" y="34" text-anchor="middle" font-family="Georgia,serif" font-size="8.5" letter-spacing="2.4" fill="#e9cf98">★ LATE NIGHT ★</text>
            <text x="105" y="51" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="bold" letter-spacing="2" fill="#fbf3df">CINEMA</text>
            <text x="105" y="64" text-anchor="middle" font-family="monospace" font-size="7.8" letter-spacing="1.4" fill="#c7b593">ROW 04 · SEAT 12</text>
        `,
    },

    // ==================== 4. 火漆与橡胶印章 ====================
    {
        id: 'wax-cloud',
        key: 'stamp',
        category: 'seal',
        name: '赤陶云火漆',
        w: 112,
        h: 112,
        viewBox: '0 0 110 110',
        markup: `
            <defs>
                <radialGradient id="wx_r" cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stop-color="#c96e5d"/>
                    <stop offset="55%" stop-color="#9e4337"/>
                    <stop offset="100%" stop-color="#6b2720"/>
                </radialGradient>
            </defs>
            <path d="M55 7 C70 6 86 14 95 27 C104 40 103 59 97 73 C91 88 77 99 60 102 C43 105 24 98 14 84 C5 71 7 50 13 35 C19 19 37 8 55 7 Z" fill="url(#wx_r)"/>
            <circle cx="55" cy="55" r="35" fill="none" stroke="#d88878" stroke-width="2.5" opacity="0.55"/>
            <circle cx="55" cy="55" r="31" fill="#8b382d" stroke="#5d1f18" stroke-width="1.2"/>
            <path d="M35 62 H73 C78 62 81 58 80 54 C79 50 75 48 71 49 C70 42 63 38 56 40 C51 41 48 45 47 48 C42 46 36 49 35 54 C34 58 32 62 35 62 Z" fill="#cb7766" stroke="#66231c" stroke-width="1"/>
            <path d="M55 29 L56.8 34 L62 35.5 L56.8 37 L55 42 L53.2 37 L48 35.5 L53.2 34 Z" fill="#e6a695"/>
            <path d="M31 28 Q42 20 55 20" fill="none" stroke="#f0b6a8" stroke-width="2" stroke-linecap="round" opacity="0.45"/>
        `,
    },
    {
        id: 'wax-rose',
        key: 'stamp',
        category: 'seal',
        name: '雾粉玫瑰火漆',
        w: 112,
        h: 112,
        viewBox: '0 0 110 110',
        markup: `
            <defs>
                <radialGradient id="wr_r" cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stop-color="#e2b4b4"/>
                    <stop offset="55%" stop-color="#bd8084"/>
                    <stop offset="100%" stop-color="#875056"/>
                </radialGradient>
            </defs>
            <path d="M53 8 C71 7 88 16 96 31 C104 45 101 63 94 78 C86 92 71 101 54 102 C36 103 19 94 12 79 C5 64 8 44 16 29 C24 16 37 9 53 8 Z" fill="url(#wr_r)"/>
            <circle cx="55" cy="55" r="34" fill="none" stroke="#f2cfd0" stroke-width="2.2" opacity="0.6"/>
            <circle cx="55" cy="55" r="30" fill="#ab6e73" stroke="#764247" stroke-width="1.2"/>
            <g fill="none" stroke="#f2d2d2" stroke-width="2.2" stroke-linecap="round">
                <path d="M55 55 C55 49 62 49 62 55 C62 63 48 64 47 54 C46 43 66 40 69 54 C71 67 45 73 40 57 C36 44 50 33 65 37"/>
                <path d="M55 71 L55 79 M47 75 Q55 72 63 75"/>
            </g>
        `,
    },
    {
        id: 'ink-postmark',
        key: 'stamp',
        category: 'seal',
        name: '双环邮戳章',
        w: 152,
        h: 98,
        viewBox: '0 0 156 100',
        markup: `
            <g stroke="#5b493f" fill="none" opacity="0.82">
                <circle cx="50" cy="50" r="40" stroke-width="2.2"/>
                <circle cx="50" cy="50" r="31" stroke-width="1.2" stroke-dasharray="3 2"/>
                <line x1="19" y1="42" x2="81" y2="42" stroke-width="1.2"/>
                <line x1="19" y1="58" x2="81" y2="58" stroke-width="1.2"/>
                <path d="M92 32 Q104 25 116 32 T140 32 T154 32" stroke-width="1.8"/>
                <path d="M95 44 Q107 37 119 44 T143 44 T154 44" stroke-width="1.8"/>
                <path d="M95 56 Q107 49 119 56 T143 56 T154 56" stroke-width="1.8"/>
                <path d="M92 68 Q104 61 116 68 T140 68 T154 68" stroke-width="1.8"/>
            </g>
            <g fill="#5b493f" opacity="0.85" text-anchor="middle" font-family="Georgia,serif">
                <text x="50" y="33" font-size="7.5" letter-spacing="1.4">CLOUDRIFT</text>
                <text x="50" y="53" font-size="9.5" font-weight="bold" letter-spacing="1.2">STUDY LOG</text>
                <text x="50" y="72" font-size="7.2" letter-spacing="1.6">★ 2026 ★</text>
            </g>
        `,
    },
    {
        id: 'ink-checked',
        key: 'stamp',
        category: 'seal',
        name: '专注达成章',
        w: 138,
        h: 76,
        viewBox: '0 0 144 80',
        markup: `
            <g transform="rotate(-5 72 40)" opacity="0.86">
                <rect x="8" y="10" width="128" height="60" rx="10" fill="none" stroke="#b6483e" stroke-width="3"/>
                <rect x="14" y="16" width="116" height="48" rx="6" fill="none" stroke="#b6483e" stroke-width="1.2" stroke-dasharray="4 2"/>
                <text x="72" y="39" text-anchor="middle" font-family="Georgia,'Songti SC',serif" font-size="16" font-weight="bold" letter-spacing="3" fill="#b6483e">专注达成</text>
                <text x="72" y="56" text-anchor="middle" font-family="monospace" font-size="9" letter-spacing="2.2" fill="#b6483e">CHECKED · OK</text>
            </g>
        `,
    },

    // ==================== 5. 镭射与幻彩装饰 ====================
    {
        id: 'holo-star',
        key: 'flower',
        category: 'holo',
        name: '流光星芒',
        w: 118,
        h: 118,
        viewBox: '0 0 112 112',
        markup: `
            <defs>
                <linearGradient id="hs_g" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#ffd1ec"/>
                    <stop offset="28%" stop-color="#d7c6ff"/>
                    <stop offset="56%" stop-color="#a8f0f4"/>
                    <stop offset="82%" stop-color="#fef5b5"/>
                    <stop offset="100%" stop-color="#ffc3e3"/>
                </linearGradient>
                <linearGradient id="hs_s" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#9e87d6"/>
                    <stop offset="50%" stop-color="#69b8c8"/>
                    <stop offset="100%" stop-color="#df86b5"/>
                </linearGradient>
            </defs>
            <path d="M56 8 C58 37 64 46 102 52 C64 58 58 67 56 98 C54 67 48 58 10 52 C48 46 54 37 56 8 Z" fill="url(#hs_g)" stroke="url(#hs_s)" stroke-width="1.8" stroke-linejoin="round"/>
            <path d="M56 20 C57 42 61 48 84 52 C61 56 57 62 56 84 C55 62 51 56 28 52 C51 48 55 42 56 20 Z" fill="#ffffff" opacity="0.48"/>
            <path d="M88 14 C89 22 91 25 100 26 C91 27 89 30 88 38 C87 30 85 27 76 26 C85 25 87 22 88 14 Z" fill="url(#hs_g)" stroke="url(#hs_s)" stroke-width="1.2"/>
            <path d="M25 74 C26 80 28 82 35 83 C28 84 26 86 25 92 C24 86 22 84 15 83 C22 82 24 80 25 74 Z" fill="url(#hs_g)" stroke="url(#hs_s)" stroke-width="1.1"/>
            <circle cx="84" cy="84" r="3.2" fill="#e8fbff" stroke="#9b8ad6" stroke-width="1"/>
            <circle cx="24" cy="24" r="2.4" fill="#ffe6f5" stroke="#df86b5" stroke-width="0.9"/>
        `,
    },
    {
        id: 'holo-butterfly',
        key: 'flower',
        category: 'holo',
        name: '幻彩镭射蝶',
        w: 132,
        h: 108,
        viewBox: '0 0 130 106',
        markup: `
            <defs>
                <linearGradient id="hb_g" x1="10%" y1="0%" x2="90%" y2="100%">
                    <stop offset="0%" stop-color="#ffe0f3"/>
                    <stop offset="30%" stop-color="#c9d5ff"/>
                    <stop offset="58%" stop-color="#aef4eb"/>
                    <stop offset="82%" stop-color="#fff4be"/>
                    <stop offset="100%" stop-color="#f7bfe3"/>
                </linearGradient>
                <linearGradient id="hb_e" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#a582cc"/>
                    <stop offset="50%" stop-color="#69afc2"/>
                    <stop offset="100%" stop-color="#d47ea8"/>
                </linearGradient>
            </defs>
            <g fill="url(#hb_g)" stroke="url(#hb_e)" stroke-width="1.7">
                <path d="M65 48 C54 18 22 6 12 24 C4 38 18 55 44 57 C25 60 18 76 28 88 C39 98 58 84 65 64 Z"/>
                <path d="M65 48 C76 18 108 6 118 24 C126 38 112 55 86 57 C105 60 112 76 102 88 C91 98 72 84 65 64 Z"/>
            </g>
            <g fill="#ffffff" opacity="0.46">
                <ellipse cx="36" cy="34" rx="12" ry="7" transform="rotate(-24 36 34)"/>
                <ellipse cx="94" cy="34" rx="12" ry="7" transform="rotate(24 94 34)"/>
                <circle cx="42" cy="73" r="5"/><circle cx="88" cy="73" r="5"/>
            </g>
            <g stroke="url(#hb_e)" stroke-width="1.6" fill="none" stroke-linecap="round">
                <path d="M65 36 Q57 20 49 16"/><path d="M65 36 Q73 20 81 16"/>
            </g>
            <rect x="62.2" y="34" width="5.6" height="36" rx="2.8" fill="#7c7399"/>
            <path d="M25 18 L27 23 L32 24 L27 25 L25 30 L23 25 L18 24 L23 23 Z" fill="#ffffff" opacity="0.88"/>
        `,
    },
    {
        id: 'holo-ribbon',
        key: 'tape',
        category: 'holo',
        name: '珠光丝带结',
        w: 140,
        h: 96,
        viewBox: '0 0 144 100',
        markup: `
            <defs>
                <linearGradient id="hr_g" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#ffe7f5"/>
                    <stop offset="35%" stop-color="#d7deff"/>
                    <stop offset="68%" stop-color="#c3f7f2"/>
                    <stop offset="100%" stop-color="#fff2c9"/>
                </linearGradient>
                <linearGradient id="hr_s" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#c77da7"/>
                    <stop offset="50%" stop-color="#7c96cc"/>
                    <stop offset="100%" stop-color="#69b5b3"/>
                </linearGradient>
            </defs>
            <g fill="url(#hr_g)" stroke="url(#hr_s)" stroke-width="1.8" stroke-linejoin="round">
                <path d="M66 48 L34 90 L48 86 L55 95 L72 56 Z"/>
                <path d="M78 48 L110 90 L96 86 L89 95 L72 56 Z"/>
                <path d="M72 44 C50 14 14 14 14 38 C14 58 46 60 72 48 Z"/>
                <path d="M72 44 C94 14 130 14 130 38 C130 58 98 60 72 48 Z"/>
                <ellipse cx="72" cy="46" rx="10" ry="11"/>
            </g>
            <path d="M27 33 Q42 25 56 34 M117 33 Q102 25 88 34" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.72"/>
            <path d="M126 14 L127.5 19 L132 20.5 L127.5 22 L126 27 L124.5 22 L120 20.5 L124.5 19 Z" fill="#ffffff" stroke="#99a8d8" stroke-width="0.8"/>
        `,
    },
    {
        id: 'holo-moon',
        key: 'flower',
        category: 'holo',
        name: '极光新月坠',
        w: 108,
        h: 132,
        viewBox: '0 0 104 128',
        markup: `
            <defs>
                <linearGradient id="hm_g" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#fff4bf"/>
                    <stop offset="35%" stop-color="#ffd1eb"/>
                    <stop offset="70%" stop-color="#b9e2ff"/>
                    <stop offset="100%" stop-color="#c3f7e7"/>
                </linearGradient>
                <linearGradient id="hm_s" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#c99c52"/>
                    <stop offset="50%" stop-color="#a87ec4"/>
                    <stop offset="100%" stop-color="#5da8ba"/>
                </linearGradient>
            </defs>
            <path d="M62 14 C34 15 16 40 22 68 C28 96 58 108 82 94 C60 95 44 79 44 56 C44 37 52 24 62 14 Z" fill="url(#hm_g)" stroke="url(#hm_s)" stroke-width="1.9" stroke-linejoin="round"/>
            <path d="M32 42 Q28 58 34 74" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.68"/>
            <line x1="65" y1="30" x2="65" y2="62" stroke="url(#hm_s)" stroke-width="1.2" stroke-dasharray="2 2"/>
            <path d="M65 56 L68 65 L77 68 L68 71 L65 80 L62 71 L53 68 L62 65 Z" fill="url(#hm_g)" stroke="url(#hm_s)" stroke-width="1.3"/>
            <line x1="78" y1="95" x2="78" y2="112" stroke="url(#hm_s)" stroke-width="1.1"/>
            <circle cx="78" cy="116" r="4.5" fill="url(#hm_g)" stroke="url(#hm_s)" stroke-width="1.2"/>
        `,
    },
    {
        id: 'holo-heart',
        key: 'flower',
        category: 'holo',
        name: '液态银爱心',
        w: 112,
        h: 106,
        viewBox: '0 0 110 104',
        markup: `
            <defs>
                <linearGradient id="hh_g" x1="15%" y1="0%" x2="85%" y2="100%">
                    <stop offset="0%" stop-color="#ffffff"/>
                    <stop offset="24%" stop-color="#f7d6ee"/>
                    <stop offset="52%" stop-color="#c9dcff"/>
                    <stop offset="78%" stop-color="#c2f5ef"/>
                    <stop offset="100%" stop-color="#e5d7f7"/>
                </linearGradient>
                <linearGradient id="hh_s" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#b992c7"/>
                    <stop offset="50%" stop-color="#7c9ec2"/>
                    <stop offset="100%" stop-color="#b289ab"/>
                </linearGradient>
            </defs>
            <path d="M55 92 C55 92 14 66 14 36 C14 20 27 11 40 14 C48 16 53 22 55 28 C57 22 62 16 70 14 C83 11 96 20 96 36 C96 66 55 92 55 92 Z" fill="url(#hh_g)" stroke="url(#hh_s)" stroke-width="2"/>
            <path d="M27 32 C27 24 35 20 42 23" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.85"/>
            <path d="M77 45 C72 60 61 72 55 78" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" opacity="0.6"/>
            <path d="M88 10 L90 16 L96 18 L90 20 L88 26 L86 20 L80 18 L86 16 Z" fill="#ffffff" stroke="#a690c7" stroke-width="0.9"/>
        `,
    },

    // ==================== 6. 便签与框线 ====================
    {
        id: 'memo-grid',
        key: 'tape',
        category: 'memo',
        name: '格子撕页便签',
        w: 176,
        h: 150,
        viewBox: '0 0 180 154',
        markup: `
            <defs>
                <pattern id="mg_p" width="16" height="16" patternUnits="userSpaceOnUse">
                    <path d="M16 0V16H0" fill="none" stroke="#d8cdb8" stroke-width="0.9"/>
                </pattern>
            </defs>
            <path d="M12 14 H168 V138 L158 145 L147 137 L136 146 L124 138 L112 146 L100 138 L88 146 L76 138 L64 146 L52 138 L40 146 L28 138 L18 145 L12 139 Z" fill="#fffaf0" stroke="#cbbda4" stroke-width="1.4"/>
            <rect x="20" y="34" width="140" height="96" fill="url(#mg_p)"/>
            <rect x="64" y="4" width="52" height="17" rx="2" fill="#e1bfa0" fill-opacity="0.82" transform="rotate(-2 90 12)"/>
            <text x="24" y="29" font-family="Georgia,serif" font-size="9" letter-spacing="1.6" fill="#8b7760">MEMO NOTE</text>
            <line x1="20" y1="34" x2="160" y2="34" stroke="#c9b498" stroke-width="1.1"/>
        `,
    },
    {
        id: 'memo-polaroid',
        key: 'stamp',
        category: 'memo',
        name: '复古拍立得框',
        w: 162,
        h: 192,
        viewBox: '0 0 164 196',
        markup: `
            <rect x="9" y="10" width="146" height="176" rx="4" fill="#3a2f24" opacity="0.1"/>
            <rect x="6" y="6" width="146" height="176" rx="4" fill="#fffdf8" stroke="#d8cfbe" stroke-width="1.4"/>
            <rect x="17" y="18" width="124" height="122" rx="2" fill="#ece5d5" fill-opacity="0.35" stroke="#cec4b0" stroke-width="1" stroke-dasharray="4 3"/>
            <path d="M58 2 L100 1 L98 15 L56 16 Z" fill="#d9c0a3" fill-opacity="0.78"/>
            <text x="79" y="164" text-anchor="middle" font-family="Georgia,serif" font-size="10" letter-spacing="1.8" fill="#8f7e6a">SWEET MEMORY</text>
            <circle cx="134" cy="161" r="2.2" fill="#cfa08f"/>
        `,
    },
    {
        id: 'memo-film',
        key: 'stamp',
        category: 'memo',
        name: '35mm 胶片框',
        w: 212,
        h: 96,
        viewBox: '0 0 216 98',
        markup: `
            <rect x="4" y="8" width="208" height="82" rx="5" fill="#2f2c2a"/>
            <g fill="#f5efe3">
                <rect x="14" y="13" width="10" height="7" rx="1.5"/><rect x="34" y="13" width="10" height="7" rx="1.5"/>
                <rect x="54" y="13" width="10" height="7" rx="1.5"/><rect x="74" y="13" width="10" height="7" rx="1.5"/>
                <rect x="94" y="13" width="10" height="7" rx="1.5"/><rect x="114" y="13" width="10" height="7" rx="1.5"/>
                <rect x="134" y="13" width="10" height="7" rx="1.5"/><rect x="154" y="13" width="10" height="7" rx="1.5"/>
                <rect x="174" y="13" width="10" height="7" rx="1.5"/><rect x="194" y="13" width="10" height="7" rx="1.5"/>
                <rect x="14" y="78" width="10" height="7" rx="1.5"/><rect x="34" y="78" width="10" height="7" rx="1.5"/>
                <rect x="54" y="78" width="10" height="7" rx="1.5"/><rect x="74" y="78" width="10" height="7" rx="1.5"/>
                <rect x="94" y="78" width="10" height="7" rx="1.5"/><rect x="114" y="78" width="10" height="7" rx="1.5"/>
                <rect x="134" y="78" width="10" height="7" rx="1.5"/><rect x="154" y="78" width="10" height="7" rx="1.5"/>
                <rect x="174" y="78" width="10" height="7" rx="1.5"/><rect x="194" y="78" width="10" height="7" rx="1.5"/>
            </g>
            <rect x="14" y="25" width="58" height="48" rx="2" fill="#fffaf0" fill-opacity="0.16" stroke="#c89e64" stroke-width="0.9"/>
            <rect x="79" y="25" width="58" height="48" rx="2" fill="#fffaf0" fill-opacity="0.16" stroke="#c89e64" stroke-width="0.9"/>
            <rect x="144" y="25" width="58" height="48" rx="2" fill="#fffaf0" fill-opacity="0.16" stroke="#c89e64" stroke-width="0.9"/>
            <text x="43" y="52" text-anchor="middle" font-family="monospace" font-size="8" fill="#e2b979">01A</text>
            <text x="108" y="52" text-anchor="middle" font-family="monospace" font-size="8" fill="#e2b979">02A</text>
            <text x="173" y="52" text-anchor="middle" font-family="monospace" font-size="8" fill="#e2b979">03A</text>
        `,
    },
    {
        id: 'memo-checklist',
        key: 'tape',
        category: 'memo',
        name: '今日小清单',
        w: 164,
        h: 158,
        viewBox: '0 0 168 162',
        markup: `
            <rect x="8" y="10" width="152" height="144" rx="10" fill="#fbf6e8" stroke="#cbbca4" stroke-width="1.5"/>
            <rect x="8" y="10" width="152" height="30" rx="10" fill="#889882"/>
            <rect x="8" y="28" width="152" height="12" fill="#889882"/>
            <text x="84" y="30" text-anchor="middle" font-family="Georgia,serif" font-size="11" letter-spacing="2" fill="#fffaf0">TO-DO LIST</text>
            <g stroke="#928675" stroke-width="1.3" fill="none">
                <rect x="22" y="54" width="13" height="13" rx="3"/>
                <rect x="22" y="81" width="13" height="13" rx="3"/>
                <rect x="22" y="108" width="13" height="13" rx="3"/>
                <rect x="22" y="132" width="13" height="13" rx="3"/>
            </g>
            <path d="M25 60 L28 64 L34 56" fill="none" stroke="#c46a59" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <g stroke="#d5cab6" stroke-width="1.2" stroke-dasharray="3 2">
                <line x1="43" y1="65" x2="146" y2="65"/>
                <line x1="43" y1="92" x2="146" y2="92"/>
                <line x1="43" y1="119" x2="146" y2="119"/>
                <line x1="43" y1="143" x2="146" y2="143"/>
            </g>
        `,
    },
    {
        id: 'memo-cloud',
        key: 'flower',
        category: 'memo',
        name: '云朵对话框',
        w: 184,
        h: 118,
        viewBox: '0 0 188 122',
        markup: `
            <path d="M38 90 C20 90 12 76 16 62 C11 45 25 30 43 32 C52 14 78 10 95 22 C111 10 139 14 147 32 C166 32 178 48 172 65 C176 80 163 92 146 90 H66 L44 108 L48 90 Z" fill="#fffdf7" stroke="#9aa8b5" stroke-width="2" stroke-linejoin="round"/>
            <path d="M40 83 C27 83 22 72 25 63" fill="none" stroke="#d5e2eb" stroke-width="2.2" stroke-linecap="round"/>
            <circle cx="152" cy="46" r="2.2" fill="#e5b3bc"/>
            <circle cx="159" cy="54" r="1.5" fill="#c3d8e8"/>
        `,
    },
    {
        id: 'memo-divider',
        key: 'tape',
        category: 'memo',
        name: '星月分隔线',
        w: 248,
        h: 42,
        viewBox: '0 0 260 44',
        markup: `
            <line x1="10" y1="22" x2="96" y2="22" stroke="#9d876c" stroke-width="1.4" stroke-linecap="round"/>
            <line x1="164" y1="22" x2="250" y2="22" stroke="#9d876c" stroke-width="1.4" stroke-linecap="round"/>
            <circle cx="106" cy="22" r="2.2" fill="#c5a46d"/>
            <circle cx="154" cy="22" r="2.2" fill="#c5a46d"/>
            <path d="M130 7 L133 17 L143 22 L133 27 L130 37 L127 27 L117 22 L127 17 Z" fill="#e3c07c" stroke="#9d7b3f" stroke-width="1.1"/>
            <circle cx="18" cy="22" r="2.4" fill="none" stroke="#9d876c" stroke-width="1.2"/>
            <circle cx="242" cy="22" r="2.4" fill="none" stroke="#9d876c" stroke-width="1.2"/>
        `,
    },

    // ==================== 7. 日常与情绪 ====================
    {
        id: 'daily-latte',
        key: 'leaf',
        category: 'cafe',
        name: '冰拿铁咖啡',
        w: 96,
        h: 126,
        viewBox: '0 0 96 128',
        markup: `
            <line x1="56" y1="8" x2="49" y2="36" stroke="#6c8070" stroke-width="4" stroke-linecap="round"/>
            <path d="M22 38 C22 22 74 22 74 38 Z" fill="#f7f2e7" fill-opacity="0.72" stroke="#8a7968" stroke-width="1.8"/>
            <path d="M24 40 H72 L65 116 C64 120 59 122 48 122 C37 122 32 120 31 116 Z" fill="#f6efe2" stroke="#8a7968" stroke-width="1.8" stroke-linejoin="round"/>
            <path d="M26 56 Q48 64 70 55 L65 115 C64 119 58 121 48 121 C38 121 32 119 31 115 Z" fill="#b48460"/>
            <path d="M27 72 Q48 79 69 71 L65 115 C64 119 58 121 48 121 C38 121 32 119 31 115 Z" fill="#d9bda0" fill-opacity="0.72"/>
            <rect x="33" y="47" width="12" height="12" rx="2.5" fill="#fffaf2" fill-opacity="0.76" stroke="#a69381" stroke-width="1" transform="rotate(-12 39 53)"/>
            <rect x="51" y="49" width="11" height="11" rx="2.5" fill="#fffaf2" fill-opacity="0.72" stroke="#a69381" stroke-width="1" transform="rotate(14 56 54)"/>
            <rect x="27" y="78" width="42" height="22" rx="4" fill="#fffaf0" stroke="#c8b79e" stroke-width="1.1"/>
            <text x="48" y="92" text-anchor="middle" font-family="Georgia,serif" font-size="8.5" letter-spacing="1" fill="#6b5142">LATTE</text>
        `,
    },
    {
        id: 'daily-milktea',
        key: 'leaf',
        category: 'cafe',
        name: '啵啵奶茶杯',
        w: 96,
        h: 126,
        viewBox: '0 0 96 128',
        markup: `
            <line x1="54" y1="8" x2="48" y2="38" stroke="#c7838a" stroke-width="5.5" stroke-linecap="round"/>
            <rect x="19" y="34" width="58" height="8" rx="4" fill="#fff8ec" stroke="#997f6d" stroke-width="1.6"/>
            <path d="M23 42 H73 L66 114 C65 119 59 122 48 122 C37 122 31 119 30 114 Z" fill="#e8cba7" stroke="#997f6d" stroke-width="1.7" stroke-linejoin="round"/>
            <path d="M24 42 H72 L70 57 Q59 63 48 56 Q36 63 26 57 Z" fill="#fffaf2"/>
            <g fill="#4f392c">
                <circle cx="37" cy="112" r="4.3"/><circle cx="48" cy="114" r="4.3"/><circle cx="59" cy="111" r="4.3"/>
                <circle cx="42" cy="103" r="4.1"/><circle cx="54" cy="103" r="4.1"/><circle cx="48" cy="95" r="3.8"/>
            </g>
            <path d="M44 74 C44 70 49 68 51 71 C53 68 58 70 58 74 C58 79 51 83 51 83 C51 83 44 79 44 74 Z" fill="#d97b82" transform="translate(-3 0)"/>
        `,
    },
    {
        id: 'daily-cake',
        key: 'flower',
        category: 'cafe',
        name: '草莓小蛋糕',
        w: 118,
        h: 108,
        viewBox: '0 0 116 108',
        markup: `
            <ellipse cx="58" cy="92" rx="46" ry="10" fill="#ebe3d5" stroke="#bfb29d" stroke-width="1.4"/>
            <path d="M22 86 L24 46 L94 40 L92 86 Z" fill="#f7e3b7" stroke="#b69362" stroke-width="1.6" stroke-linejoin="round"/>
            <path d="M23 64 L93 59 L93 68 L23 73 Z" fill="#fffaf4"/>
            <path d="M23 68 L93 63" stroke="#e48b94" stroke-width="3.2" stroke-linecap="round"/>
            <path d="M22 46 Q34 55 46 45 Q58 54 70 43 Q82 52 94 40 L91 34 L25 40 Z" fill="#fffdf8" stroke="#d5c9b8" stroke-width="1.3"/>
            <path d="M58 14 C67 14 73 25 69 35 C66 42 50 42 47 35 C43 25 49 14 58 14 Z" fill="#dc5f68" stroke="#a63c46" stroke-width="1.4"/>
            <path d="M51 16 Q58 22 65 16 Q58 10 51 16 Z" fill="#739465"/>
            <g fill="#f9d8aa">
                <circle cx="54" cy="25" r="1"/><circle cx="62" cy="27" r="1"/><circle cx="57" cy="33" r="1"/>
            </g>
        `,
    },
    {
        id: 'daily-sun',
        key: 'flower',
        category: 'weather',
        name: '晴朗小太阳',
        w: 108,
        h: 108,
        viewBox: '0 0 108 108',
        markup: `
            <g stroke="#e3a642" stroke-width="3.2" stroke-linecap="round">
                <line x1="54" y1="8" x2="54" y2="20"/><line x1="54" y1="88" x2="54" y2="100"/>
                <line x1="8" y1="54" x2="20" y2="54"/><line x1="88" y1="54" x2="100" y2="54"/>
                <line x1="21" y1="21" x2="30" y2="30"/><line x1="78" y1="78" x2="87" y2="87"/>
                <line x1="87" y1="21" x2="78" y2="30"/><line x1="30" y1="78" x2="21" y2="87"/>
            </g>
            <circle cx="54" cy="54" r="24" fill="#f9d872" stroke="#d89b38" stroke-width="2"/>
            <circle cx="46" cy="51" r="2.2" fill="#6b4d25"/><circle cx="62" cy="51" r="2.2" fill="#6b4d25"/>
            <ellipse cx="41" cy="57" rx="3.8" ry="2.2" fill="#ec9a88" opacity="0.65"/>
            <ellipse cx="67" cy="57" rx="3.8" ry="2.2" fill="#ec9a88" opacity="0.65"/>
            <path d="M49 58 Q54 63 59 58" fill="none" stroke="#6b4d25" stroke-width="1.8" stroke-linecap="round"/>
        `,
    },
    {
        id: 'daily-raincloud',
        key: 'leaf',
        category: 'weather',
        name: '绵绵小雨云',
        w: 118,
        h: 108,
        viewBox: '0 0 120 110',
        markup: `
            <path d="M30 66 H92 C104 66 111 57 109 47 C107 38 99 33 90 35 C87 20 71 12 56 17 C45 20 39 29 38 36 C25 34 14 43 15 54 C16 61 22 66 30 66 Z" fill="#e2ecf2" stroke="#859eb0" stroke-width="2" stroke-linejoin="round"/>
            <g fill="#7ba6c7">
                <path d="M38 75 C38 75 33 84 38 87 C43 84 38 75 38 75 Z"/>
                <path d="M60 79 C60 79 55 88 60 91 C65 88 60 79 60 79 Z"/>
                <path d="M82 75 C82 75 77 84 82 87 C87 84 82 75 82 75 Z"/>
                <path d="M49 91 C49 91 45 98 49 101 C53 98 49 91 49 91 Z"/>
                <path d="M71 91 C71 91 67 98 71 101 C75 98 71 91 71 91 Z"/>
            </g>
        `,
    },
    {
        id: 'daily-crescent',
        key: 'flower',
        category: 'weather',
        name: '晚安云月',
        w: 122,
        h: 108,
        viewBox: '0 0 124 110',
        markup: `
            <path d="M74 16 C52 17 38 36 42 56 C46 76 68 86 87 76 C70 77 58 65 58 48 C58 34 65 24 74 16 Z" fill="#f7de8a" stroke="#c89b42" stroke-width="1.8" stroke-linejoin="round"/>
            <path d="M20 88 H74 C82 88 87 82 85 75 C84 69 78 66 72 67 C69 58 58 54 49 58 C43 60 40 65 39 69 C30 67 21 73 21 81 C21 85 18 88 20 88 Z" fill="#fffaf0" stroke="#b9c3cf" stroke-width="1.7"/>
            <path d="M96 26 L98 32 L104 34 L98 36 L96 42 L94 36 L88 34 L94 32 Z" fill="#f5d376" stroke="#c89b42" stroke-width="0.9"/>
            <circle cx="28" cy="36" r="2.2" fill="#e8c36a"/>
            <circle cx="102" cy="60" r="1.8" fill="#d8b9e0"/>
        `,
    },
    {
        id: 'daily-sparkle-heart',
        key: 'flower',
        category: 'memo',
        name: '涂鸦小心心',
        w: 118,
        h: 104,
        viewBox: '0 0 120 106',
        markup: `
            <path d="M52 84 C52 84 20 62 20 38 C20 26 30 19 40 22 C46 24 50 28 52 33 C54 28 58 24 64 22 C74 19 84 26 84 38 C84 62 52 84 52 84 Z" fill="#f0a8b0" stroke="#c16874" stroke-width="2" stroke-linejoin="round"/>
            <path d="M31 36 Q35 29 42 31" fill="none" stroke="#fff5f7" stroke-width="3" stroke-linecap="round"/>
            <path d="M94 56 C94 56 80 46 80 35 C80 29 85 26 89 28 C92 29 93 31 94 33 C95 31 96 29 99 28 C103 26 108 29 108 35 C108 46 94 56 94 56 Z" fill="#f8d2d8" stroke="#c77883" stroke-width="1.5"/>
            <path d="M98 72 L100 77 L105 79 L100 81 L98 86 L96 81 L91 79 L96 77 Z" fill="#f3cf73"/>
            <circle cx="16" cy="70" r="2.5" fill="#f3cf73"/>
        `,
    },

    // ==================== 8. 星期与手写签 ====================
    {
        id: 'date-today',
        key: 'stamp',
        category: 'date',
        name: 'TODAY 标题签',
        w: 164,
        h: 64,
        viewBox: '0 0 168 66',
        markup: `
            <rect x="6" y="8" width="156" height="50" rx="25" fill="#f7e6cf" stroke="#b98d62" stroke-width="1.8"/>
            <rect x="12" y="14" width="144" height="38" rx="19" fill="none" stroke="#c89e74" stroke-width="1" stroke-dasharray="4 3"/>
            <text x="84" y="39" text-anchor="middle" font-family="Georgia,serif" font-size="18" font-weight="bold" letter-spacing="4" fill="#6b4c39">TODAY</text>
            <circle cx="28" cy="33" r="3" fill="#c97d6b"/><circle cx="140" cy="33" r="3" fill="#c97d6b"/>
        `,
    },
    {
        id: 'date-week',
        key: 'tape',
        category: 'date',
        name: '星期打卡条',
        w: 224,
        h: 54,
        viewBox: '0 0 230 56',
        markup: `
            <rect x="4" y="6" width="222" height="44" rx="10" fill="#fffaf0" stroke="#cabda6" stroke-width="1.5"/>
            <g font-family="Georgia,serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#6a5c4d">
                <circle cx="25" cy="28" r="12" fill="#e8efe1" stroke="#8da083" stroke-width="1.2"/><text x="25" y="32">M</text>
                <circle cx="55" cy="28" r="12" fill="#f6efe2" stroke="#cbbca4" stroke-width="1.1"/><text x="55" y="32">T</text>
                <circle cx="85" cy="28" r="12" fill="#f6efe2" stroke="#cbbca4" stroke-width="1.1"/><text x="85" y="32">W</text>
                <circle cx="115" cy="28" r="12" fill="#f6efe2" stroke="#cbbca4" stroke-width="1.1"/><text x="115" y="32">T</text>
                <circle cx="145" cy="28" r="12" fill="#f6efe2" stroke="#cbbca4" stroke-width="1.1"/><text x="145" y="32">F</text>
                <circle cx="175" cy="28" r="12" fill="#f9e6e8" stroke="#d59ca3" stroke-width="1.2"/><text x="175" y="32" fill="#a85c65">S</text>
                <circle cx="205" cy="28" r="12" fill="#f9e6e8" stroke="#d59ca3" stroke-width="1.2"/><text x="205" y="32" fill="#a85c65">S</text>
            </g>
        `,
    },
    {
        id: 'date-lucky',
        key: 'stamp',
        category: 'date',
        name: 'LUCKY DAY 徽章',
        w: 118,
        h: 118,
        viewBox: '0 0 116 116',
        markup: `
            <circle cx="58" cy="58" r="48" fill="#efe4c8" stroke="#b99654" stroke-width="2" stroke-dasharray="6 3"/>
            <circle cx="58" cy="58" r="40" fill="#fffaf0" stroke="#c8a866" stroke-width="1.4"/>
            <text x="58" y="47" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="bold" letter-spacing="1.6" fill="#7c5d32">LUCKY</text>
            <line x1="32" y1="56" x2="84" y2="56" stroke="#c8a866" stroke-width="1.2"/>
            <text x="58" y="73" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="bold" letter-spacing="2.2" fill="#b46252">DAY</text>
            <path d="M58 22 L59.6 26.5 L64 28 L59.6 29.5 L58 34 L56.4 29.5 L52 28 L56.4 26.5 Z" fill="#d9ab50"/>
            <path d="M58 82 L59.6 86.5 L64 88 L59.6 89.5 L58 94 L56.4 89.5 L52 88 L56.4 86.5 Z" fill="#d9ab50"/>
        `,
    },
    {
        id: 'date-memo-tag',
        key: 'tape',
        category: 'date',
        name: '索引牛皮签',
        w: 162,
        h: 72,
        viewBox: '0 0 166 74',
        markup: `
            <path d="M10 12 H128 L156 37 L128 62 H10 Z" fill="#e6cfa9" stroke="#ae8d5c" stroke-width="1.8" stroke-linejoin="round"/>
            <circle cx="132" cy="37" r="6" fill="#fffaf0" stroke="#ae8d5c" stroke-width="1.5"/>
            <line x1="22" y1="26" x2="112" y2="26" stroke="#b99869" stroke-width="1.1" stroke-dasharray="3 3"/>
            <line x1="22" y1="48" x2="112" y2="48" stroke="#b99869" stroke-width="1.1" stroke-dasharray="3 3"/>
            <text x="24" y="41" font-family="Georgia,serif" font-size="11" letter-spacing="1.6" fill="#634b32">NO. _____</text>
        `,
    },
    {
        id: 'date-mood',
        key: 'stamp',
        category: 'date',
        name: '今日心情条',
        w: 184,
        h: 64,
        viewBox: '0 0 188 66',
        markup: `
            <rect x="6" y="8" width="176" height="50" rx="12" fill="#fffaf2" stroke="#ccbda7" stroke-width="1.5"/>
            <text x="20" y="37" font-family="Georgia,serif" font-size="10.5" letter-spacing="1.4" fill="#776654">MOOD</text>
            <g transform="translate(76 33)">
                <circle r="12" fill="#fae2a2" stroke="#c89a45" stroke-width="1.4"/>
                <circle cx="-4" cy="-2" r="1.4" fill="#5e4624"/><circle cx="4" cy="-2" r="1.4" fill="#5e4624"/>
                <path d="M-4 3 Q0 7 4 3" fill="none" stroke="#5e4624" stroke-width="1.4" stroke-linecap="round"/>
            </g>
            <g transform="translate(116 33)">
                <circle r="12" fill="#e5eee0" stroke="#7d9574" stroke-width="1.4"/>
                <circle cx="-4" cy="-2" r="1.4" fill="#465740"/><circle cx="4" cy="-2" r="1.4" fill="#465740"/>
                <line x1="-4" y1="4" x2="4" y2="4" stroke="#465740" stroke-width="1.4" stroke-linecap="round"/>
            </g>
            <g transform="translate(156 33)">
                <circle r="12" fill="#e6edf3" stroke="#7993a8" stroke-width="1.4"/>
                <circle cx="-4" cy="-2" r="1.4" fill="#445869"/><circle cx="4" cy="-2" r="1.4" fill="#445869"/>
                <path d="M-4 6 Q0 2 4 6" fill="none" stroke="#445869" stroke-width="1.4" stroke-linecap="round"/>
            </g>
        `,
    },
    {
        id: 'date-highlight-arrow',
        key: 'leaf',
        category: 'date',
        name: '手绘标注箭头',
        w: 146,
        h: 64,
        viewBox: '0 0 150 66',
        markup: `
            <path d="M12 44 Q58 14 134 32" fill="none" stroke="#c46a5a" stroke-width="3.2" stroke-linecap="round"/>
            <path d="M118 20 L136 32 L117 42" fill="none" stroke="#c46a5a" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M24 22 L26 27 L31 28 L26 29 L24 34 L22 29 L17 28 L22 27 Z" fill="#e6b85c"/>
        `,
    },

    // ==================== 额外精品扩充（原五大分类加菜） ====================
    {
        id: 'flower-tulip',
        key: 'flower',
        category: 'botanical',
        name: '温柔郁金香',
        w: 98,
        h: 132,
        viewBox: '0 0 96 130',
        markup: `
            <path d="M48 64 Q45 94 49 122" fill="none" stroke="#66805c" stroke-width="3.2" stroke-linecap="round"/>
            <path d="M47 104 Q24 90 22 68 Q40 76 47 98 Z" fill="#829d76"/>
            <path d="M48 96 Q70 84 74 64 Q56 72 48 92 Z" fill="#738e68"/>
            <path d="M32 32 C32 16 48 12 48 12 C48 12 64 16 64 32 C64 52 58 64 48 64 C38 64 32 52 32 32 Z" fill="#e9a1a8" stroke="#be727a" stroke-width="1.3"/>
            <path d="M26 24 C22 44 31 64 48 64 C39 54 39 36 35 20 Z" fill="#f3bcc2" stroke="#be727a" stroke-width="1.2"/>
            <path d="M70 24 C74 44 65 64 48 64 C57 54 57 36 61 20 Z" fill="#f0b0b7" stroke="#be727a" stroke-width="1.2"/>
        `,
    },
    {
        id: 'tape-lace',
        key: 'tape',
        category: 'tape',
        name: '奶油蕾丝胶带',
        w: 212,
        h: 56,
        viewBox: '0 0 224 58',
        markup: `
            <path d="M10 14 Q20 6 30 14 T50 14 T70 14 T90 14 T110 14 T130 14 T150 14 T170 14 T190 14 T214 14 V44 Q204 52 194 44 T174 44 T154 44 T134 44 T114 44 T94 44 T74 44 T54 44 T34 44 T10 44 Z" fill="#fffaf0" fill-opacity="0.9" stroke="#d5c7b2" stroke-width="1.3"/>
            <g fill="none" stroke="#d8cab4" stroke-width="1.1">
                <circle cx="30" cy="29" r="5.5"/><circle cx="62" cy="29" r="5.5"/><circle cx="94" cy="29" r="5.5"/>
                <circle cx="126" cy="29" r="5.5"/><circle cx="158" cy="29" r="5.5"/><circle cx="190" cy="29" r="5.5"/>
            </g>
            <g fill="#e3d3bc">
                <circle cx="46" cy="29" r="2"/><circle cx="78" cy="29" r="2"/><circle cx="110" cy="29" r="2"/>
                <circle cx="142" cy="29" r="2"/><circle cx="174" cy="29" r="2"/>
            </g>
        `,
    },
    {
        id: 'tape-dots',
        key: 'tape',
        category: 'tape',
        name: '樱粉波点胶带',
        w: 204,
        h: 56,
        viewBox: '0 0 220 60',
        markup: `
            <path d="M8 9 L212 8 L207 19 L214 30 L208 41 L213 51 L10 53 L4 42 L11 31 L6 20 Z" fill="#f3cfd7" fill-opacity="0.84"/>
            <g fill="#fffaf7" opacity="0.88">
                <circle cx="28" cy="22" r="4.2"/><circle cx="56" cy="39" r="4.2"/><circle cx="84" cy="21" r="4.2"/>
                <circle cx="112" cy="39" r="4.2"/><circle cx="140" cy="22" r="4.2"/><circle cx="168" cy="39" r="4.2"/>
                <circle cx="194" cy="22" r="4.2"/><circle cx="42" cy="31" r="2.2"/><circle cx="98" cy="30" r="2.2"/>
                <circle cx="154" cy="30" r="2.2"/>
            </g>
        `,
    },
    {
        id: 'wax-star',
        key: 'stamp',
        category: 'seal',
        name: '墨蓝星芒火漆',
        w: 112,
        h: 112,
        viewBox: '0 0 110 110',
        markup: `
            <defs>
                <radialGradient id="ws_r" cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stop-color="#667da0"/>
                    <stop offset="55%" stop-color="#3f5273"/>
                    <stop offset="100%" stop-color="#24314a"/>
                </radialGradient>
            </defs>
            <path d="M54 8 C72 7 89 16 96 31 C103 45 100 64 93 78 C85 93 70 101 53 102 C35 103 18 93 12 78 C6 63 8 44 16 29 C24 15 38 9 54 8 Z" fill="url(#ws_r)"/>
            <circle cx="55" cy="55" r="34" fill="none" stroke="#99b0d4" stroke-width="2.2" opacity="0.55"/>
            <circle cx="55" cy="55" r="30" fill="#354664" stroke="#1e293d" stroke-width="1.2"/>
            <path d="M55 31 L59 49 L77 55 L59 61 L55 79 L51 61 L33 55 L51 49 Z" fill="#d9c088" stroke="#917740" stroke-width="1"/>
            <circle cx="38" cy="39" r="2" fill="#e8d4a2"/><circle cx="72" cy="71" r="2" fill="#e8d4a2"/>
        `,
    },
    {
        id: 'holo-gem',
        key: 'flower',
        category: 'holo',
        name: '极光水晶棱',
        w: 108,
        h: 126,
        viewBox: '0 0 104 124',
        markup: `
            <defs>
                <linearGradient id="hg_1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#fff0fb"/>
                    <stop offset="35%" stop-color="#c9dbff"/>
                    <stop offset="70%" stop-color="#aef4eb"/>
                    <stop offset="100%" stop-color="#fef2b8"/>
                </linearGradient>
                <linearGradient id="hg_2" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#a587cc"/>
                    <stop offset="50%" stop-color="#69afc2"/>
                    <stop offset="100%" stop-color="#d47ea8"/>
                </linearGradient>
            </defs>
            <polygon points="52,10 88,58 52,114 16,58" fill="url(#hg_1)" stroke="url(#hg_2)" stroke-width="1.9" stroke-linejoin="round"/>
            <polygon points="52,10 68,58 52,114 36,58" fill="#ffffff" opacity="0.34"/>
            <line x1="16" y1="58" x2="88" y2="58" stroke="url(#hg_2)" stroke-width="1.1" opacity="0.65"/>
            <line x1="52" y1="10" x2="52" y2="114" stroke="#ffffff" stroke-width="1.2" opacity="0.7"/>
            <path d="M84 18 L86 24 L92 26 L86 28 L84 34 L82 28 L76 26 L82 24 Z" fill="#ffffff" stroke="#9e87d6" stroke-width="0.9"/>
        `,
    },
    {
        id: 'holo-planet',
        key: 'flower',
        category: 'holo',
        name: '幻彩小土星',
        w: 138,
        h: 98,
        viewBox: '0 0 142 100',
        markup: `
            <defs>
                <linearGradient id="hp_p" x1="10%" y1="10%" x2="90%" y2="90%">
                    <stop offset="0%" stop-color="#ffe0f2"/>
                    <stop offset="45%" stop-color="#c9d2ff"/>
                    <stop offset="85%" stop-color="#aef4eb"/>
                    <stop offset="100%" stop-color="#fff2ba"/>
                </linearGradient>
                <linearGradient id="hp_s" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#b983b8"/>
                    <stop offset="50%" stop-color="#6fa5c8"/>
                    <stop offset="100%" stop-color="#d489a8"/>
                </linearGradient>
            </defs>
            <ellipse cx="71" cy="50" rx="58" ry="16" fill="none" stroke="url(#hp_s)" stroke-width="3.2" transform="rotate(-18 71 50)" opacity="0.72"/>
            <circle cx="71" cy="50" r="27" fill="url(#hp_p)" stroke="url(#hp_s)" stroke-width="1.8"/>
            <path d="M51 39 Q64 31 79 36" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.72"/>
            <path d="M18 68 C40 76 106 54 124 32" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.78"/>
            <path d="M116 14 L118 20 L124 22 L118 24 L116 30 L114 24 L108 22 L114 20 Z" fill="#ffffff" stroke="#a68ec7" stroke-width="0.9"/>
            <circle cx="24" cy="28" r="2.6" fill="#fff0b8" stroke="#b993c7" stroke-width="0.9"/>
        `,
    },

    // ==================== 9. 萌宠小动物 (10款) ====================
    {
        id: 'pet-hamster',
        key: 'flower',
        category: 'animal',
        name: '果酱吐司仓鼠',
        w: 118,
        h: 118,
        viewBox: '0 0 116 116',
        markup: `
            <g>
                <circle cx="30" cy="34" r="11" fill="#d9c6b0" stroke="#7d644f" stroke-width="1.8"/>
                <circle cx="30" cy="34" r="6" fill="#f0c7ca"/>
                <circle cx="86" cy="34" r="11" fill="#d9c6b0" stroke="#7d644f" stroke-width="1.8"/>
                <circle cx="86" cy="34" r="6" fill="#f0c7ca"/>
                <ellipse cx="58" cy="66" rx="40" ry="37" fill="#efe2d0" stroke="#7d644f" stroke-width="1.9"/>
                <path d="M23 55 C23 30 44 26 58 26 C72 26 93 30 93 55 C82 47 72 45 58 45 C44 45 34 47 23 55 Z" fill="#d8be9e"/>
                <ellipse cx="36" cy="60" rx="6.5" ry="4" fill="#f2b2ba" opacity="0.72"/>
                <ellipse cx="80" cy="60" rx="6.5" ry="4" fill="#f2b2ba" opacity="0.72"/>
                <circle cx="43" cy="54" r="3" fill="#46372c"/>
                <circle cx="73" cy="54" r="3" fill="#46372c"/>
                <circle cx="42" cy="53" r="1" fill="#ffffff"/>
                <circle cx="72" cy="53" r="1" fill="#ffffff"/>
                <ellipse cx="58" cy="57" rx="2.4" ry="1.8" fill="#d8868f"/>
                <path d="M54 61 Q58 64 62 61" fill="none" stroke="#6c5340" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="43" y="69" width="30" height="26" rx="6" fill="#f5dfb3" stroke="#a67c4e" stroke-width="1.7"/>
                <path d="M49 76 Q58 72 67 77 Q69 86 58 89 Q47 87 49 76 Z" fill="#c9565a"/>
                <ellipse cx="42" cy="82" rx="6" ry="4.5" fill="#f2d6d0" stroke="#7d644f" stroke-width="1.4"/>
                <ellipse cx="74" cy="82" rx="6" ry="4.5" fill="#f2d6d0" stroke="#7d644f" stroke-width="1.4"/>
            </g>
        `,
    },
    {
        id: 'pet-calico',
        key: 'flower',
        category: 'animal',
        name: '打盹三花猫',
        w: 132,
        h: 98,
        viewBox: '0 0 132 100',
        markup: `
            <path d="M98 70 C116 68 122 50 112 40" fill="none" stroke="#c9885b" stroke-width="7.5" stroke-linecap="round"/>
            <path d="M98 70 C116 68 122 50 112 40" fill="none" stroke="#5b483d" stroke-width="1.6" stroke-linecap="round" opacity="0.5"/>
            <ellipse cx="64" cy="68" rx="44" ry="24" fill="#fffaf0" stroke="#6a594c" stroke-width="1.8"/>
            <path d="M48 45 C68 42 86 48 92 60 C78 65 60 64 48 45 Z" fill="#e29e68"/>
            <path d="M72 46 C86 48 98 56 102 68 C89 72 80 65 72 46 Z" fill="#514640"/>
            <circle cx="44" cy="63" r="22" fill="#fffaf0" stroke="#6a594c" stroke-width="1.8"/>
            <polygon points="27,48 29,31 41,42" fill="#e29e68" stroke="#6a594c" stroke-width="1.6" stroke-linejoin="round"/>
            <polygon points="48,42 59,31 61,48" fill="#514640" stroke="#6a594c" stroke-width="1.6" stroke-linejoin="round"/>
            <path d="M33 63 Q37 66 41 63 M48 63 Q52 66 56 63" fill="none" stroke="#4f4036" stroke-width="1.6" stroke-linecap="round"/>
            <ellipse cx="44.5" cy="67" rx="2.1" ry="1.5" fill="#e39ba4"/>
            <ellipse cx="32" cy="68" rx="4" ry="2.2" fill="#f3bec4" opacity="0.68"/>
            <ellipse cx="57" cy="68" rx="4" ry="2.2" fill="#f3bec4" opacity="0.68"/>
            <text x="80" y="34" font-family="Georgia,serif" font-style="italic" font-size="11" fill="#8b7c6e">z</text>
            <text x="90" y="25" font-family="Georgia,serif" font-style="italic" font-size="14" fill="#8b7c6e">Z</text>
        `,
    },
    {
        id: 'pet-blackcat',
        key: 'flower',
        category: 'animal',
        name: '窗台小黑猫',
        w: 108,
        h: 126,
        viewBox: '0 0 108 126',
        markup: `
            <path d="M72 106 C92 104 98 84 89 71 C85 66 89 60 94 62" fill="none" stroke="#343236" stroke-width="7" stroke-linecap="round"/>
            <path d="M30 112 C28 84 36 62 54 62 C72 62 78 84 76 112 Z" fill="#343236"/>
            <circle cx="54" cy="46" r="22" fill="#343236"/>
            <polygon points="34,36 33,14 48,26" fill="#343236"/>
            <polygon points="74,36 75,14 60,26" fill="#343236"/>
            <polygon points="37,32 37,20 45,27" fill="#7a6268" opacity="0.55"/>
            <polygon points="71,32 71,20 63,27" fill="#7a6268" opacity="0.55"/>
            <ellipse cx="45" cy="45" rx="4.2" ry="4.6" fill="#f2d26d"/>
            <ellipse cx="63" cy="45" rx="4.2" ry="4.6" fill="#f2d26d"/>
            <ellipse cx="45" cy="45" rx="1.6" ry="3.4" fill="#221e24"/>
            <ellipse cx="63" cy="45" rx="1.6" ry="3.4" fill="#221e24"/>
            <circle cx="43.8" cy="43.5" r="1" fill="#ffffff"/>
            <circle cx="61.8" cy="43.5" r="1" fill="#ffffff"/>
            <path d="M51 52 Q54 55 57 52" fill="none" stroke="#d9b2b8" stroke-width="1.3" stroke-linecap="round"/>
            <path d="M36 66 Q54 74 72 66" fill="none" stroke="#c85c54" stroke-width="4" stroke-linecap="round"/>
            <circle cx="54" cy="72" r="4" fill="#efd076" stroke="#a68132" stroke-width="1"/>
        `,
    },
    {
        id: 'pet-bunny',
        key: 'flower',
        category: 'animal',
        name: '垂耳小兔子',
        w: 114,
        h: 118,
        viewBox: '0 0 114 118',
        markup: `
            <ellipse cx="26" cy="64" rx="12" ry="26" fill="#f5ede1" stroke="#857566" stroke-width="1.8" transform="rotate(14 26 64)"/>
            <ellipse cx="88" cy="64" rx="12" ry="26" fill="#f5ede1" stroke="#857566" stroke-width="1.8" transform="rotate(-14 88 64)"/>
            <ellipse cx="26" cy="66" rx="6" ry="17" fill="#f5ccd3" transform="rotate(14 26 66)"/>
            <ellipse cx="88" cy="66" rx="6" ry="17" fill="#f5ccd3" transform="rotate(-14 88 66)"/>
            <ellipse cx="57" cy="64" rx="34" ry="32" fill="#fffaf3" stroke="#857566" stroke-width="1.9"/>
            <circle cx="44" cy="60" r="2.9" fill="#4d4039"/>
            <circle cx="70" cy="60" r="2.9" fill="#4d4039"/>
            <circle cx="43" cy="59" r="1" fill="#ffffff"/>
            <circle cx="69" cy="59" r="1" fill="#ffffff"/>
            <ellipse cx="36" cy="67" rx="5.5" ry="3.2" fill="#f5b8c2" opacity="0.72"/>
            <ellipse cx="78" cy="67" rx="5.5" ry="3.2" fill="#f5b8c2" opacity="0.72"/>
            <path d="M54 64 L57 67 L60 64 M57 67 V71 M53 72 Q57 75 61 72" fill="none" stroke="#857566" stroke-width="1.5" stroke-linecap="round"/>
            <g transform="translate(57 31)">
                <path d="M0 0 C-10 -9 -18 -2 -14 6 C-9 10 -3 5 0 2 C3 5 9 10 14 6 C18 -2 10 -9 0 0 Z" fill="#e597a4" stroke="#b56b78" stroke-width="1.2"/>
                <circle cx="0" cy="1" r="3" fill="#f2b8c2" stroke="#b56b78" stroke-width="1"/>
            </g>
        `,
    },
    {
        id: 'pet-shiba',
        key: 'flower',
        category: 'animal',
        name: '微笑小柴犬',
        w: 118,
        h: 112,
        viewBox: '0 0 118 112',
        markup: `
            <polygon points="24,42 26,14 48,28" fill="#dba05e" stroke="#7c5633" stroke-width="1.8" stroke-linejoin="round"/>
            <polygon points="94,42 92,14 70,28" fill="#dba05e" stroke="#7c5633" stroke-width="1.8" stroke-linejoin="round"/>
            <polygon points="29,37 30,21 43,30" fill="#f5d9c6"/>
            <polygon points="89,37 88,21 75,30" fill="#f5d9c6"/>
            <ellipse cx="59" cy="62" rx="40" ry="34" fill="#e2a866" stroke="#7c5633" stroke-width="1.9"/>
            <path d="M23 68 C25 54 42 52 59 56 C76 52 93 54 95 68 C94 86 78 96 59 96 C40 96 24 86 23 68 Z" fill="#fff8eb"/>
            <ellipse cx="45" cy="48" rx="4.5" ry="2.8" fill="#fff6e6"/>
            <ellipse cx="73" cy="48" rx="4.5" ry="2.8" fill="#fff6e6"/>
            <path d="M39 58 Q44 53 49 58 M69 58 Q74 53 79 58" fill="none" stroke="#453224" stroke-width="2.1" stroke-linecap="round"/>
            <ellipse cx="59" cy="66" rx="4.2" ry="3" fill="#453224"/>
            <path d="M51 73 Q55 77 59 72 Q63 77 67 73" fill="none" stroke="#453224" stroke-width="1.7" stroke-linecap="round"/>
            <ellipse cx="36" cy="68" rx="5.5" ry="3.2" fill="#f1a69e" opacity="0.62"/>
            <ellipse cx="82" cy="68" rx="5.5" ry="3.2" fill="#f1a69e" opacity="0.62"/>
            <path d="M34 91 Q59 101 84 91 L80 101 Q59 108 38 101 Z" fill="#6f8c74" stroke="#4e6652" stroke-width="1.3"/>
        `,
    },
    {
        id: 'pet-bear',
        key: 'flower',
        category: 'animal',
        name: '焦糖小熊',
        w: 114,
        h: 122,
        viewBox: '0 0 114 122',
        markup: `
            <circle cx="31" cy="28" r="12" fill="#b4835b" stroke="#6c4c33" stroke-width="1.8"/>
            <circle cx="31" cy="28" r="6" fill="#dfb996"/>
            <circle cx="83" cy="28" r="12" fill="#b4835b" stroke="#6c4c33" stroke-width="1.8"/>
            <circle cx="83" cy="28" r="6" fill="#dfb996"/>
            <ellipse cx="57" cy="90" rx="28" ry="25" fill="#b4835b" stroke="#6c4c33" stroke-width="1.8"/>
            <circle cx="57" cy="52" r="29" fill="#b4835b" stroke="#6c4c33" stroke-width="1.9"/>
            <ellipse cx="57" cy="59" rx="12" ry="9" fill="#eed6ba"/>
            <ellipse cx="57" cy="55" rx="4" ry="2.8" fill="#4b3525"/>
            <path d="M53 61 Q57 65 61 61" fill="none" stroke="#4b3525" stroke-width="1.5" stroke-linecap="round"/>
            <circle cx="44" cy="48" r="2.8" fill="#3c2a1d"/>
            <circle cx="70" cy="48" r="2.8" fill="#3c2a1d"/>
            <ellipse cx="38" cy="55" rx="4.5" ry="2.6" fill="#e59792" opacity="0.58"/>
            <ellipse cx="76" cy="55" rx="4.5" ry="2.6" fill="#e59792" opacity="0.58"/>
            <path d="M57 104 C57 104 42 94 42 84 C42 78 47 75 51 77 C54 78 56 80 57 83 C58 80 60 78 63 77 C67 75 72 78 72 84 C72 94 57 104 57 104 Z" fill="#d97074" stroke="#9e454b" stroke-width="1.4"/>
            <ellipse cx="39" cy="87" rx="7" ry="5.5" fill="#b4835b" stroke="#6c4c33" stroke-width="1.6"/>
            <ellipse cx="75" cy="87" rx="7" ry="5.5" fill="#b4835b" stroke="#6c4c33" stroke-width="1.6"/>
        `,
    },
    {
        id: 'pet-duck',
        key: 'flower',
        category: 'animal',
        name: '奶黄小鸭子',
        w: 112,
        h: 118,
        viewBox: '0 0 112 118',
        markup: `
            <path d="M44 102 L38 112 M44 102 L46 112 M68 102 L66 112 M68 102 L74 112" stroke="#d9873e" stroke-width="2.6" stroke-linecap="round"/>
            <ellipse cx="56" cy="70" rx="34" ry="34" fill="#fae287" stroke="#b59442" stroke-width="1.8"/>
            <path d="M26 70 Q17 77 25 84 M86 70 Q95 77 87 84" fill="#fae287" stroke="#b59442" stroke-width="1.7" stroke-linecap="round"/>
            <circle cx="44" cy="59" r="3" fill="#473823"/>
            <circle cx="68" cy="59" r="3" fill="#473823"/>
            <ellipse cx="37" cy="66" rx="5" ry="2.8" fill="#f0a28f" opacity="0.65"/>
            <ellipse cx="75" cy="66" rx="5" ry="2.8" fill="#f0a28f" opacity="0.65"/>
            <ellipse cx="56" cy="66" rx="8.5" ry="4.5" fill="#eb9546" stroke="#b66826" stroke-width="1.4"/>
            <path d="M56 36 Q42 20 34 26 Q42 36 56 36 Z" fill="#82a173" stroke="#59734d" stroke-width="1.3"/>
            <path d="M56 36 Q68 17 78 24 Q70 36 56 36 Z" fill="#98b688" stroke="#59734d" stroke-width="1.3"/>
        `,
    },
    {
        id: 'pet-frog',
        key: 'leaf',
        category: 'animal',
        name: '荷叶小青蛙',
        w: 124,
        h: 108,
        viewBox: '0 0 124 108',
        markup: `
            <path d="M16 86 C16 70 46 64 62 74 L74 66 C94 64 112 73 110 86 C108 98 84 103 62 103 C38 103 16 97 16 86 Z" fill="#8eb07c" stroke="#5b784d" stroke-width="1.7"/>
            <ellipse cx="62" cy="66" rx="31" ry="24" fill="#a8c98a" stroke="#5f7d4c" stroke-width="1.8"/>
            <circle cx="44" cy="42" r="11" fill="#a8c98a" stroke="#5f7d4c" stroke-width="1.8"/>
            <circle cx="80" cy="42" r="11" fill="#a8c98a" stroke="#5f7d4c" stroke-width="1.8"/>
            <circle cx="44" cy="42" r="5" fill="#ffffff"/>
            <circle cx="80" cy="42" r="5" fill="#ffffff"/>
            <circle cx="45" cy="42" r="2.7" fill="#323b2c"/>
            <circle cx="81" cy="42" r="2.7" fill="#323b2c"/>
            <ellipse cx="62" cy="74" rx="19" ry="12" fill="#e8f0cf"/>
            <ellipse cx="41" cy="63" rx="5.5" ry="3" fill="#f0a8a8" opacity="0.68"/>
            <ellipse cx="83" cy="63" rx="5.5" ry="3" fill="#f0a8a8" opacity="0.68"/>
            <path d="M54 61 Q62 67 70 61" fill="none" stroke="#4d643d" stroke-width="1.8" stroke-linecap="round"/>
        `,
    },
    {
        id: 'pet-bird',
        key: 'leaf',
        category: 'animal',
        name: '糯米小肥啾',
        w: 124,
        h: 108,
        viewBox: '0 0 124 108',
        markup: `
            <path d="M12 88 Q62 80 112 86" fill="none" stroke="#8b6b50" stroke-width="4" stroke-linecap="round"/>
            <path d="M88 84 Q102 70 110 74 Q104 86 88 84 Z" fill="#88a37b"/>
            <path d="M22 86 Q10 74 18 68 Q28 74 22 86 Z" fill="#88a37b"/>
            <path d="M80 74 L106 88 L100 94 L76 80 Z" fill="#54514e"/>
            <ellipse cx="58" cy="59" rx="28" ry="27" fill="#fffdf8" stroke="#8a8278" stroke-width="1.7"/>
            <path d="M35 55 Q27 65 36 74 Q45 68 42 56 Z" fill="#d9d4cb" stroke="#8a8278" stroke-width="1.3"/>
            <path d="M72 55 Q82 64 76 74 Q66 68 68 56 Z" fill="#d9d4cb" stroke="#8a8278" stroke-width="1.3"/>
            <circle cx="48" cy="51" r="2.7" fill="#322e2b"/>
            <circle cx="65" cy="51" r="2.7" fill="#322e2b"/>
            <polygon points="56.5,52 53.5,56 59.5,56" fill="#59504a"/>
            <ellipse cx="42" cy="57" rx="4.2" ry="2.4" fill="#f3b6be" opacity="0.65"/>
            <ellipse cx="71" cy="57" rx="4.2" ry="2.4" fill="#f3b6be" opacity="0.65"/>
            <path d="M51 85 L49 91 M64 85 L66 91" stroke="#6e5a49" stroke-width="2" stroke-linecap="round"/>
        `,
    },
    {
        id: 'pet-paw',
        key: 'flower',
        category: 'animal',
        name: '粉嫩猫爪印',
        w: 118,
        h: 114,
        viewBox: '0 0 118 114',
        markup: `
            <g transform="translate(38 40) rotate(-18)" fill="#e8adb4" stroke="#c37d87" stroke-width="1.4">
                <ellipse cx="0" cy="7" rx="13" ry="10"/>
                <circle cx="-13" cy="-7" r="5"/>
                <circle cx="-4" cy="-13" r="5.2"/>
                <circle cx="6" cy="-13" r="5.2"/>
                <circle cx="14" cy="-6" r="5"/>
            </g>
            <g transform="translate(82 74) rotate(14) scale(0.84)" fill="#f0c2c8" stroke="#c88790" stroke-width="1.5">
                <ellipse cx="0" cy="7" rx="13" ry="10"/>
                <circle cx="-13" cy="-7" r="5"/>
                <circle cx="-4" cy="-13" r="5.2"/>
                <circle cx="6" cy="-13" r="5.2"/>
                <circle cx="14" cy="-6" r="5"/>
            </g>
            <path d="M84 26 L86 31 L91 33 L86 35 L84 40 L82 35 L77 33 L82 31 Z" fill="#f2cf78"/>
        `,
    },

    // ==================== 10. 咖啡与甜点扩容 (7款) ====================
    {
        id: 'cafe-americano',
        key: 'leaf',
        category: 'cafe',
        name: '冰美式咖啡',
        w: 96,
        h: 126,
        viewBox: '0 0 96 126',
        markup: `
            <defs>
                <linearGradient id="ca_g" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#3c261b"/>
                    <stop offset="55%" stop-color="#6b442d"/>
                    <stop offset="100%" stop-color="#9e6d47"/>
                </linearGradient>
            </defs>
            <line x1="60" y1="8" x2="52" y2="38" stroke="#453a34" stroke-width="3.6" stroke-linecap="round"/>
            <path d="M22 30 H74 L68 114 C67 118 61 120 48 120 C35 120 29 118 28 114 Z" fill="#eef4f7" fill-opacity="0.58" stroke="#859299" stroke-width="1.8" stroke-linejoin="round"/>
            <path d="M24 44 H72 L67 113 C66 116 60 118 48 118 C36 118 30 116 29 113 Z" fill="url(#ca_g)" opacity="0.9"/>
            <circle cx="60" cy="54" r="11" fill="#f6df7e" stroke="#d8b447" stroke-width="1.3"/>
            <circle cx="60" cy="54" r="7.5" fill="#fff7cc" stroke="#e4c35e" stroke-width="0.9"/>
            <rect x="31" y="49" width="14" height="14" rx="3" fill="#ffffff" fill-opacity="0.45" stroke="#ffffff" stroke-opacity="0.65" stroke-width="1" transform="rotate(-14 38 56)"/>
            <rect x="44" y="66" width="13" height="13" rx="3" fill="#ffffff" fill-opacity="0.34" stroke="#ffffff" stroke-opacity="0.5" stroke-width="1" transform="rotate(12 50 72)"/>
            <path d="M29 44 L33 108" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.42"/>
        `,
    },
    {
        id: 'cafe-cappuccino',
        key: 'leaf',
        category: 'cafe',
        name: '拉花热拿铁',
        w: 118,
        h: 118,
        viewBox: '0 0 118 118',
        markup: `
            <circle cx="58" cy="60" r="48" fill="#f7f1e3" stroke="#cbbca4" stroke-width="1.8"/>
            <circle cx="58" cy="60" r="36" fill="none" stroke="#ded3be" stroke-width="1.2"/>
            <path d="M88 52 H102 C107 52 107 68 102 68 H88" fill="#fffdf8" stroke="#baa98f" stroke-width="2.2"/>
            <circle cx="58" cy="60" r="33" fill="#fffdf8" stroke="#baa98f" stroke-width="1.9"/>
            <circle cx="58" cy="60" r="27" fill="#a8764e"/>
            <path d="M58 75 C58 75 41 64 41 53 C41 46 47 43 52 46 C55 47 57 50 58 53 C59 50 61 47 64 46 C69 43 75 46 75 53 C75 64 58 75 58 75 Z" fill="#fff8ec"/>
            <path d="M58 69 C58 69 48 62 48 55 C48 51 51 49 54 51 C56 52 57 54 58 55 C59 54 60 52 62 51 C65 49 68 51 68 55 C68 62 58 69 58 69 Z" fill="#b4835b" opacity="0.55"/>
        `,
    },
    {
        id: 'cafe-matcha',
        key: 'leaf',
        category: 'cafe',
        name: '抹茶生椰杯',
        w: 96,
        h: 126,
        viewBox: '0 0 96 126',
        markup: `
            <line x1="56" y1="8" x2="49" y2="36" stroke="#d5c09d" stroke-width="4.2" stroke-linecap="round"/>
            <path d="M22 34 H74 L67 115 C66 119 60 121 48 121 C36 121 30 119 29 115 Z" fill="#fffcf5" stroke="#8d9b84" stroke-width="1.8" stroke-linejoin="round"/>
            <path d="M25 68 Q48 76 71 67 L67 114 C66 118 60 120 48 120 C36 120 30 118 29 114 Z" fill="#f7f2e4"/>
            <path d="M23 44 H73 L71 70 Q58 77 48 71 Q37 78 25 70 Z" fill="#89a86e"/>
            <rect x="33" y="48" width="12" height="12" rx="2.5" fill="#e9f2dd" fill-opacity="0.72" transform="rotate(-10 39 54)"/>
            <rect x="52" y="51" width="11" height="11" rx="2.5" fill="#e9f2dd" fill-opacity="0.65" transform="rotate(14 57 56)"/>
            <path d="M48 92 Q42 86 46 82 Q52 84 48 92 M48 92 Q54 86 52 81 Q47 83 48 92" fill="#7c9c62"/>
        `,
    },
    {
        id: 'cafe-teapot',
        key: 'flower',
        category: 'cafe',
        name: '英式红茶壶',
        w: 132,
        h: 114,
        viewBox: '0 0 132 114',
        markup: `
            <path d="M58 22 Q54 14 59 8 M70 22 Q67 14 72 9" fill="none" stroke="#c2b4a1" stroke-width="1.6" stroke-linecap="round"/>
            <path d="M90 54 C110 52 116 68 104 82 C97 89 90 88 86 85" fill="none" stroke="#9e8772" stroke-width="4.5" stroke-linecap="round"/>
            <path d="M36 62 C22 58 14 48 14 42 C18 42 25 46 31 50 L36 74 Z" fill="#faf3e3" stroke="#9e8772" stroke-width="1.8" stroke-linejoin="round"/>
            <ellipse cx="64" cy="74" rx="32" ry="28" fill="#faf3e3" stroke="#9e8772" stroke-width="1.9"/>
            <path d="M42 50 C44 38 84 38 86 50 Z" fill="#f2e4cc" stroke="#9e8772" stroke-width="1.8"/>
            <circle cx="64" cy="36" r="5.5" fill="#d9979e" stroke="#9e6169" stroke-width="1.4"/>
            <g transform="translate(64 74)">
                <circle cx="0" cy="-6" r="4.5" fill="#e6a2a8"/><circle cx="6" cy="0" r="4.5" fill="#e6a2a8"/>
                <circle cx="0" cy="6" r="4.5" fill="#e6a2a8"/><circle cx="-6" cy="0" r="4.5" fill="#e6a2a8"/>
                <circle cx="0" cy="0" r="3" fill="#f0cf72"/>
            </g>
        `,
    },
    {
        id: 'cafe-croissant',
        key: 'leaf',
        category: 'cafe',
        name: '黄油牛角包',
        w: 132,
        h: 92,
        viewBox: '0 0 132 92',
        markup: `
            <path d="M16 66 C12 48 32 22 66 22 C100 22 120 48 116 66 C113 76 101 76 92 67 C82 58 50 58 40 67 C31 76 19 76 16 66 Z" fill="#e2a657" stroke="#9b6528" stroke-width="1.9" stroke-linejoin="round"/>
            <path d="M44 25 C38 40 40 54 46 62 M88 25 C94 40 92 54 86 62 M66 22 C63 38 64 52 66 60" fill="none" stroke="#9b6528" stroke-width="1.7" stroke-linecap="round"/>
            <path d="M27 42 C24 52 26 62 32 68 M105 42 C108 52 106 62 100 68" fill="none" stroke="#9b6528" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M52 32 Q66 28 80 32" fill="none" stroke="#fce2a8" stroke-width="3" stroke-linecap="round" opacity="0.72"/>
        `,
    },
    {
        id: 'cafe-pudding',
        key: 'flower',
        category: 'cafe',
        name: '焦糖布丁',
        w: 116,
        h: 108,
        viewBox: '0 0 116 108',
        markup: `
            <ellipse cx="58" cy="88" rx="46" ry="12" fill="#f4eee2" stroke="#bfb29c" stroke-width="1.6"/>
            <path d="M26 83 L35 42 C37 34 79 34 81 42 L90 83 C84 91 32 91 26 83 Z" fill="#fae08c" stroke="#c39c44" stroke-width="1.8" stroke-linejoin="round"/>
            <path d="M35 42 C37 33 79 33 81 42 L84 53 C77 58 72 50 66 56 C60 62 54 50 47 56 C41 61 36 54 32 53 Z" fill="#8f4c24" stroke="#633215" stroke-width="1.4" stroke-linejoin="round"/>
            <path d="M44 37 Q58 29 72 37 Q65 44 58 41 Q51 44 44 37 Z" fill="#fffdf8" stroke="#d8ccb8" stroke-width="1"/>
            <circle cx="58" cy="28" r="8" fill="#d94e58" stroke="#9c2f39" stroke-width="1.3"/>
            <circle cx="55.5" cy="25.5" r="2.2" fill="#f7a8ae" opacity="0.8"/>
            <path d="M59 20 Q65 11 72 13" fill="none" stroke="#6d8c5a" stroke-width="1.8" stroke-linecap="round"/>
        `,
    },
    {
        id: 'cafe-toast',
        key: 'leaf',
        category: 'cafe',
        name: '黄油果酱吐司',
        w: 112,
        h: 116,
        viewBox: '0 0 112 116',
        markup: `
            <path d="M22 46 C14 34 22 18 38 18 H74 C90 18 98 34 90 46 V94 C90 100 85 104 79 104 H33 C27 104 22 100 22 94 Z" fill="#c79156" stroke="#8b5e30" stroke-width="2" stroke-linejoin="round"/>
            <path d="M28 46 C22 36 28 24 40 24 H72 C84 24 90 36 84 46 V92 C84 96 81 98 77 98 H35 C31 98 28 96 28 92 Z" fill="#faeed4"/>
            <path d="M38 48 Q56 38 74 47 Q80 68 68 82 Q52 88 38 78 Q32 64 38 48 Z" fill="#d9656c" opacity="0.88"/>
            <rect x="46" y="52" width="21" height="21" rx="4" fill="#fae27f" stroke="#d1ab3f" stroke-width="1.3" transform="rotate(10 56 62)"/>
            <circle cx="48" cy="60" r="1.4" fill="#fff7d6"/>
        `,
    },

    // ==================== 11. 天气与自然扩容 (7款) ====================
    {
        id: 'wx-partly',
        key: 'flower',
        category: 'weather',
        name: '多云转晴',
        w: 126,
        h: 108,
        viewBox: '0 0 128 110',
        markup: `
            <g stroke="#e3a642" stroke-width="2.8" stroke-linecap="round">
                <line x1="78" y1="12" x2="78" y2="21"/><line x1="106" y1="40" x2="115" y2="40"/>
                <line x1="98" y1="20" x2="104" y2="14"/><line x1="58" y1="20" x2="52" y2="14"/>
                <line x1="98" y1="60" x2="104" y2="66"/>
            </g>
            <circle cx="78" cy="40" r="19" fill="#fae07c" stroke="#d89b38" stroke-width="1.8"/>
            <path d="M26 88 H88 C99 88 106 80 104 70 C102 62 94 58 86 60 C83 46 68 38 54 43 C44 46 38 54 37 61 C24 59 14 68 15 78 C16 84 20 88 26 88 Z" fill="#fffdf8" stroke="#99aab8" stroke-width="2" stroke-linejoin="round"/>
        `,
    },
    {
        id: 'wx-rainbow',
        key: 'flower',
        category: 'weather',
        name: '雨后小彩虹',
        w: 146,
        h: 100,
        viewBox: '0 0 148 102',
        markup: `
            <g fill="none" stroke-linecap="round">
                <path d="M24 76 A50 50 0 0 1 124 76" stroke="#f0a2a2" stroke-width="8"/>
                <path d="M32 76 A42 42 0 0 1 116 76" stroke="#f7d288" stroke-width="8"/>
                <path d="M40 76 A34 34 0 0 1 108 76" stroke="#a6cfa0" stroke-width="8"/>
                <path d="M48 76 A26 26 0 0 1 100 76" stroke="#9bc4e2" stroke-width="8"/>
            </g>
            <path d="M12 88 H46 C52 88 55 82 53 77 C52 73 48 71 44 72 C42 65 34 62 27 65 C22 67 20 71 19 74 C12 73 8 78 9 83 C9 86 10 88 12 88 Z" fill="#fffdf8" stroke="#a3b2be" stroke-width="1.6"/>
            <path d="M102 88 H136 C142 88 145 82 143 77 C142 73 138 71 134 72 C132 65 124 62 117 65 C112 67 110 71 109 74 C102 73 98 78 99 83 C99 86 100 88 102 88 Z" fill="#fffdf8" stroke="#a3b2be" stroke-width="1.6"/>
        `,
    },
    {
        id: 'wx-snow',
        key: 'leaf',
        category: 'weather',
        name: '初雪六角晶',
        w: 112,
        h: 112,
        viewBox: '0 0 112 112',
        markup: `
            <g transform="translate(56 56)" stroke="#7fa7c4" stroke-width="2.6" stroke-linecap="round" fill="none">
                <g>
                    <line x1="0" y1="-40" x2="0" y2="40"/>
                    <path d="M-8 -30 L0 -22 L8 -30 M-8 30 L0 22 L8 30"/>
                    <path d="M-6 -14 L0 -8 L6 -14 M-6 14 L0 8 L6 14"/>
                </g>
                <g transform="rotate(60)">
                    <line x1="0" y1="-40" x2="0" y2="40"/>
                    <path d="M-8 -30 L0 -22 L8 -30 M-8 30 L0 22 L8 30"/>
                </g>
                <g transform="rotate(120)">
                    <line x1="0" y1="-40" x2="0" y2="40"/>
                    <path d="M-8 -30 L0 -22 L8 -30 M-8 30 L0 22 L8 30"/>
                </g>
                <circle cx="0" cy="0" r="6" fill="#e8f4fa" stroke="#7fa7c4" stroke-width="2"/>
            </g>
            <circle cx="20" cy="24" r="3" fill="#bdd8ea"/>
            <circle cx="94" cy="86" r="2.6" fill="#bdd8ea"/>
            <circle cx="90" cy="22" r="2" fill="#d2e6f2"/>
        `,
    },
    {
        id: 'wx-umbrella',
        key: 'leaf',
        category: 'weather',
        name: '雨天小花伞',
        w: 116,
        h: 122,
        viewBox: '0 0 116 122',
        markup: `
            <path d="M58 18 V96 C58 106 46 106 46 98" fill="none" stroke="#7d6653" stroke-width="3" stroke-linecap="round"/>
            <path d="M16 62 C18 32 40 22 58 22 C76 22 98 32 100 62 Q89 55 79 62 Q68 55 58 62 Q48 55 37 62 Q26 55 16 62 Z" fill="#9eb8c7" stroke="#5b788a" stroke-width="1.8" stroke-linejoin="round"/>
            <path d="M58 22 C44 26 38 42 37 62 M58 22 C72 26 78 42 79 62" fill="none" stroke="#5b788a" stroke-width="1.4"/>
            <path d="M58 22 C49 32 48 48 58 62 C68 48 67 32 58 22 Z" fill="#c5d9e3" opacity="0.72"/>
            <g fill="#7ba6c7">
                <path d="M22 24 C22 24 19 30 22 32 C25 30 22 24 22 24 Z"/>
                <path d="M94 26 C94 26 91 32 94 34 C97 32 94 26 94 26 Z"/>
                <path d="M84 78 C84 78 81 84 84 86 C87 84 84 78 84 78 Z"/>
            </g>
        `,
    },
    {
        id: 'wx-wind',
        key: 'leaf',
        category: 'weather',
        name: '微风吹落叶',
        w: 146,
        h: 92,
        viewBox: '0 0 148 94',
        markup: `
            <g fill="none" stroke="#8ba6b5" stroke-width="2.8" stroke-linecap="round">
                <path d="M14 34 H88 C99 34 103 22 95 16 C88 12 82 19 86 24"/>
                <path d="M24 52 H112 C125 52 130 66 120 73 C112 78 105 70 110 64"/>
                <path d="M18 68 H74"/>
            </g>
            <path d="M114 26 Q128 16 134 28 Q122 36 114 26 Z" fill="#d99a5b" stroke="#9e6632" stroke-width="1.2"/>
            <path d="M78 72 Q90 66 94 76 Q84 82 78 72 Z" fill="#8fa87e" stroke="#5d734e" stroke-width="1.1"/>
        `,
    },
    {
        id: 'wx-thunder',
        key: 'leaf',
        category: 'weather',
        name: '雷阵雨小云',
        w: 118,
        h: 114,
        viewBox: '0 0 120 116',
        markup: `
            <path d="M28 66 H90 C102 66 109 57 107 47 C105 38 97 33 88 35 C85 20 69 12 54 17 C43 20 37 29 36 36 C23 34 12 43 13 54 C14 61 20 66 28 66 Z" fill="#b4bfc9" stroke="#647482" stroke-width="2" stroke-linejoin="round"/>
            <polygon points="62,56 46,82 58,82 51,106 76,75 63,75 72,56" fill="#f7cf59" stroke="#c49424" stroke-width="1.6" stroke-linejoin="round"/>
            <path d="M34 76 C34 76 30 83 34 86 C38 83 34 76 34 76 Z" fill="#7ba6c7"/>
            <path d="M84 78 C84 78 80 85 84 88 C88 85 84 78 84 78 Z" fill="#7ba6c7"/>
        `,
    },
    {
        id: 'wx-starry',
        key: 'flower',
        category: 'weather',
        name: '流星许愿夜',
        w: 146,
        h: 98,
        viewBox: '0 0 150 100',
        markup: `
            <defs>
                <linearGradient id="ws_tr" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#f7dc84" stop-opacity="0"/>
                    <stop offset="65%" stop-color="#f7dc84" stop-opacity="0.72"/>
                    <stop offset="100%" stop-color="#fff4c4"/>
                </linearGradient>
            </defs>
            <path d="M16 78 Q58 64 112 28" fill="none" stroke="url(#ws_tr)" stroke-width="7" stroke-linecap="round"/>
            <path d="M26 86 Q66 74 106 46" fill="none" stroke="url(#ws_tr)" stroke-width="3" stroke-linecap="round"/>
            <path d="M116 12 L120 24 L132 28 L120 32 L116 44 L112 32 L100 28 L112 24 Z" fill="#fae084" stroke="#c89a38" stroke-width="1.3" stroke-linejoin="round"/>
            <path d="M62 24 L64 29 L69 31 L64 33 L62 38 L60 33 L55 31 L60 29 Z" fill="#d9c6ec"/>
            <circle cx="88" cy="72" r="2.5" fill="#f7dc84"/>
            <circle cx="42" cy="48" r="2" fill="#a8c9e0"/>
        `,
    },

    // ==================== 12. 书桌与文具小物 (6款 -> memo 便签小物分类) ====================
    {
        id: 'desk-book',
        key: 'stamp',
        category: 'memo',
        name: '摊开小书本',
        w: 136,
        h: 96,
        viewBox: '0 0 138 98',
        markup: `
            <path d="M14 24 C34 18 56 22 69 30 C82 22 104 18 124 24 V80 C104 74 82 78 69 86 C56 78 34 74 14 80 Z" fill="#8b6f5c" stroke="#5c4738" stroke-width="1.8" stroke-linejoin="round"/>
            <path d="M19 20 C38 15 57 19 69 27 V81 C57 73 38 69 19 74 Z" fill="#fffaf0" stroke="#bba990" stroke-width="1.4" stroke-linejoin="round"/>
            <path d="M119 20 C100 15 81 19 69 27 V81 C81 73 100 69 119 74 Z" fill="#faf2e1" stroke="#bba990" stroke-width="1.4" stroke-linejoin="round"/>
            <g stroke="#cfc2ac" stroke-width="1.2" stroke-linecap="round">
                <line x1="28" y1="33" x2="58" y2="36"/><line x1="28" y1="43" x2="58" y2="46"/>
                <line x1="28" y1="53" x2="54" y2="56"/><line x1="80" y1="36" x2="110" y2="33"/>
                <line x1="80" y1="46" x2="110" y2="43"/><line x1="80" y1="56" x2="104" y2="53"/>
            </g>
            <path d="M96 19 V52 L101 47 L106 52 V19 Z" fill="#c46258"/>
        `,
    },
    {
        id: 'desk-camera',
        key: 'stamp',
        category: 'memo',
        name: '复古胶片机',
        w: 128,
        h: 98,
        viewBox: '0 0 130 100',
        markup: `
            <rect x="26" y="18" width="18" height="10" rx="3" fill="#d9d2c5" stroke="#6b6359" stroke-width="1.6"/>
            <path d="M48 16 H78 L84 26 H42 Z" fill="#e6dfd1" stroke="#6b6359" stroke-width="1.6" stroke-linejoin="round"/>
            <rect x="14" y="26" width="102" height="62" rx="10" fill="#ece6da" stroke="#6b6359" stroke-width="1.9"/>
            <rect x="15" y="42" width="100" height="36" fill="#7d6352"/>
            <circle cx="65" cy="59" r="22" fill="#e6dfd1" stroke="#574d44" stroke-width="1.8"/>
            <circle cx="65" cy="59" r="15" fill="#3a4047" stroke="#8b8378" stroke-width="1.6"/>
            <circle cx="65" cy="59" r="8" fill="#596b7d"/>
            <circle cx="61" cy="55" r="2.8" fill="#ffffff" opacity="0.72"/>
            <rect x="92" y="32" width="14" height="7" rx="2" fill="#f7e3a8" stroke="#6b6359" stroke-width="1.2"/>
            <circle cx="28" cy="34" r="3" fill="#c85c54"/>
        `,
    },
    {
        id: 'desk-vinyl',
        key: 'stamp',
        category: 'memo',
        name: '黑胶小唱片',
        w: 136,
        h: 102,
        viewBox: '0 0 138 104',
        markup: `
            <circle cx="84" cy="52" r="40" fill="#2e2d30" stroke="#1c1b1e" stroke-width="1.8"/>
            <circle cx="84" cy="52" r="31" fill="none" stroke="#47464a" stroke-width="1"/>
            <circle cx="84" cy="52" r="23" fill="none" stroke="#47464a" stroke-width="1"/>
            <circle cx="84" cy="52" r="14" fill="#d48c78" stroke="#9e5a49" stroke-width="1.2"/>
            <circle cx="84" cy="52" r="3.5" fill="#faf4e6"/>
            <rect x="10" y="12" width="68" height="80" rx="4" fill="#efe2ca" stroke="#9e876c" stroke-width="1.8"/>
            <rect x="18" y="22" width="52" height="38" rx="2" fill="#7a8f7c"/>
            <circle cx="44" cy="41" r="11" fill="#f6e0b8"/>
            <text x="44" y="76" text-anchor="middle" font-family="Georgia,serif" font-size="8.5" letter-spacing="1.4" fill="#6b5442">LO-FI</text>
        `,
    },
    {
        id: 'desk-lamp',
        key: 'leaf',
        category: 'memo',
        name: '暖光书桌灯',
        w: 112,
        h: 126,
        viewBox: '0 0 112 126',
        markup: `
            <polygon points="34,54 78,54 96,104 16,104" fill="#fce8a4" opacity="0.34"/>
            <ellipse cx="56" cy="112" rx="24" ry="7" fill="#c8a262" stroke="#8a6830" stroke-width="1.7"/>
            <rect x="52" y="54" width="8" height="56" rx="3" fill="#d9b472" stroke="#8a6830" stroke-width="1.5"/>
            <path d="M24 54 C26 26 42 18 56 18 C70 18 86 26 88 54 Z" fill="#608067" stroke="#3e5744" stroke-width="1.8" stroke-linejoin="round"/>
            <ellipse cx="56" cy="54" rx="32" ry="5" fill="#82a389" stroke="#3e5744" stroke-width="1.4"/>
            <line x1="68" y1="54" x2="68" y2="70" stroke="#8a6830" stroke-width="1.5"/>
            <circle cx="68" cy="72" r="2.8" fill="#d9b472" stroke="#8a6830" stroke-width="1"/>
        `,
    },
    {
        id: 'desk-headphones',
        key: 'flower',
        category: 'memo',
        name: '复古头戴耳机',
        w: 124,
        h: 112,
        viewBox: '0 0 124 112',
        markup: `
            <path d="M24 62 C24 24 100 24 100 62" fill="none" stroke="#8a6c56" stroke-width="8" stroke-linecap="round"/>
            <path d="M28 58 C28 28 96 28 96 58" fill="none" stroke="#e8dcc6" stroke-width="2.2" stroke-linecap="round"/>
            <rect x="14" y="54" width="18" height="36" rx="9" fill="#d4be9e" stroke="#6e5644" stroke-width="1.8"/>
            <rect x="27" y="58" width="9" height="28" rx="4.5" fill="#6e5644"/>
            <rect x="92" y="54" width="18" height="36" rx="9" fill="#d4be9e" stroke="#6e5644" stroke-width="1.8"/>
            <rect x="88" y="58" width="9" height="28" rx="4.5" fill="#6e5644"/>
            <path d="M60 12 V26 M60 12 L72 9 V23" fill="none" stroke="#c88276" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="57" cy="27" r="3" fill="#c88276"/><circle cx="69" cy="24" r="3" fill="#c88276"/>
        `,
    },
    {
        id: 'desk-letter',
        key: 'stamp',
        category: 'memo',
        name: '火漆小信封',
        w: 132,
        h: 94,
        viewBox: '0 0 134 96',
        markup: `
            <rect x="10" y="14" width="114" height="70" rx="6" fill="#faf2e1" stroke="#b9a487" stroke-width="1.8"/>
            <path d="M12 16 L67 54 L122 16" fill="#f3e6cc" stroke="#b9a487" stroke-width="1.6" stroke-linejoin="round"/>
            <path d="M12 82 L50 48 M122 82 L84 48" stroke="#cbb89c" stroke-width="1.3"/>
            <circle cx="67" cy="53" r="12" fill="#ba4e46" stroke="#85312b" stroke-width="1.4"/>
            <path d="M67 59 C67 59 60 54 60 49.5 C60 47 62 45.5 64 46.5 C65.5 47 66.5 48.2 67 49.4 C67.5 48.2 68.5 47 70 46.5 C72 45.5 74 47 74 49.5 C74 54 67 59 67 59 Z" fill="#f5c6be"/>
        `,
    },
];

STICKER_CATEGORIES.push(...[{"id":"r9-pets","label":"陪伴伙伴","icon":"♡"},{"id":"r9-reading","label":"共读文具","icon":"✎"},{"id":"r9-patisserie","label":"午后甜点","icon":"☕"},{"id":"r9-herbarium","label":"植物标本","icon":"✿"},{"id":"r9-cyber","label":"镭射梦境","icon":"✦"}]);
STICKER_CATALOG.push(...[{"id":"r9-pig-book","key":"flower","category":"r9-pets","name":"小猪读书","w":115,"h":115,"viewBox":"0 0 100 100","markup":"<path d=\"M22 34 Q8 5 36 19 L44 28 M58 28 Q82 5 82 35\" fill=\"#f8c5ce\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"50\" cy=\"52\" rx=\"37\" ry=\"31\" fill=\"#f8c5ce\" stroke=\"#69574e\" stroke-width=\"2\"/><circle cx=\"36\" cy=\"48\" r=\"3.8\" fill=\"#51413b\"/><circle cx=\"64\" cy=\"48\" r=\"3.8\" fill=\"#51413b\"/><ellipse cx=\"50\" cy=\"60\" rx=\"14\" ry=\"9\" fill=\"#e99aaa\" stroke=\"#b87988\"/><circle cx=\"45\" cy=\"60\" r=\"2\" fill=\"#a9566e\"/><circle cx=\"55\" cy=\"60\" r=\"2\" fill=\"#a9566e\"/><circle cx=\"25\" cy=\"58\" r=\"5\" fill=\"#eaa6af\"/><circle cx=\"75\" cy=\"58\" r=\"5\" fill=\"#eaa6af\"/><path d=\"M19 69 Q34 62 50 74 Q66 62 81 69 L81 91 Q65 85 50 96 Q34 85 19 91Z\" fill=\"#f7edda\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M50 74V96\" fill=\"none\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},{"id":"r9-pig-heart","key":"flower","category":"r9-pets","name":"小猪爱心","w":115,"h":115,"viewBox":"0 0 100 100","markup":"<path d=\"M22 34 Q8 5 36 19 L44 28 M58 28 Q82 5 82 35\" fill=\"#f8c5ce\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"50\" cy=\"52\" rx=\"37\" ry=\"31\" fill=\"#f8c5ce\" stroke=\"#69574e\" stroke-width=\"2\"/><circle cx=\"36\" cy=\"48\" r=\"3.8\" fill=\"#51413b\"/><circle cx=\"64\" cy=\"48\" r=\"3.8\" fill=\"#51413b\"/><ellipse cx=\"50\" cy=\"60\" rx=\"14\" ry=\"9\" fill=\"#e99aaa\" stroke=\"#b87988\"/><circle cx=\"45\" cy=\"60\" r=\"2\" fill=\"#a9566e\"/><circle cx=\"55\" cy=\"60\" r=\"2\" fill=\"#a9566e\"/><circle cx=\"25\" cy=\"58\" r=\"5\" fill=\"#eaa6af\"/><circle cx=\"75\" cy=\"58\" r=\"5\" fill=\"#eaa6af\"/><g transform=\"translate(50 87) scale(.45)\"><path d=\"M0 12 C-30 -9 -13 -30 0 -14 C13 -30 30 -9 0 12Z\" fill=\"#c86e83\" stroke=\"none\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g>"},{"id":"r9-pig-sleep","key":"flower","category":"r9-pets","name":"小猪打盹","w":115,"h":115,"viewBox":"0 0 100 100","markup":"<path d=\"M22 34 Q8 5 36 19 L44 28 M58 28 Q82 5 82 35\" fill=\"#f8c5ce\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"50\" cy=\"52\" rx=\"37\" ry=\"31\" fill=\"#f8c5ce\" stroke=\"#69574e\" stroke-width=\"2\"/><path d=\"M31 48 q6 6 12 0 M57 48 q6 6 12 0\" fill=\"none\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"76\" y=\"20\" fill=\"#8c879c\" font-size=\"15\">z</text><ellipse cx=\"50\" cy=\"60\" rx=\"14\" ry=\"9\" fill=\"#e99aaa\" stroke=\"#b87988\"/><circle cx=\"45\" cy=\"60\" r=\"2\" fill=\"#a9566e\"/><circle cx=\"55\" cy=\"60\" r=\"2\" fill=\"#a9566e\"/><circle cx=\"25\" cy=\"58\" r=\"5\" fill=\"#eaa6af\"/><circle cx=\"75\" cy=\"58\" r=\"5\" fill=\"#eaa6af\"/>"},{"id":"r9-pig-tea","key":"flower","category":"r9-pets","name":"小猪奶茶","w":115,"h":115,"viewBox":"0 0 100 100","markup":"<path d=\"M22 34 Q8 5 36 19 L44 28 M58 28 Q82 5 82 35\" fill=\"#f8c5ce\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"50\" cy=\"52\" rx=\"37\" ry=\"31\" fill=\"#f8c5ce\" stroke=\"#69574e\" stroke-width=\"2\"/><circle cx=\"36\" cy=\"48\" r=\"3.8\" fill=\"#51413b\"/><circle cx=\"64\" cy=\"48\" r=\"3.8\" fill=\"#51413b\"/><ellipse cx=\"50\" cy=\"60\" rx=\"14\" ry=\"9\" fill=\"#e99aaa\" stroke=\"#b87988\"/><circle cx=\"45\" cy=\"60\" r=\"2\" fill=\"#a9566e\"/><circle cx=\"55\" cy=\"60\" r=\"2\" fill=\"#a9566e\"/><circle cx=\"25\" cy=\"58\" r=\"5\" fill=\"#eaa6af\"/><circle cx=\"75\" cy=\"58\" r=\"5\" fill=\"#eaa6af\"/><path d=\"M39 70H66L62 95H43Z\" fill=\"#c5a083\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M53 70L59 59\" fill=\"none\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"49\" cy=\"87\" r=\"2.5\" fill=\"#69574e\"/><circle cx=\"56\" cy=\"90\" r=\"2.5\" fill=\"#69574e\"/>"},{"id":"r9-leopard","key":"flower","category":"r9-pets","name":"冰蓝眼雪豹","w":115,"h":115,"viewBox":"0 0 100 100","markup":"<circle cx=\"23\" cy=\"30\" r=\"13\" fill=\"#dce3e7\"/><circle cx=\"77\" cy=\"30\" r=\"13\" fill=\"#dce3e7\"/><circle cx=\"23\" cy=\"30\" r=\"7\" fill=\"#aab5c2\"/><circle cx=\"77\" cy=\"30\" r=\"7\" fill=\"#aab5c2\"/><ellipse cx=\"50\" cy=\"52\" rx=\"37\" ry=\"31\" fill=\"#dce3e7\" stroke=\"#69574e\" stroke-width=\"2\"/><circle cx=\"25\" cy=\"40\" r=\"3.5\" fill=\"none\" stroke=\"#83909b\" stroke-width=\"2\"/><circle cx=\"35\" cy=\"28\" r=\"3.5\" fill=\"none\" stroke=\"#83909b\" stroke-width=\"2\"/><circle cx=\"50\" cy=\"30\" r=\"3.5\" fill=\"none\" stroke=\"#83909b\" stroke-width=\"2\"/><circle cx=\"65\" cy=\"28\" r=\"3.5\" fill=\"none\" stroke=\"#83909b\" stroke-width=\"2\"/><circle cx=\"76\" cy=\"40\" r=\"3.5\" fill=\"none\" stroke=\"#83909b\" stroke-width=\"2\"/><circle cx=\"20\" cy=\"55\" r=\"3.5\" fill=\"none\" stroke=\"#83909b\" stroke-width=\"2\"/><circle cx=\"80\" cy=\"55\" r=\"3.5\" fill=\"none\" stroke=\"#83909b\" stroke-width=\"2\"/><circle cx=\"36\" cy=\"48\" r=\"3.8\" fill=\"#37404a\"/><circle cx=\"64\" cy=\"48\" r=\"3.8\" fill=\"#37404a\"/><circle cx=\"37\" cy=\"47\" r=\"1.6\" fill=\"#b9e8ff\"/><circle cx=\"65\" cy=\"47\" r=\"1.6\" fill=\"#b9e8ff\"/><path d=\"M46 57 Q50 62 54 57Z\" fill=\"#64504a\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M50 61 Q44 68 40 64 M50 61 Q56 68 60 64\" fill=\"none\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"25\" cy=\"58\" r=\"5\" fill=\"#eaa6af\"/><circle cx=\"75\" cy=\"58\" r=\"5\" fill=\"#eaa6af\"/>"},{"id":"r9-dog","key":"flower","category":"r9-pets","name":"金毛大狗","w":115,"h":115,"viewBox":"0 0 100 100","markup":"<path d=\"M28 24 Q5 17 10 66 Q18 78 30 49 M72 24 Q95 17 90 66 Q82 78 70 49\" fill=\"#b78c5d\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"50\" cy=\"52\" rx=\"37\" ry=\"31\" fill=\"#deb784\" stroke=\"#69574e\" stroke-width=\"2\"/><circle cx=\"36\" cy=\"48\" r=\"3.8\" fill=\"#51413b\"/><circle cx=\"64\" cy=\"48\" r=\"3.8\" fill=\"#51413b\"/><path d=\"M46 57 Q50 62 54 57Z\" fill=\"#64504a\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M50 61 Q44 68 40 64 M50 61 Q56 68 60 64\" fill=\"none\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"25\" cy=\"58\" r=\"5\" fill=\"#eaa6af\"/><circle cx=\"75\" cy=\"58\" r=\"5\" fill=\"#eaa6af\"/>"},{"id":"r9-pig-star","key":"flower","category":"r9-pets","name":"小猪灵感","w":115,"h":115,"viewBox":"0 0 100 100","markup":"<path d=\"M22 34 Q8 5 36 19 L44 28 M58 28 Q82 5 82 35\" fill=\"#f8c5ce\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"50\" cy=\"52\" rx=\"37\" ry=\"31\" fill=\"#f8c5ce\" stroke=\"#69574e\" stroke-width=\"2\"/><circle cx=\"36\" cy=\"48\" r=\"3.8\" fill=\"#51413b\"/><circle cx=\"64\" cy=\"48\" r=\"3.8\" fill=\"#51413b\"/><ellipse cx=\"50\" cy=\"60\" rx=\"14\" ry=\"9\" fill=\"#e99aaa\" stroke=\"#b87988\"/><circle cx=\"45\" cy=\"60\" r=\"2\" fill=\"#a9566e\"/><circle cx=\"55\" cy=\"60\" r=\"2\" fill=\"#a9566e\"/><circle cx=\"25\" cy=\"58\" r=\"5\" fill=\"#eaa6af\"/><circle cx=\"75\" cy=\"58\" r=\"5\" fill=\"#eaa6af\"/><path d=\"M80 5 L84 16 95 20 84 24 80 35 76 24 65 20 76 16Z\" fill=\"#e7ba64\" stroke=\"none\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},{"id":"r9-leopard-book","key":"flower","category":"r9-pets","name":"雪豹读书","w":115,"h":115,"viewBox":"0 0 100 100","markup":"<circle cx=\"23\" cy=\"30\" r=\"13\" fill=\"#dce3e7\"/><circle cx=\"77\" cy=\"30\" r=\"13\" fill=\"#dce3e7\"/><circle cx=\"23\" cy=\"30\" r=\"7\" fill=\"#aab5c2\"/><circle cx=\"77\" cy=\"30\" r=\"7\" fill=\"#aab5c2\"/><ellipse cx=\"50\" cy=\"52\" rx=\"37\" ry=\"31\" fill=\"#dce3e7\" stroke=\"#69574e\" stroke-width=\"2\"/><circle cx=\"25\" cy=\"40\" r=\"3.5\" fill=\"none\" stroke=\"#83909b\" stroke-width=\"2\"/><circle cx=\"35\" cy=\"28\" r=\"3.5\" fill=\"none\" stroke=\"#83909b\" stroke-width=\"2\"/><circle cx=\"50\" cy=\"30\" r=\"3.5\" fill=\"none\" stroke=\"#83909b\" stroke-width=\"2\"/><circle cx=\"65\" cy=\"28\" r=\"3.5\" fill=\"none\" stroke=\"#83909b\" stroke-width=\"2\"/><circle cx=\"76\" cy=\"40\" r=\"3.5\" fill=\"none\" stroke=\"#83909b\" stroke-width=\"2\"/><circle cx=\"20\" cy=\"55\" r=\"3.5\" fill=\"none\" stroke=\"#83909b\" stroke-width=\"2\"/><circle cx=\"80\" cy=\"55\" r=\"3.5\" fill=\"none\" stroke=\"#83909b\" stroke-width=\"2\"/><circle cx=\"36\" cy=\"48\" r=\"3.8\" fill=\"#37404a\"/><circle cx=\"64\" cy=\"48\" r=\"3.8\" fill=\"#37404a\"/><circle cx=\"37\" cy=\"47\" r=\"1.6\" fill=\"#b9e8ff\"/><circle cx=\"65\" cy=\"47\" r=\"1.6\" fill=\"#b9e8ff\"/><path d=\"M46 57 Q50 62 54 57Z\" fill=\"#64504a\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M50 61 Q44 68 40 64 M50 61 Q56 68 60 64\" fill=\"none\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"25\" cy=\"58\" r=\"5\" fill=\"#eaa6af\"/><circle cx=\"75\" cy=\"58\" r=\"5\" fill=\"#eaa6af\"/><path d=\"M19 69 Q34 62 50 74 Q66 62 81 69 L81 91 Q65 85 50 96 Q34 85 19 91Z\" fill=\"#f7edda\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M50 74V96\" fill=\"none\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},{"id":"r9-read","key":"stamp","category":"r9-reading","name":"共读纪念章","w":135,"h":95,"viewBox":"0 0 100 100","markup":"<rect x=\"5\" y=\"16\" width=\"90\" height=\"68\" rx=\"5\" fill=\"#f8efdc\"/><rect x=\"10\" y=\"21\" width=\"80\" height=\"58\" rx=\"3\" fill=\"none\" stroke=\"#8b6e51\" stroke-width=\"1.5\" stroke-dasharray=\"3 2\"/><text x=\"50\" y=\"48\" font-size=\"9\" font-family=\"Georgia,serif\" text-anchor=\"middle\" fill=\"#8b6e51\">READ TOGETHER</text><path d=\"M24 62H76\" fill=\"none\" stroke=\"#8b6e51\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"61\" r=\"3\" fill=\"#8b6e51\"/>"},{"id":"r9-quote","key":"stamp","category":"r9-reading","name":"喜欢这句话","w":135,"h":95,"viewBox":"0 0 100 100","markup":"<rect x=\"5\" y=\"16\" width=\"90\" height=\"68\" rx=\"5\" fill=\"#f8efdc\"/><rect x=\"10\" y=\"21\" width=\"80\" height=\"58\" rx=\"3\" fill=\"none\" stroke=\"#a56f78\" stroke-width=\"1.5\" stroke-dasharray=\"3 2\"/><text x=\"50\" y=\"48\" font-size=\"9\" font-family=\"Georgia,serif\" text-anchor=\"middle\" fill=\"#a56f78\">FAVOURITE</text><path d=\"M24 62H76\" fill=\"none\" stroke=\"#a56f78\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"61\" r=\"3\" fill=\"#a56f78\"/>"},{"id":"r9-thought","key":"stamp","category":"r9-reading","name":"灵感索引","w":135,"h":95,"viewBox":"0 0 100 100","markup":"<rect x=\"5\" y=\"16\" width=\"90\" height=\"68\" rx=\"5\" fill=\"#f8efdc\"/><rect x=\"10\" y=\"21\" width=\"80\" height=\"58\" rx=\"3\" fill=\"none\" stroke=\"#74887c\" stroke-width=\"1.5\" stroke-dasharray=\"3 2\"/><text x=\"50\" y=\"48\" font-size=\"9\" font-family=\"Georgia,serif\" text-anchor=\"middle\" fill=\"#74887c\">IDEA No.</text><path d=\"M24 62H76\" fill=\"none\" stroke=\"#74887c\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"61\" r=\"3\" fill=\"#74887c\"/>"},{"id":"r9-later","key":"stamp","category":"r9-reading","name":"待续书签","w":135,"h":95,"viewBox":"0 0 100 100","markup":"<rect x=\"5\" y=\"16\" width=\"90\" height=\"68\" rx=\"5\" fill=\"#f8efdc\"/><rect x=\"10\" y=\"21\" width=\"80\" height=\"58\" rx=\"3\" fill=\"none\" stroke=\"#71869f\" stroke-width=\"1.5\" stroke-dasharray=\"3 2\"/><text x=\"50\" y=\"48\" font-size=\"9\" font-family=\"Georgia,serif\" text-anchor=\"middle\" fill=\"#71869f\">TO BE CONT.</text><path d=\"M24 62H76\" fill=\"none\" stroke=\"#71869f\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"61\" r=\"3\" fill=\"#71869f\"/>"},{"id":"r9-pen","key":"leaf","category":"r9-reading","name":"墨水钢笔","w":115,"h":115,"viewBox":"0 0 100 100","markup":"<path d=\"M15 85L24 58 73 9 Q82 4 91 14 L42 66Z\" fill=\"#566b7b\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M15 85L24 58 42 66Z\" fill=\"#d7b46c\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M15 85L30 70 M63 20L77 34\" fill=\"none\" stroke=\"#eee3c9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},{"id":"r9-clip","key":"leaf","category":"r9-reading","name":"黄铜回形针","w":115,"h":115,"viewBox":"0 0 100 100","markup":"<path d=\"M35 73V25 Q35 9 53 9 Q71 9 71 25V75 Q71 91 49 91 Q25 91 25 72V34 Q25 20 48 20 Q60 20 60 34V70\" fill=\"none\" stroke=\"#ad8b50\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},{"id":"r9-letter","key":"stamp","category":"r9-reading","name":"未寄出的信","w":115,"h":115,"viewBox":"0 0 100 100","markup":"<rect x=\"7\" y=\"24\" width=\"86\" height=\"60\" rx=\"5\" fill=\"#f5e7cf\"/><path d=\"M8 26L50 59 92 26 M8 82L37 50 M92 82L63 50\" fill=\"none\" stroke=\"#ad9273\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"59\" r=\"10\" fill=\"#a65654\"/><g transform=\"translate(50 60) scale(.45)\"><path d=\"M0 12 C-30 -9 -13 -30 0 -14 C13 -30 30 -9 0 12Z\" fill=\"#f6c9b8\" stroke=\"none\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g>"},{"id":"r9-torn","key":"tape","category":"r9-reading","name":"手撕便笺","w":145,"h":100,"viewBox":"0 0 100 100","markup":"<path d=\"M7 13H93V81L85 86 78 81 70 86 61 81 53 86 44 81 35 86 26 81 17 86 7 81Z\" fill=\"#f8efda\" stroke=\"#d5c5a8\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M17 35H83\" fill=\"none\" stroke=\"#d6c6ad\" stroke-width=\"0.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M17 48H83\" fill=\"none\" stroke=\"#d6c6ad\" stroke-width=\"0.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M17 61H83\" fill=\"none\" stroke=\"#d6c6ad\" stroke-width=\"0.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M17 74H83\" fill=\"none\" stroke=\"#d6c6ad\" stroke-width=\"0.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"35\" y=\"7\" width=\"30\" height=\"12\" rx=\"3\" fill=\"#c2a87f\"/>"},{"id":"r9-milk","key":"flower","category":"r9-patisserie","name":"草莓牛奶","w":115,"h":115,"viewBox":"0 0 100 100","markup":"<path d=\"M27 28L40 12H68L76 28V89H27Z\" fill=\"#f4d6db\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"29\" y=\"40\" width=\"45\" height=\"30\" rx=\"3\" fill=\"#fff1e6\"/><g transform=\"translate(51 58) scale(.45)\"><path d=\"M0 12 C-30 -9 -13 -30 0 -14 C13 -30 30 -9 0 12Z\" fill=\"#ce7183\" stroke=\"none\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><path d=\"M27 28H76M40 12L45 28\" fill=\"none\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},{"id":"r9-coffee","key":"flower","category":"r9-patisserie","name":"燕麦拿铁","w":115,"h":115,"viewBox":"0 0 100 100","markup":"<path d=\"M68 37 Q97 28 91 55 Q87 67 72 65\" fill=\"#e7d5bd\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M13 33H77L70 80Q45 93 23 80Z\" fill=\"#f2e2c9\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"45\" cy=\"33\" rx=\"32\" ry=\"10\" fill=\"#94694f\"/><g transform=\"translate(45 37) scale(.45)\"><path d=\"M0 12 C-30 -9 -13 -30 0 -14 C13 -30 30 -9 0 12Z\" fill=\"#f6dfbd\" stroke=\"none\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g>"},{"id":"r9-cake","key":"flower","category":"r9-patisserie","name":"莓果奶油蛋糕","w":115,"h":115,"viewBox":"0 0 100 100","markup":"<path d=\"M12 42L66 18 90 42V80H12Z\" fill=\"#f8dfce\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 42H90V53H12Z\" fill=\"#f6bfc7\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 66H90\" fill=\"none\" stroke=\"#c28276\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"66\" cy=\"19\" r=\"9\" fill=\"#c85e72\"/><path d=\"M63 11L70 5\" fill=\"none\" stroke=\"#74886b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},{"id":"r9-toast","key":"flower","category":"r9-patisserie","name":"黄油吐司","w":115,"h":115,"viewBox":"0 0 100 100","markup":"<path d=\"M20 39Q5 19 28 10 Q50 1 74 10 Q96 20 81 39V88H20Z\" fill=\"#c28b55\" stroke=\"#69574e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M26 38Q14 20 34 16Q50 10 67 16Q86 22 75 38V82H26Z\" fill=\"#f4d29b\" stroke=\"none\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"40\" y=\"43\" width=\"22\" height=\"20\" rx=\"3\" fill=\"#f6e68c\"/>"},{"id":"r9-jam","key":"flower","category":"r9-patisserie","name":"玫瑰果酱","w":115,"h":115,"viewBox":"0 0 100 100","markup":"<rect x=\"19\" y=\"28\" width=\"62\" height=\"64\" rx=\"12\" fill=\"#b85f72\"/><rect x=\"15\" y=\"16\" width=\"70\" height=\"17\" rx=\"3\" fill=\"#e6c3a0\"/><rect x=\"25\" y=\"47\" width=\"50\" height=\"31\" rx=\"3\" fill=\"#f8ead6\"/><g transform=\"translate(50 67) scale(.45)\"><path d=\"M0 12 C-30 -9 -13 -30 0 -14 C13 -30 30 -9 0 12Z\" fill=\"#b85f72\" stroke=\"none\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g>"},{"id":"r9-macaron","key":"flower","category":"r9-patisserie","name":"三色马卡龙","w":115,"h":115,"viewBox":"0 0 100 100","markup":"<g transform=\"translate(0 4)\"><ellipse cx=\"50\" cy=\"15\" rx=\"34\" ry=\"13\" fill=\"#d5a9be\" stroke=\"#a47b75\"/><rect x=\"17\" y=\"15\" width=\"66\" height=\"7\" rx=\"3\" fill=\"#f6e9d9\"/><ellipse cx=\"50\" cy=\"23\" rx=\"33\" ry=\"9\" fill=\"#d5a9be\" stroke=\"#a47b75\"/></g><g transform=\"translate(0 32)\"><ellipse cx=\"50\" cy=\"15\" rx=\"34\" ry=\"13\" fill=\"#aab79b\" stroke=\"#a47b75\"/><rect x=\"17\" y=\"15\" width=\"66\" height=\"7\" rx=\"3\" fill=\"#f6e9d9\"/><ellipse cx=\"50\" cy=\"23\" rx=\"33\" ry=\"9\" fill=\"#aab79b\" stroke=\"#a47b75\"/></g><g transform=\"translate(0 60)\"><ellipse cx=\"50\" cy=\"15\" rx=\"34\" ry=\"13\" fill=\"#e9c39d\" stroke=\"#a47b75\"/><rect x=\"17\" y=\"15\" width=\"66\" height=\"7\" rx=\"3\" fill=\"#f6e9d9\"/><ellipse cx=\"50\" cy=\"23\" rx=\"33\" ry=\"9\" fill=\"#e9c39d\" stroke=\"#a47b75\"/></g>"},{"id":"r9-ginkgo","key":"leaf","category":"r9-herbarium","name":"秋日银杏","w":105,"h":135,"viewBox":"0 0 100 100","markup":"<path d=\"M47 94 Q44 56 58 10\" fill=\"none\" stroke=\"#677d64\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M55 53 Q13 49 10 21 Q27 2 48 22 Q67 0 88 16 Q99 42 55 53Z\" fill=\"#c9a759\" stroke=\"#a48445\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M55 53L16 24\" fill=\"none\" stroke=\"#f3d58c\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M55 53L32 17\" fill=\"none\" stroke=\"#f3d58c\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M55 53L48 25\" fill=\"none\" stroke=\"#f3d58c\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M55 53L66 16\" fill=\"none\" stroke=\"#f3d58c\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M55 53L84 21\" fill=\"none\" stroke=\"#f3d58c\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},{"id":"r9-fern","key":"leaf","category":"r9-herbarium","name":"森林蕨叶","w":105,"h":135,"viewBox":"0 0 100 100","markup":"<path d=\"M47 94 Q44 56 58 10\" fill=\"none\" stroke=\"#677d64\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M46 74 Q16 69 17 55 Q41 54 46 74Z\" fill=\"#698a74\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M46 71 Q74 66 76 50 Q51 52 46 71Z\" fill=\"#698a74\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M48 62 Q18 57 19 43 Q43 42 48 62Z\" fill=\"#698a74\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M48 59 Q76 54 78 38 Q53 40 48 59Z\" fill=\"#698a74\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M50 50 Q20 45 21 31 Q45 30 50 50Z\" fill=\"#698a74\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M50 47 Q78 42 80 26 Q55 28 50 47Z\" fill=\"#698a74\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M52 38 Q22 33 23 19 Q47 18 52 38Z\" fill=\"#698a74\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M52 35 Q80 30 82 14 Q57 16 52 35Z\" fill=\"#698a74\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M54 26 Q24 21 25 7 Q49 6 54 26Z\" fill=\"#698a74\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M54 23 Q82 18 84 2 Q59 4 54 23Z\" fill=\"#698a74\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},{"id":"r9-lavender","key":"leaf","category":"r9-herbarium","name":"雾紫薰衣草","w":105,"h":135,"viewBox":"0 0 100 100","markup":"<path d=\"M47 94 Q44 56 58 10\" fill=\"none\" stroke=\"#677d64\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"51\" cy=\"15\" rx=\"6\" ry=\"9\" fill=\"#9a8baa\" transform=\"rotate(-25 51 15)\"/><ellipse cx=\"61\" cy=\"21\" rx=\"6\" ry=\"9\" fill=\"#9a8baa\" transform=\"rotate(25 61 21)\"/><ellipse cx=\"51\" cy=\"27\" rx=\"6\" ry=\"9\" fill=\"#9a8baa\" transform=\"rotate(-25 51 27)\"/><ellipse cx=\"61\" cy=\"33\" rx=\"6\" ry=\"9\" fill=\"#9a8baa\" transform=\"rotate(25 61 33)\"/><ellipse cx=\"51\" cy=\"39\" rx=\"6\" ry=\"9\" fill=\"#9a8baa\" transform=\"rotate(-25 51 39)\"/><ellipse cx=\"61\" cy=\"45\" rx=\"6\" ry=\"9\" fill=\"#9a8baa\" transform=\"rotate(25 61 45)\"/><ellipse cx=\"51\" cy=\"51\" rx=\"6\" ry=\"9\" fill=\"#9a8baa\" transform=\"rotate(-25 51 51)\"/>"},{"id":"r9-rose","key":"leaf","category":"r9-herbarium","name":"干枯玫瑰","w":105,"h":135,"viewBox":"0 0 100 100","markup":"<path d=\"M47 94 Q44 56 58 10\" fill=\"none\" stroke=\"#677d64\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"55\" cy=\"20\" rx=\"8\" ry=\"15\" fill=\"#b77984\" stroke=\"#b89883\" stroke-width=\".8\" transform=\"rotate(0 55 32)\"/><ellipse cx=\"55\" cy=\"20\" rx=\"8\" ry=\"15\" fill=\"#b77984\" stroke=\"#b89883\" stroke-width=\".8\" transform=\"rotate(45 55 32)\"/><ellipse cx=\"55\" cy=\"20\" rx=\"8\" ry=\"15\" fill=\"#b77984\" stroke=\"#b89883\" stroke-width=\".8\" transform=\"rotate(90 55 32)\"/><ellipse cx=\"55\" cy=\"20\" rx=\"8\" ry=\"15\" fill=\"#b77984\" stroke=\"#b89883\" stroke-width=\".8\" transform=\"rotate(135 55 32)\"/><ellipse cx=\"55\" cy=\"20\" rx=\"8\" ry=\"15\" fill=\"#b77984\" stroke=\"#b89883\" stroke-width=\".8\" transform=\"rotate(180 55 32)\"/><ellipse cx=\"55\" cy=\"20\" rx=\"8\" ry=\"15\" fill=\"#b77984\" stroke=\"#b89883\" stroke-width=\".8\" transform=\"rotate(225 55 32)\"/><ellipse cx=\"55\" cy=\"20\" rx=\"8\" ry=\"15\" fill=\"#b77984\" stroke=\"#b89883\" stroke-width=\".8\" transform=\"rotate(270 55 32)\"/><ellipse cx=\"55\" cy=\"20\" rx=\"8\" ry=\"15\" fill=\"#b77984\" stroke=\"#b89883\" stroke-width=\".8\" transform=\"rotate(315 55 32)\"/><circle cx=\"55\" cy=\"32\" r=\"8\" fill=\"#ba9854\"/>"},{"id":"r9-daisy","key":"leaf","category":"r9-herbarium","name":"奶油雏菊","w":105,"h":135,"viewBox":"0 0 100 100","markup":"<path d=\"M47 94 Q44 56 58 10\" fill=\"none\" stroke=\"#677d64\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"55\" cy=\"20\" rx=\"8\" ry=\"15\" fill=\"#f3e9cb\" stroke=\"#b89883\" stroke-width=\".8\" transform=\"rotate(0 55 32)\"/><ellipse cx=\"55\" cy=\"20\" rx=\"8\" ry=\"15\" fill=\"#f3e9cb\" stroke=\"#b89883\" stroke-width=\".8\" transform=\"rotate(45 55 32)\"/><ellipse cx=\"55\" cy=\"20\" rx=\"8\" ry=\"15\" fill=\"#f3e9cb\" stroke=\"#b89883\" stroke-width=\".8\" transform=\"rotate(90 55 32)\"/><ellipse cx=\"55\" cy=\"20\" rx=\"8\" ry=\"15\" fill=\"#f3e9cb\" stroke=\"#b89883\" stroke-width=\".8\" transform=\"rotate(135 55 32)\"/><ellipse cx=\"55\" cy=\"20\" rx=\"8\" ry=\"15\" fill=\"#f3e9cb\" stroke=\"#b89883\" stroke-width=\".8\" transform=\"rotate(180 55 32)\"/><ellipse cx=\"55\" cy=\"20\" rx=\"8\" ry=\"15\" fill=\"#f3e9cb\" stroke=\"#b89883\" stroke-width=\".8\" transform=\"rotate(225 55 32)\"/><ellipse cx=\"55\" cy=\"20\" rx=\"8\" ry=\"15\" fill=\"#f3e9cb\" stroke=\"#b89883\" stroke-width=\".8\" transform=\"rotate(270 55 32)\"/><ellipse cx=\"55\" cy=\"20\" rx=\"8\" ry=\"15\" fill=\"#f3e9cb\" stroke=\"#b89883\" stroke-width=\".8\" transform=\"rotate(315 55 32)\"/><circle cx=\"55\" cy=\"32\" r=\"8\" fill=\"#ba9854\"/>"},{"id":"r9-eucalyptus","key":"leaf","category":"r9-herbarium","name":"尤加利枝","w":105,"h":135,"viewBox":"0 0 100 100","markup":"<path d=\"M47 94 Q44 56 58 10\" fill=\"none\" stroke=\"#677d64\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M46 74 Q16 69 17 55 Q41 54 46 74Z\" fill=\"#8ca99c\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M46 71 Q74 66 76 50 Q51 52 46 71Z\" fill=\"#8ca99c\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M48 62 Q18 57 19 43 Q43 42 48 62Z\" fill=\"#8ca99c\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M48 59 Q76 54 78 38 Q53 40 48 59Z\" fill=\"#8ca99c\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M50 50 Q20 45 21 31 Q45 30 50 50Z\" fill=\"#8ca99c\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M50 47 Q78 42 80 26 Q55 28 50 47Z\" fill=\"#8ca99c\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M52 38 Q22 33 23 19 Q47 18 52 38Z\" fill=\"#8ca99c\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M52 35 Q80 30 82 14 Q57 16 52 35Z\" fill=\"#8ca99c\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M54 26 Q24 21 25 7 Q49 6 54 26Z\" fill=\"#8ca99c\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M54 23 Q82 18 84 2 Q59 4 54 23Z\" fill=\"#8ca99c\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},{"id":"r9-ivy","key":"leaf","category":"r9-herbarium","name":"常春藤","w":105,"h":135,"viewBox":"0 0 100 100","markup":"<path d=\"M47 94 Q44 56 58 10\" fill=\"none\" stroke=\"#677d64\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M46 74 Q16 69 17 55 Q41 54 46 74Z\" fill=\"#648779\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M46 71 Q74 66 76 50 Q51 52 46 71Z\" fill=\"#648779\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M48 62 Q18 57 19 43 Q43 42 48 62Z\" fill=\"#648779\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M48 59 Q76 54 78 38 Q53 40 48 59Z\" fill=\"#648779\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M50 50 Q20 45 21 31 Q45 30 50 50Z\" fill=\"#648779\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M50 47 Q78 42 80 26 Q55 28 50 47Z\" fill=\"#648779\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M52 38 Q22 33 23 19 Q47 18 52 38Z\" fill=\"#648779\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M52 35 Q80 30 82 14 Q57 16 52 35Z\" fill=\"#648779\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M54 26 Q24 21 25 7 Q49 6 54 26Z\" fill=\"#648779\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M54 23 Q82 18 84 2 Q59 4 54 23Z\" fill=\"#648779\" stroke=\"#64806a\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},{"id":"r9-star","key":"flower","category":"r9-cyber","name":"液态银星","w":115,"h":115,"viewBox":"0 0 100 100","markup":"<defs><linearGradient id=\"r9metal\" x2=\"1\" y2=\"1\"><stop stop-color=\"#665e8c\"/><stop offset=\".23\" stop-color=\"#e0e8fa\"/><stop offset=\".4\" stop-color=\"#a3d8d5\"/><stop offset=\".58\" stop-color=\"#f4bcd6\"/><stop offset=\".77\" stop-color=\"#f6f0ff\"/><stop offset=\"1\" stop-color=\"#8079aa\"/></linearGradient></defs><path d=\"M50 3Q54 44 97 50Q54 56 50 97Q46 56 3 50Q46 44 50 3Z\" fill=\"url(#r9metal)\" fill-rule=\"evenodd\" stroke=\"#75768e\" stroke-width=\"1.6\"/><path d=\"M20 39Q40 26 55 37\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},{"id":"r9-heart","key":"flower","category":"r9-cyber","name":"幻彩心脏","w":115,"h":115,"viewBox":"0 0 100 100","markup":"<defs><linearGradient id=\"r9metal\" x2=\"1\" y2=\"1\"><stop stop-color=\"#665e8c\"/><stop offset=\".23\" stop-color=\"#e0e8fa\"/><stop offset=\".4\" stop-color=\"#a3d8d5\"/><stop offset=\".58\" stop-color=\"#f4bcd6\"/><stop offset=\".77\" stop-color=\"#f6f0ff\"/><stop offset=\"1\" stop-color=\"#8079aa\"/></linearGradient></defs><path d=\"M50 89C-18 40 15 -5 50 26C85 -5 118 40 50 89Z\" fill=\"url(#r9metal)\" fill-rule=\"evenodd\" stroke=\"#75768e\" stroke-width=\"1.6\"/><path d=\"M20 39Q40 26 55 37\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},{"id":"r9-moon","key":"flower","category":"r9-cyber","name":"银蓝月牙","w":115,"h":115,"viewBox":"0 0 100 100","markup":"<defs><linearGradient id=\"r9metal\" x2=\"1\" y2=\"1\"><stop stop-color=\"#665e8c\"/><stop offset=\".23\" stop-color=\"#e0e8fa\"/><stop offset=\".4\" stop-color=\"#a3d8d5\"/><stop offset=\".58\" stop-color=\"#f4bcd6\"/><stop offset=\".77\" stop-color=\"#f6f0ff\"/><stop offset=\"1\" stop-color=\"#8079aa\"/></linearGradient></defs><path d=\"M76 8A44 44 0 1 0 94 69A37 37 0 0 1 76 8Z\" fill=\"url(#r9metal)\" fill-rule=\"evenodd\" stroke=\"#75768e\" stroke-width=\"1.6\"/><path d=\"M20 39Q40 26 55 37\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},{"id":"r9-diamond","key":"flower","category":"r9-cyber","name":"棱镜钻石","w":115,"h":115,"viewBox":"0 0 100 100","markup":"<defs><linearGradient id=\"r9metal\" x2=\"1\" y2=\"1\"><stop stop-color=\"#665e8c\"/><stop offset=\".23\" stop-color=\"#e0e8fa\"/><stop offset=\".4\" stop-color=\"#a3d8d5\"/><stop offset=\".58\" stop-color=\"#f4bcd6\"/><stop offset=\".77\" stop-color=\"#f6f0ff\"/><stop offset=\"1\" stop-color=\"#8079aa\"/></linearGradient></defs><path d=\"M50 6L91 36 50 94 9 36Z\" fill=\"url(#r9metal)\" fill-rule=\"evenodd\" stroke=\"#75768e\" stroke-width=\"1.6\"/><path d=\"M20 39Q40 26 55 37\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},{"id":"r9-orbit","key":"flower","category":"r9-cyber","name":"星环","w":115,"h":115,"viewBox":"0 0 100 100","markup":"<defs><linearGradient id=\"r9metal\" x2=\"1\" y2=\"1\"><stop stop-color=\"#665e8c\"/><stop offset=\".23\" stop-color=\"#e0e8fa\"/><stop offset=\".4\" stop-color=\"#a3d8d5\"/><stop offset=\".58\" stop-color=\"#f4bcd6\"/><stop offset=\".77\" stop-color=\"#f6f0ff\"/><stop offset=\"1\" stop-color=\"#8079aa\"/></linearGradient></defs><path d=\"M50 7A43 43 0 1 0 50 93A43 43 0 1 0 50 7M50 24A26 26 0 1 1 50 76A26 26 0 1 1 50 24Z\" fill=\"url(#r9metal)\" fill-rule=\"evenodd\" stroke=\"#75768e\" stroke-width=\"1.6\"/><path d=\"M20 39Q40 26 55 37\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},{"id":"r9-bow","key":"flower","category":"r9-cyber","name":"镭射蝴蝶结","w":115,"h":115,"viewBox":"0 0 100 100","markup":"<defs><linearGradient id=\"r9metal\" x2=\"1\" y2=\"1\"><stop stop-color=\"#665e8c\"/><stop offset=\".23\" stop-color=\"#e0e8fa\"/><stop offset=\".4\" stop-color=\"#a3d8d5\"/><stop offset=\".58\" stop-color=\"#f4bcd6\"/><stop offset=\".77\" stop-color=\"#f6f0ff\"/><stop offset=\"1\" stop-color=\"#8079aa\"/></linearGradient></defs><path d=\"M50 43Q4 0 6 37Q2 73 50 56Q98 73 94 37Q96 0 50 43M47 57L26 94 50 78 68 95 54 57Z\" fill=\"url(#r9metal)\" fill-rule=\"evenodd\" stroke=\"#75768e\" stroke-width=\"1.6\"/><path d=\"M20 39Q40 26 55 37\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"}]);

// R10 sticker library
const r10Hidden = new Set(['r9-ginkgo','r9-fern','r9-rose','r9-daisy','r9-eucalyptus','r9-ivy','r9-cake','r9-toast','date-week','date-mood']);
for(const item of STICKER_CATALOG){
 if(r10Hidden.has(item.id))item.hidden=true;
 if(item.category==='r9-herbarium')item.category='botanical';
 if(item.category==='r9-patisserie')item.category='cafe';
 if(item.id==='r9-dog')item.name='金毛大狗';
 if(item.id==='r9-leopard')item.name='高冷雪豹';
 if(item.id.startsWith('r9-pig-'))item.name=item.name.replace('小猪','粉猪');
}
for(let i=STICKER_CATEGORIES.length-1;i>=0;i--){const c=STICKER_CATEGORIES[i];if(['r9-herbarium','r9-patisserie'].includes(c.id))STICKER_CATEGORIES.splice(i,1);else if(c.id==='r9-pets')c.label='陪伴伙伴';else if(c.id==='botanical')c.label='压花植物';}
STICKER_CATEGORIES.push({id:'mood',label:'每日心情',icon:'☺'},{id:'pinknoir',label:'黑粉甜酷',icon:'♥'});
const r10Dog=STICKER_CATALOG.find(x=>x.id==='r9-dog');
STICKER_CATALOG.push({...r10Dog,id:'r10-dog-cool',name:'大狗装酷',markup:r10Dog.markup+'<path d="M21 40H79L76 54Q65 65 54 50H46Q35 65 24 54Z" fill="#25242c" stroke="#52443e" stroke-width="2"/><path d="M29 44L39 44M60 44L70 44" stroke="#a8a6b5" stroke-width="2"/>'});
STICKER_CATALOG.push(...[{"id":"r10-day-mon","name":"周一 · MON","category":"date","markup":"<rect x=\"3\" y=\"3\" width=\"114\" height=\"44\" rx=\"14\" fill=\"#dce6d6\" stroke=\"#9c8a73\" stroke-width=\"2\"/><rect x=\"9\" y=\"9\" width=\"102\" height=\"32\" rx=\"10\" fill=\"none\" stroke=\"#9c8a73\" stroke-dasharray=\"3 3\"/><text x=\"60\" y=\"31\" text-anchor=\"middle\" font-family=\"Georgia,serif\" font-weight=\"bold\" font-size=\"19\" letter-spacing=\"2\" fill=\"#655044\">MON</text>","viewBox":"0 0 120 50","w":144,"h":60,"key":"stamp"},{"id":"r10-day-tue","name":"周二 · TUE","category":"date","markup":"<rect x=\"3\" y=\"3\" width=\"114\" height=\"44\" rx=\"14\" fill=\"#e9dfcb\" stroke=\"#9c8a73\" stroke-width=\"2\"/><rect x=\"9\" y=\"9\" width=\"102\" height=\"32\" rx=\"10\" fill=\"none\" stroke=\"#9c8a73\" stroke-dasharray=\"3 3\"/><text x=\"60\" y=\"31\" text-anchor=\"middle\" font-family=\"Georgia,serif\" font-weight=\"bold\" font-size=\"19\" letter-spacing=\"2\" fill=\"#655044\">TUE</text>","viewBox":"0 0 120 50","w":144,"h":60,"key":"stamp"},{"id":"r10-day-wed","name":"周三 · WED","category":"date","markup":"<rect x=\"3\" y=\"3\" width=\"114\" height=\"44\" rx=\"14\" fill=\"#d8e5ec\" stroke=\"#9c8a73\" stroke-width=\"2\"/><rect x=\"9\" y=\"9\" width=\"102\" height=\"32\" rx=\"10\" fill=\"none\" stroke=\"#9c8a73\" stroke-dasharray=\"3 3\"/><text x=\"60\" y=\"31\" text-anchor=\"middle\" font-family=\"Georgia,serif\" font-weight=\"bold\" font-size=\"19\" letter-spacing=\"2\" fill=\"#655044\">WED</text>","viewBox":"0 0 120 50","w":144,"h":60,"key":"stamp"},{"id":"r10-day-thu","name":"周四 · THU","category":"date","markup":"<rect x=\"3\" y=\"3\" width=\"114\" height=\"44\" rx=\"14\" fill=\"#e5d9ed\" stroke=\"#9c8a73\" stroke-width=\"2\"/><rect x=\"9\" y=\"9\" width=\"102\" height=\"32\" rx=\"10\" fill=\"none\" stroke=\"#9c8a73\" stroke-dasharray=\"3 3\"/><text x=\"60\" y=\"31\" text-anchor=\"middle\" font-family=\"Georgia,serif\" font-weight=\"bold\" font-size=\"19\" letter-spacing=\"2\" fill=\"#655044\">THU</text>","viewBox":"0 0 120 50","w":144,"h":60,"key":"stamp"},{"id":"r10-day-fri","name":"周五 · FRI","category":"date","markup":"<rect x=\"3\" y=\"3\" width=\"114\" height=\"44\" rx=\"14\" fill=\"#f1d8d6\" stroke=\"#9c8a73\" stroke-width=\"2\"/><rect x=\"9\" y=\"9\" width=\"102\" height=\"32\" rx=\"10\" fill=\"none\" stroke=\"#9c8a73\" stroke-dasharray=\"3 3\"/><text x=\"60\" y=\"31\" text-anchor=\"middle\" font-family=\"Georgia,serif\" font-weight=\"bold\" font-size=\"19\" letter-spacing=\"2\" fill=\"#655044\">FRI</text>","viewBox":"0 0 120 50","w":144,"h":60,"key":"stamp"},{"id":"r10-day-sat","name":"周六 · SAT","category":"date","markup":"<rect x=\"3\" y=\"3\" width=\"114\" height=\"44\" rx=\"14\" fill=\"#f2d0df\" stroke=\"#9c8a73\" stroke-width=\"2\"/><rect x=\"9\" y=\"9\" width=\"102\" height=\"32\" rx=\"10\" fill=\"none\" stroke=\"#9c8a73\" stroke-dasharray=\"3 3\"/><text x=\"60\" y=\"31\" text-anchor=\"middle\" font-family=\"Georgia,serif\" font-weight=\"bold\" font-size=\"19\" letter-spacing=\"2\" fill=\"#655044\">SAT</text>","viewBox":"0 0 120 50","w":144,"h":60,"key":"stamp"},{"id":"r10-day-sun","name":"周日 · SUN","category":"date","markup":"<rect x=\"3\" y=\"3\" width=\"114\" height=\"44\" rx=\"14\" fill=\"#f5d9cb\" stroke=\"#9c8a73\" stroke-width=\"2\"/><rect x=\"9\" y=\"9\" width=\"102\" height=\"32\" rx=\"10\" fill=\"none\" stroke=\"#9c8a73\" stroke-dasharray=\"3 3\"/><text x=\"60\" y=\"31\" text-anchor=\"middle\" font-family=\"Georgia,serif\" font-weight=\"bold\" font-size=\"19\" letter-spacing=\"2\" fill=\"#655044\">SUN</text>","viewBox":"0 0 120 50","w":144,"h":60,"key":"stamp"},{"id":"r10-mood-happy","name":"开心","category":"mood","markup":"<circle cx=\"50\" cy=\"51\" r=\"39\" fill=\"#f5d88e\" stroke=\"#9e8b80\" stroke-width=\"2\"/><circle cx=\"36\" cy=\"46\" r=\"3.5\" fill=\"#584b48\"/><circle cx=\"64\" cy=\"46\" r=\"3.5\" fill=\"#584b48\"/><circle cx=\"27\" cy=\"56\" r=\"5\" fill=\"#dc879e\" opacity=\".55\"/><circle cx=\"73\" cy=\"56\" r=\"5\" fill=\"#dc879e\" opacity=\".55\"/><path d=\"M34 54 Q50 75 66 54\" stroke=\"#584b48\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/>","viewBox":"0 0 100 100","w":112,"h":112,"key":"flower"},{"id":"r10-mood-calm","name":"平静","category":"mood","markup":"<circle cx=\"50\" cy=\"51\" r=\"39\" fill=\"#c8ddc6\" stroke=\"#9e8b80\" stroke-width=\"2\"/><circle cx=\"36\" cy=\"46\" r=\"3.5\" fill=\"#584b48\"/><circle cx=\"64\" cy=\"46\" r=\"3.5\" fill=\"#584b48\"/><circle cx=\"27\" cy=\"56\" r=\"5\" fill=\"#dc879e\" opacity=\".55\"/><circle cx=\"73\" cy=\"56\" r=\"5\" fill=\"#dc879e\" opacity=\".55\"/><path d=\"M39 61 H61\" stroke=\"#584b48\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/>","viewBox":"0 0 100 100","w":112,"h":112,"key":"flower"},{"id":"r10-mood-sad","name":"低落","category":"mood","markup":"<circle cx=\"50\" cy=\"51\" r=\"39\" fill=\"#c6dbea\" stroke=\"#9e8b80\" stroke-width=\"2\"/><circle cx=\"36\" cy=\"46\" r=\"3.5\" fill=\"#584b48\"/><circle cx=\"64\" cy=\"46\" r=\"3.5\" fill=\"#584b48\"/><circle cx=\"27\" cy=\"56\" r=\"5\" fill=\"#dc879e\" opacity=\".55\"/><circle cx=\"73\" cy=\"56\" r=\"5\" fill=\"#dc879e\" opacity=\".55\"/><path d=\"M36 67 Q50 52 64 67\" stroke=\"#584b48\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M74 49 Q65 64 74 68 Q83 64 74 49\" fill=\"#82b1cf\"/>","viewBox":"0 0 100 100","w":112,"h":112,"key":"flower"},{"id":"r10-mood-angry","name":"生气","category":"mood","markup":"<circle cx=\"50\" cy=\"51\" r=\"39\" fill=\"#efb9ae\" stroke=\"#9e8b80\" stroke-width=\"2\"/><circle cx=\"36\" cy=\"46\" r=\"3.5\" fill=\"#584b48\"/><circle cx=\"64\" cy=\"46\" r=\"3.5\" fill=\"#584b48\"/><circle cx=\"27\" cy=\"56\" r=\"5\" fill=\"#dc879e\" opacity=\".55\"/><circle cx=\"73\" cy=\"56\" r=\"5\" fill=\"#dc879e\" opacity=\".55\"/><path d=\"M39 65 Q50 57 61 65\" stroke=\"#584b48\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M29 36L42 43M71 36L58 43\" stroke=\"#69463f\" stroke-width=\"4\"/>","viewBox":"0 0 100 100","w":112,"h":112,"key":"flower"},{"id":"r10-mood-shy","name":"害羞","category":"mood","markup":"<circle cx=\"50\" cy=\"51\" r=\"39\" fill=\"#f2c4d2\" stroke=\"#9e8b80\" stroke-width=\"2\"/><circle cx=\"36\" cy=\"46\" r=\"3.5\" fill=\"#584b48\"/><circle cx=\"64\" cy=\"46\" r=\"3.5\" fill=\"#584b48\"/><circle cx=\"27\" cy=\"56\" r=\"5\" fill=\"#dc879e\" opacity=\".55\"/><circle cx=\"73\" cy=\"56\" r=\"5\" fill=\"#dc879e\" opacity=\".55\"/><path d=\"M42 60 Q50 67 58 60\" stroke=\"#584b48\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/>","viewBox":"0 0 100 100","w":112,"h":112,"key":"flower"},{"id":"r10-mood-sleepy","name":"困困","category":"mood","markup":"<circle cx=\"50\" cy=\"51\" r=\"39\" fill=\"#d9cce9\" stroke=\"#9e8b80\" stroke-width=\"2\"/><path d=\"M29 43q7 7 14 0M57 43q7 7 14 0\" stroke=\"#584b48\" fill=\"none\" stroke-width=\"3\"/><circle cx=\"27\" cy=\"56\" r=\"5\" fill=\"#dc879e\" opacity=\".55\"/><circle cx=\"73\" cy=\"56\" r=\"5\" fill=\"#dc879e\" opacity=\".55\"/><path d=\"M43 65 Q50 59 57 65\" stroke=\"#584b48\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><text x=\"69\" y=\"26\" font-size=\"20\" fill=\"#756186\">Z</text>","viewBox":"0 0 100 100","w":112,"h":112,"key":"flower"},{"id":"r10-mood-inspired","name":"灵感","category":"mood","markup":"<circle cx=\"50\" cy=\"51\" r=\"39\" fill=\"#f6e5b2\" stroke=\"#9e8b80\" stroke-width=\"2\"/><circle cx=\"36\" cy=\"46\" r=\"3.5\" fill=\"#584b48\"/><circle cx=\"64\" cy=\"46\" r=\"3.5\" fill=\"#584b48\"/><circle cx=\"27\" cy=\"56\" r=\"5\" fill=\"#dc879e\" opacity=\".55\"/><circle cx=\"73\" cy=\"56\" r=\"5\" fill=\"#dc879e\" opacity=\".55\"/><path d=\"M35 55 Q50 73 65 55\" stroke=\"#584b48\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M77 5L81 15 92 19 81 23 77 34 73 23 62 19 73 15Z\" fill=\"#d6a43f\"/>","viewBox":"0 0 100 100","w":112,"h":112,"key":"flower"},{"id":"r10-mood-anxious","name":"焦虑","category":"mood","markup":"<circle cx=\"50\" cy=\"51\" r=\"39\" fill=\"#d4d9e3\" stroke=\"#9e8b80\" stroke-width=\"2\"/><circle cx=\"36\" cy=\"46\" r=\"3.5\" fill=\"#584b48\"/><circle cx=\"64\" cy=\"46\" r=\"3.5\" fill=\"#584b48\"/><circle cx=\"27\" cy=\"56\" r=\"5\" fill=\"#dc879e\" opacity=\".55\"/><circle cx=\"73\" cy=\"56\" r=\"5\" fill=\"#dc879e\" opacity=\".55\"/><path d=\"M35 62L42 56 50 64 58 56 65 62\" stroke=\"#584b48\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/>","viewBox":"0 0 100 100","w":112,"h":112,"key":"flower"},{"id":"r10-pixel-heart","name":"像素爱心","category":"pinknoir","markup":"<g shape-rendering=\"crispEdges\"><rect x=\"2\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"3\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"3\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"3\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"5\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"3\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"7\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"3\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"9\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"4\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"3\" y=\"4\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"4\" y=\"4\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"5\" y=\"4\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"4\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"7\" y=\"4\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"8\" y=\"4\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"9\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"4\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"5\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"7\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"8\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"5\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"7\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"7\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/></g>","viewBox":"0 0 11 10","w":112,"h":112,"key":"flower"},{"id":"r10-pixel-bow","name":"黑粉蝴蝶结","category":"pinknoir","markup":"<g shape-rendering=\"crispEdges\"><rect x=\"1\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"9\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"4\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"3\" y=\"4\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"4\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"6\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"4\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"8\" y=\"4\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"9\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"3\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"4\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"8\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"9\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"5\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"7\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"7\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"7\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"3\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/></g>","viewBox":"0 0 11 10","w":112,"h":112,"key":"flower"},{"id":"r10-pixel-star","name":"甜酷星芒","category":"pinknoir","markup":"<g shape-rendering=\"crispEdges\"><rect x=\"5\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"6\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"3\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"4\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"5\" y=\"4\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"4\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"7\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"9\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"5\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"7\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"8\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"4\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"5\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"7\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"8\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"7\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"5\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"7\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"7\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/></g>","viewBox":"0 0 11 10","w":112,"h":112,"key":"flower"},{"id":"r10-pixel-cat","name":"黑猫小姐","category":"pinknoir","markup":"<g shape-rendering=\"crispEdges\"><rect x=\"1\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"9\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"3\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"3\" y=\"3\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"4\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"3\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"8\" y=\"3\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"9\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"9\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"9\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"9\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"7\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"7\" width=\"1\" height=\"1\" fill=\"#fff0f8\"/><rect x=\"6\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"7\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/></g>","viewBox":"0 0 11 10","w":112,"h":112,"key":"flower"},{"id":"r10-pixel-skull","name":"粉色骷髅","category":"pinknoir","markup":"<g shape-rendering=\"crispEdges\"><rect x=\"3\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"5\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"6\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"7\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"5\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"6\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"7\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"6\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"6\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"6\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"6\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"6\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"5\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"6\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"7\" y=\"6\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"6\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"7\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"7\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"5\" y=\"7\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"6\" y=\"7\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"7\" y=\"7\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"9\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"5\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"9\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"7\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/></g>","viewBox":"0 0 11 11","w":112,"h":112,"key":"flower"},{"id":"r10-pixel-broken","name":"破碎爱心","category":"pinknoir","markup":"<g shape-rendering=\"crispEdges\"><rect x=\"2\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"3\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"3\" y=\"3\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"4\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"3\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"7\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"3\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"9\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"4\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"3\" y=\"4\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"4\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"4\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"4\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"7\" y=\"4\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"8\" y=\"4\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"9\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"4\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"5\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"7\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"8\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"5\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"7\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/></g>","viewBox":"0 0 11 10","w":112,"h":112,"key":"flower"},{"id":"r10-pixel-bolt","name":"粉色闪电","category":"pinknoir","markup":"<g shape-rendering=\"crispEdges\"><rect x=\"5\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"6\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"5\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"5\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"7\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"7\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"8\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"5\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/></g>","viewBox":"0 0 11 11","w":112,"h":112,"key":"flower"},{"id":"r10-pixel-crown","name":"暗黑皇冠","category":"pinknoir","markup":"<g shape-rendering=\"crispEdges\"><rect x=\"1\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"9\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"9\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"6\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"5\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"6\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"7\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"4\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"5\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"7\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"8\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"6\" width=\"1\" height=\"1\" fill=\"#fff0f8\"/><rect x=\"4\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"6\" width=\"1\" height=\"1\" fill=\"#fff0f8\"/><rect x=\"6\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"6\" width=\"1\" height=\"1\" fill=\"#fff0f8\"/><rect x=\"8\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/></g>","viewBox":"0 0 11 9","w":112,"h":112,"key":"flower"},{"id":"r10-pixel-cross","name":"像素十字","category":"pinknoir","markup":"<g shape-rendering=\"crispEdges\"><rect x=\"4\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"6\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"3\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"4\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"9\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"5\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"7\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"9\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"7\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"8\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"6\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/></g>","viewBox":"0 0 11 11","w":112,"h":112,"key":"flower"},{"id":"r10-pixel-moon","name":"粉月亮","category":"pinknoir","markup":"<g shape-rendering=\"crispEdges\"><rect x=\"4\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"5\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"6\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"7\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"5\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"6\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"5\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"3\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"4\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"5\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"3\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"4\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"5\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"7\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"4\" y=\"7\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"5\" y=\"7\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"7\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"7\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"9\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"8\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"5\" y=\"8\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"8\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"7\" y=\"8\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"8\" y=\"8\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"9\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/></g>","viewBox":"0 0 11 11","w":112,"h":112,"key":"flower"},{"id":"r10-pixel-ghost","name":"甜心幽灵","category":"pinknoir","markup":"<g shape-rendering=\"crispEdges\"><rect x=\"3\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"5\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"6\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"7\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"5\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"6\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"7\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"5\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"6\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"7\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"5\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"6\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"7\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"6\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"4\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"5\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"7\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"8\" y=\"6\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"7\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"3\" y=\"7\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"4\" y=\"7\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"5\" y=\"7\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"7\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"7\" y=\"7\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"8\" y=\"7\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"9\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"8\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"3\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"8\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"5\" y=\"8\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"8\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"8\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"9\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/></g>","viewBox":"0 0 11 11","w":112,"h":112,"key":"flower"},{"id":"r10-pixel-cherry","name":"黑粉双樱桃","category":"pinknoir","markup":"<g shape-rendering=\"crispEdges\"><rect x=\"5\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"2\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"8\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"4\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"5\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"7\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"9\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"3\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"4\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"5\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"7\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"8\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"9\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/></g>","viewBox":"0 0 11 9","w":112,"h":112,"key":"flower"},{"id":"r10-pixel-lock","name":"爱心锁","category":"pinknoir","markup":"<g shape-rendering=\"crispEdges\"><rect x=\"3\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"9\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"5\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"6\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"7\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"6\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"6\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"5\" y=\"6\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"6\" y=\"6\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"7\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"6\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"7\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"7\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"7\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"7\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"8\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"8\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"8\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"5\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"8\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"7\" y=\"8\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"8\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"9\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/></g>","viewBox":"0 0 11 11","w":112,"h":112,"key":"flower"},{"id":"r10-pixel-wing","name":"小恶魔翅膀","category":"pinknoir","markup":"<g shape-rendering=\"crispEdges\"><rect x=\"1\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"9\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"9\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"3\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"4\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"8\" y=\"5\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"9\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"4\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"6\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"6\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"8\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/></g>","viewBox":"0 0 11 9","w":112,"h":112,"key":"flower"},{"id":"r10-pixel-game","name":"粉黑掌机","category":"pinknoir","markup":"<g shape-rendering=\"crispEdges\"><rect x=\"1\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"9\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"5\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"6\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"7\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"4\" width=\"1\" height=\"1\" fill=\"#a68cae\"/><rect x=\"5\" y=\"4\" width=\"1\" height=\"1\" fill=\"#a68cae\"/><rect x=\"6\" y=\"4\" width=\"1\" height=\"1\" fill=\"#a68cae\"/><rect x=\"7\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"6\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"6\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"6\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"5\" y=\"6\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"6\" y=\"6\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"7\" y=\"6\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"6\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"7\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"7\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"5\" y=\"7\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"6\" y=\"7\" width=\"1\" height=\"1\" fill=\"#fff0f8\"/><rect x=\"7\" y=\"7\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"7\" width=\"1\" height=\"1\" fill=\"#f05b9f\"/><rect x=\"9\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"8\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"8\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"8\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"5\" y=\"8\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"6\" y=\"8\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"7\" y=\"8\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"8\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"9\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/></g>","viewBox":"0 0 11 11","w":112,"h":112,"key":"flower"},{"id":"r10-pixel-floppy","name":"像素软盘","category":"pinknoir","markup":"<g shape-rendering=\"crispEdges\"><rect x=\"1\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"9\" y=\"1\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"2\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"2\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"3\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"3\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"4\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"4\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"4\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"5\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"6\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"7\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"8\" y=\"5\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"5\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"6\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"6\" width=\"1\" height=\"1\" fill=\"#fff0f8\"/><rect x=\"4\" y=\"6\" width=\"1\" height=\"1\" fill=\"#fff0f8\"/><rect x=\"5\" y=\"6\" width=\"1\" height=\"1\" fill=\"#fff0f8\"/><rect x=\"6\" y=\"6\" width=\"1\" height=\"1\" fill=\"#fff0f8\"/><rect x=\"7\" y=\"6\" width=\"1\" height=\"1\" fill=\"#fff0f8\"/><rect x=\"8\" y=\"6\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"6\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"7\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"7\" width=\"1\" height=\"1\" fill=\"#fff0f8\"/><rect x=\"4\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"7\" width=\"1\" height=\"1\" fill=\"#fff0f8\"/><rect x=\"8\" y=\"7\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"7\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"8\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"3\" y=\"8\" width=\"1\" height=\"1\" fill=\"#fff0f8\"/><rect x=\"4\" y=\"8\" width=\"1\" height=\"1\" fill=\"#fff0f8\"/><rect x=\"5\" y=\"8\" width=\"1\" height=\"1\" fill=\"#fff0f8\"/><rect x=\"6\" y=\"8\" width=\"1\" height=\"1\" fill=\"#fff0f8\"/><rect x=\"7\" y=\"8\" width=\"1\" height=\"1\" fill=\"#fff0f8\"/><rect x=\"8\" y=\"8\" width=\"1\" height=\"1\" fill=\"#ffacd2\"/><rect x=\"9\" y=\"8\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"1\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"2\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"3\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"4\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"5\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"6\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"7\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"8\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/><rect x=\"9\" y=\"9\" width=\"1\" height=\"1\" fill=\"#211a29\"/></g>","viewBox":"0 0 11 11","w":112,"h":112,"key":"flower"},{"id":"r10-pixel-label-0","name":"恋爱标签","category":"pinknoir","markup":"<g shape-rendering=\"crispEdges\"><path d=\"M8 0H112V8H120V42H112V50H8V42H0V8H8Z\" fill=\"#211a29\"/><path d=\"M8 8H112V42H8Z\" fill=\"#ffacd2\"/><path d=\"M12 12H108V38H12Z\" fill=\"#211a29\"/></g><text x=\"60\" y=\"31\" font-family=\"monospace\" font-weight=\"bold\" font-size=\"19\" text-anchor=\"middle\" fill=\"#ffacd2\">LOVE</text>","viewBox":"0 0 120 50","w":160,"h":67,"key":"stamp"},{"id":"r10-pixel-label-1","name":"坏心情","category":"pinknoir","markup":"<g shape-rendering=\"crispEdges\"><path d=\"M8 0H112V8H120V42H112V50H8V42H0V8H8Z\" fill=\"#211a29\"/><path d=\"M8 8H112V42H8Z\" fill=\"#f05b9f\"/><path d=\"M12 12H108V38H12Z\" fill=\"#211a29\"/></g><text x=\"60\" y=\"31\" font-family=\"monospace\" font-weight=\"bold\" font-size=\"15\" text-anchor=\"middle\" fill=\"#ffacd2\">BAD MOOD</text>","viewBox":"0 0 120 50","w":160,"h":67,"key":"stamp"},{"id":"r10-pixel-label-2","name":"亲亲标签","category":"pinknoir","markup":"<g shape-rendering=\"crispEdges\"><path d=\"M8 0H112V8H120V42H112V50H8V42H0V8H8Z\" fill=\"#211a29\"/><path d=\"M8 8H112V42H8Z\" fill=\"#ffacd2\"/><path d=\"M12 12H108V38H12Z\" fill=\"#211a29\"/></g><text x=\"60\" y=\"31\" font-family=\"monospace\" font-weight=\"bold\" font-size=\"19\" text-anchor=\"middle\" fill=\"#ffacd2\">XOXO</text>","viewBox":"0 0 120 50","w":160,"h":67,"key":"stamp"},{"id":"r10-pixel-label-3","name":"暗黑标签","category":"pinknoir","markup":"<g shape-rendering=\"crispEdges\"><path d=\"M8 0H112V8H120V42H112V50H8V42H0V8H8Z\" fill=\"#211a29\"/><path d=\"M8 8H112V42H8Z\" fill=\"#f05b9f\"/><path d=\"M12 12H108V38H12Z\" fill=\"#211a29\"/></g><text x=\"60\" y=\"31\" font-family=\"monospace\" font-weight=\"bold\" font-size=\"19\" text-anchor=\"middle\" fill=\"#ffacd2\">NOIR</text>","viewBox":"0 0 120 50","w":160,"h":67,"key":"stamp"},{"id":"r10-pixel-label-4","name":"甜心标签","category":"pinknoir","markup":"<g shape-rendering=\"crispEdges\"><path d=\"M8 0H112V8H120V42H112V50H8V42H0V8H8Z\" fill=\"#211a29\"/><path d=\"M8 8H112V42H8Z\" fill=\"#ffacd2\"/><path d=\"M12 12H108V38H12Z\" fill=\"#211a29\"/></g><text x=\"60\" y=\"31\" font-family=\"monospace\" font-weight=\"bold\" font-size=\"19\" text-anchor=\"middle\" fill=\"#ffacd2\">SWEET</text>","viewBox":"0 0 120 50","w":160,"h":67,"key":"stamp"},{"id":"r10-pixel-label-5","name":"游戏结束","category":"pinknoir","markup":"<g shape-rendering=\"crispEdges\"><path d=\"M8 0H112V8H120V42H112V50H8V42H0V8H8Z\" fill=\"#211a29\"/><path d=\"M8 8H112V42H8Z\" fill=\"#f05b9f\"/><path d=\"M12 12H108V38H12Z\" fill=\"#211a29\"/></g><text x=\"60\" y=\"31\" font-family=\"monospace\" font-weight=\"bold\" font-size=\"15\" text-anchor=\"middle\" fill=\"#ffacd2\">GAME OVER</text>","viewBox":"0 0 120 50","w":160,"h":67,"key":"stamp"},{"id":"r10-pixel-label-6","name":"升级啦","category":"pinknoir","markup":"<g shape-rendering=\"crispEdges\"><path d=\"M8 0H112V8H120V42H112V50H8V42H0V8H8Z\" fill=\"#211a29\"/><path d=\"M8 8H112V42H8Z\" fill=\"#ffacd2\"/><path d=\"M12 12H108V38H12Z\" fill=\"#211a29\"/></g><text x=\"60\" y=\"31\" font-family=\"monospace\" font-weight=\"bold\" font-size=\"15\" text-anchor=\"middle\" fill=\"#ffacd2\">LEVEL UP</text>","viewBox":"0 0 120 50","w":160,"h":67,"key":"stamp"},{"id":"r10-pixel-label-7","name":"失联警告","category":"pinknoir","markup":"<g shape-rendering=\"crispEdges\"><path d=\"M8 0H112V8H120V42H112V50H8V42H0V8H8Z\" fill=\"#211a29\"/><path d=\"M8 8H112V42H8Z\" fill=\"#f05b9f\"/><path d=\"M12 12H108V38H12Z\" fill=\"#211a29\"/></g><text x=\"60\" y=\"31\" font-family=\"monospace\" font-weight=\"bold\" font-size=\"19\" text-anchor=\"middle\" fill=\"#ffacd2\">404</text>","viewBox":"0 0 120 50","w":160,"h":67,"key":"stamp"},{"id":"r10-poop","name":"便便小团子","category":"r9-pets","markup":"<path d=\"M16 82Q7 69 25 61Q14 48 38 42Q27 29 49 23Q61 17 56 7Q81 17 72 37Q92 42 82 59Q104 69 88 85Q51 99 16 82Z\" fill=\"#b98265\" stroke=\"#69574e\" stroke-width=\"2.5\"/><circle cx=\"38\" cy=\"66\" r=\"3\" fill=\"#4e3b35\"/><circle cx=\"66\" cy=\"66\" r=\"3\" fill=\"#4e3b35\"/><path d=\"M46 73Q52 81 58 73\" stroke=\"#4e3b35\" stroke-width=\"2\" fill=\"none\"/><circle cx=\"28\" cy=\"73\" r=\"5\" fill=\"#eaa6af\"/><circle cx=\"76\" cy=\"73\" r=\"5\" fill=\"#eaa6af\"/>","viewBox":"0 0 100 100","w":112,"h":112,"key":"flower"},{"id":"r10-ivy","name":"垂枝常春藤","category":"botanical","markup":"<path d=\"M83 7C23 20 83 45 35 58S20 83 24 96\" fill=\"none\" stroke=\"#56745c\" stroke-width=\"2.5\"/><path d=\"M66 22q-15 -15 -23 -4l5 9 -9 5 16 3 5 10 7 -13 10 -8Z\" fill=\"#73947a\" stroke=\"#577260\" stroke-width=\"1\"/><path d=\"M57 45q-15 -15 -23 -4l5 9 -9 5 16 3 5 10 7 -13 10 -8Z\" fill=\"#91a88a\" stroke=\"#577260\" stroke-width=\"1\"/><path d=\"M39 60q-15 -15 -23 -4l5 9 -9 5 16 3 5 10 7 -13 10 -8Z\" fill=\"#577f69\" stroke=\"#577260\" stroke-width=\"1\"/><path d=\"M23 81q-15 -15 -23 -4l5 9 -9 5 16 3 5 10 7 -13 10 -8Z\" fill=\"#819d79\" stroke=\"#577260\" stroke-width=\"1\"/>","viewBox":"0 0 100 100","w":112,"h":112,"key":"flower"}]);
const byId = new Map(STICKER_CATALOG.map((item) => [item.id, item]));

export function resolveSticker(data) {
    if (!data) return STICKER_CATALOG[0];
    if (data.variant && byId.has(data.variant)) return byId.get(data.variant);
    if (data.key && byId.has(data.key)) return byId.get(data.key);
    return STICKER_CATALOG[0];
}

export function stickerLabel(data) {
    const item = resolveSticker(data);
    return item ? item.name : CANONICAL_STICKER_NAMES[data?.key] || '贴纸';
}

export function scopedStickerMarkup(item, prefix) {
    const ids = new Set();
    item.markup.replace(/\bid="([^"]+)"/g, (_, id) => {
        ids.add(id);
        return _;
    });
    if (!ids.size) return item.markup;
    let out = item.markup;
    for (const oldId of ids) {
        const nextId = `${prefix}_${oldId}`;
        out = out
            .replaceAll(`id="${oldId}"`, `id="${nextId}"`)
            .replaceAll(`url(#${oldId})`, `url(#${nextId})`)
            .replaceAll(`href="#${oldId}"`, `href="#${nextId}"`);
    }
    return out;
}
