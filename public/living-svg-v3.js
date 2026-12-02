// public/living-svg-v3.js —— ClouDrift 活体矢量小摆件 v3.0
// 更新亮点：
//   1. 🔖 书页边框「上竖式金属夹书签」（5 款可选 · 夹在阅读器顶框上方 · 0 遮挡正文 · 可在书页内实时换款）
//   2. 🕯️ 小台灯升级为「全站一键夜间护眼模式」开关（深色毛玻璃 + 壁纸柔暗暖光 + 阅读器联动深夜纸纹 + 完整保留日间配色）
//   3. 👗 保留 5 套播放器矢量皮肤衣柜 + 6 款书桌热气饮品杯 + 便利贴和纸胶带 + 液态玻璃丝边 + 通关星花礼炮
// 性能铁律：纯内联 SVG + GPU 硬件加速 (仅 transform / opacity) + 零动态高斯模糊滤镜 + animation-play-state 断点续转
(function () {
    'use strict';

    const STORE_KEY = 'study_room_living_svg_v1';
    const BOOKMARK_STORE_KEY = 'study_room_book_bookmarks_v1';
    const PAPER_THEME_STORAGE_KEY = 'study_room_paper_theme_v1';

    const DEFAULT_CFG = {
        vinyl: true,
        playerSkin: 'vinyl',     // 'vinyl' | 'cd' | 'cassette' | 'ipod' | 'pixel'
        deskDock: true,
        journalDetails: true,
        readerBookmark: true,
        bookmarkStyle: 'moon',   // 'moon' | 'ginkgo' | 'cat' | 'butterfly' | 'tab'
        glassRim: true,
        celebration: true,
        flavor: 'balanced',      // 'apple' | 'balanced'
        drink: 'latte',          // 'latte' | 'milktea' | 'matcha' | 'oolong' | 'americano' | 'blacktea'
        nightMode: false,        // 全站夜间护眼模式（由小台灯一键切换）
        dayPaperTheme: 'cream'   // 切夜间模式前记忆的日间纸纹，关夜模自动还原
    };

    const PLAYER_SKINS = [
        { id: 'vinyl',    icon: '💿', short: '黑胶', name: '苹果微手账黑胶机', desc: '磨砂机身 · 金属唱针压盘' },
        { id: 'cd',       icon: '🪩', short: 'CD机', name: 'Y2K 透明亚克力CD机', desc: '镭射彩虹盘 · 拉绳开关' },
        { id: 'cassette', icon: '📼', short: '卡带', name: '复古手账透明小卡带', desc: '双卷轴旋转 · 手写贴纸' },
        { id: 'ipod',     icon: '📱', short: 'iPod', name: '经典 iPod Click Wheel', desc: '动态音波屏 · 果粉情怀' },
        { id: 'pixel',    icon: '👾', short: '像素', name: '8-bit 像素贴纸唱机', desc: '厚白边贴纸 · 小猪咪同款' }
    ];

    const BOOKMARK_STYLES = [
        { id: 'moon',      icon: '🌙', name: '鎏金星月金属夹', desc: '古铜鎏金弯月 · 垂挂小星芒' },
        { id: 'ginkgo',    icon: '🌿', name: '鎏金银杏叶书签', desc: '日系黄铜银杏 · 细脉小珍珠' },
        { id: 'cat',       icon: '🐱', name: '银色猫耳回形针', desc: '极简苹果拉丝银 · 探头小猫耳' },
        { id: 'butterfly', icon: '🦋', name: '琉璃蝶翼金属签', desc: '主题色透光蝶翼 · 停驻书页顶' },
        { id: 'tab',       icon: '🔖', name: '手账索引凸耳贴', desc: '日系圆角半透贴 · 针脚小星章' }
    ];

    const DRINKS = [
        { id: 'latte',     name: '焦糖拿铁', icon: '☕', liquid: '#c08552', foam: '#fff8ef', cup: '#fffcf7', iced: false, detail: 'heart'  },
        { id: 'milktea',   name: '啵啵奶茶', icon: '🧋', liquid: '#d9a773', foam: '#fdf3e7', cup: '#fff9f2', iced: false, detail: 'boba'   },
        { id: 'matcha',    name: '宇治抹茶', icon: '🍵', liquid: '#8fb573', foam: '#eef7e6', cup: '#fafdf7', iced: false, detail: 'foam'   },
        { id: 'oolong',    name: '蜜桃乌龙', icon: '🍑', liquid: '#e6a06e', foam: '#fff1e4', cup: '#fffaf5', iced: false, detail: 'leaf'   },
        { id: 'americano', name: '冰美式',   icon: '🧊', liquid: '#5c3a28', foam: '#d9c5b2', cup: '#f4f8fc', iced: true,  detail: 'ice'    },
        { id: 'blacktea',  name: '玫瑰红茶', icon: '🫖', liquid: '#c46b5c', foam: '#ffeae6', cup: '#fff9f8', iced: false, detail: 'leaf'   }
    ];

    let cfg = loadCfg();
    let dockHintTimer = null;
    let bookmarkToastTimer = null;
    let lastProgressRatio = -1;
    let skinMenuOpen = false;

    function loadCfg() {
        try {
            const raw = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
            const merged = { ...DEFAULT_CFG, ...(raw && typeof raw === 'object' ? raw : {}) };
            if (!PLAYER_SKINS.some(s => s.id === merged.playerSkin)) merged.playerSkin = 'vinyl';
            if (!BOOKMARK_STYLES.some(s => s.id === merged.bookmarkStyle)) merged.bookmarkStyle = 'moon';
            merged.nightMode = Boolean(merged.nightMode);
            return merged;
        } catch {
            return { ...DEFAULT_CFG };
        }
    }

    function saveCfg() {
        try { localStorage.setItem(STORE_KEY, JSON.stringify(cfg)); } catch {}
    }

    function loadBookmarksMap() {
        try {
            const raw = JSON.parse(localStorage.getItem(BOOKMARK_STORE_KEY) || '{}');
            return raw && typeof raw === 'object' ? raw : {};
        } catch {
            return {};
        }
    }

    function saveBookmarksMap(map) {
        try { localStorage.setItem(BOOKMARK_STORE_KEY, JSON.stringify(map)); } catch {}
    }

    function getSkinMeta(id) {
        return PLAYER_SKINS.find(s => s.id === id) || PLAYER_SKINS[0];
    }

    function getBookmarkMeta(id) {
        return BOOKMARK_STYLES.find(s => s.id === id) || BOOKMARK_STYLES[0];
    }

    function getDrinkMeta(id) {
        return DRINKS.find(d => d.id === id) || DRINKS[0];
    }

    function isLightCardSurface() {
        if (cfg.nightMode) return false;
        try {
            const cBg = getComputedStyle(document.documentElement).getPropertyValue('--card-bg-solid').trim()
                || (typeof appConfig !== 'undefined' && appConfig.cardBgColor)
                || '#2a2826';
            if (typeof getLuminance === 'function') return getLuminance(cBg) > 0.56;
            const hex = cBg.replace('#', '');
            if (hex.length !== 6) return false;
            const r = parseInt(hex.slice(0, 2), 16);
            const g = parseInt(hex.slice(2, 4), 16);
            const b = parseInt(hex.slice(4, 6), 16);
            return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.56;
        } catch {
            return false;
        }
    }

    function syncSurfaceTokens() {
        const root = document.documentElement;
        const light = isLightCardSurface();
        root.classList.toggle('lsvg-night-mode', Boolean(cfg.nightMode));
        root.classList.toggle('lsvg-light-card', light);
        root.classList.toggle('lsvg-dark-card', !light);
        root.classList.toggle('lsvg-flavor-apple', cfg.flavor === 'apple');
        root.classList.toggle('lsvg-flavor-balanced', cfg.flavor !== 'apple');
        root.classList.toggle('lsvg-glass-rim-on', Boolean(cfg.glassRim));
        root.classList.toggle('lsvg-journal-on', Boolean(cfg.journalDetails));
        root.classList.toggle('lsvg-bookmark-on', Boolean(cfg.readerBookmark));
        root.classList.toggle('lsvg-vinyl-on', Boolean(cfg.vinyl));

        if (cfg.nightMode) {
            document.body?.classList.remove('vpro-light-surface');
        }
    }

    // =========================================================================
    // 1. 🎨 注入样式（全站夜间模式 + 上竖式金属书签 + 5 套皮肤动效 + 液态玻璃丝边）
    // =========================================================================
    function injectStyles() {
        if (document.getElementById('livingSvgStyles')) return;
        const style = document.createElement('style');
        style.id = 'livingSvgStyles';
        style.textContent = `
            :root {
                --lsvg-ink: rgba(245, 240, 232, 0.84);
                --lsvg-ink-soft: rgba(245, 240, 232, 0.44);
                --lsvg-chassis-a: rgba(255, 255, 255, 0.14);
                --lsvg-chassis-b: rgba(255, 255, 255, 0.04);
                --lsvg-steam: rgba(255, 250, 244, 0.85);
                --lsvg-rim-top: rgba(255, 255, 255, 0.22);
                --lsvg-rim-shadow: 0 12px 30px rgba(0, 0, 0, 0.26);
                --lsvg-tape-fill: rgba(255, 245, 224, 0.52);
                --lsvg-tape-stroke: rgba(255, 255, 255, 0.45);
                --lsvg-tape-dot: rgba(180, 130, 88, 0.32);
                --lsvg-ipod-screen: #1f2937;
                --lsvg-ipod-wheel: rgba(255, 255, 255, 0.14);
            }
            html.lsvg-light-card {
                --lsvg-ink: rgba(54, 46, 42, 0.82);
                --lsvg-ink-soft: rgba(74, 63, 56, 0.42);
                --lsvg-chassis-a: rgba(255, 255, 255, 0.82);
                --lsvg-chassis-b: rgba(242, 236, 230, 0.56);
                --lsvg-steam: rgba(105, 86, 74, 0.52);
                --lsvg-rim-top: rgba(255, 255, 255, 0.78);
                --lsvg-rim-shadow: 0 10px 26px rgba(68, 52, 46, 0.11);
                --lsvg-tape-fill: rgba(255, 248, 236, 0.72);
                --lsvg-tape-stroke: rgba(255, 255, 255, 0.86);
                --lsvg-tape-dot: rgba(176, 132, 102, 0.30);
                --lsvg-ipod-screen: #2c3542;
                --lsvg-ipod-wheel: rgba(255, 255, 255, 0.92);
            }
            html.lsvg-flavor-apple { --lsvg-stroke-w: 1.05; }
            html.lsvg-flavor-balanced { --lsvg-stroke-w: 1.45; }

            /* === 0. 🌙 全站夜间护眼模式（无损覆写 CSS 变量，关闭立刻原样复原日间配色！） === */
            html.lsvg-night-mode {
                color-scheme: dark;
                --page-bg: #141315 !important;
                --card-bg-solid: #1e1c1f !important;
                --card-bg-rgba: rgba(24, 22, 26, 0.78) !important;
                --text-on-page: #f3efe9 !important;
                --text-muted-on-page: #aca49c !important;
                --text-on-card: #f3efe9 !important;
                --text-muted-on-card: #a8a098 !important;
                --card-border: rgba(255, 240, 220, 0.13) !important;
                --card-subtle: rgba(255, 245, 232, 0.07) !important;
                --card-subtle-hover: rgba(255, 245, 232, 0.15) !important;
                --card-input-bg: rgba(0, 0, 0, 0.34) !important;
                --toast-color: #fbbf24 !important;
            }
            html.lsvg-night-mode #stickyNote {
                filter: brightness(0.92) saturate(0.94);
            }
            html.lsvg-night-mode #iosWidget.vpro-shape-polaroid {
                background: #272427 !important;
                border-color: rgba(255, 244, 230, 0.16) !important;
            }
            html.lsvg-night-mode #iosWidget.vpro-shape-polaroid .vpro-polaroid-chin {
                color: #e7e1d9 !important;
            }

            /* 夜间柔暗护眼遮罩 + 顶光暖黄台灯氛围（精确插在 #roomBgLayer 之后、.workspace 之下！） */
            .lsvg-room-lamp-aura {
                position: fixed;
                inset: 0;
                pointer-events: none;
                z-index: 0;
                opacity: 0;
                background:
                    radial-gradient(ellipse 84% 48% at 50% 4%, rgba(255, 214, 140, 0.22) 0%, rgba(255, 190, 110, 0.06) 40%, transparent 72%),
                    rgba(11, 10, 14, 0.58);
                transition: opacity 0.45s ease;
                will-change: opacity;
            }
            .lsvg-room-lamp-aura.on {
                opacity: 1;
            }
            .lsvg-room-lamp-glow-breath {
                position: absolute;
                inset: 0;
                background: radial-gradient(ellipse 72% 42% at 50% 2%, rgba(255, 224, 158, 0.18) 0%, transparent 70%);
                opacity: 0.72;
                animation: lsvgAuraBreath 5.2s ease-in-out infinite;
                will-change: opacity;
            }
            @keyframes lsvgAuraBreath {
                0%, 100% { opacity: 0.55; }
                50%      { opacity: 1; }
            }

            /* === A. 🧊 iOS 液态玻璃微折射高光 & 果味弹性按压 === */
            html.lsvg-glass-rim-on .glass-card,
            html.lsvg-glass-rim-on .book-widget,
            html.lsvg-glass-rim-on .duration-pills {
                box-shadow: inset 0 1px 0 var(--lsvg-rim-top), var(--lsvg-rim-shadow);
            }
            html.lsvg-glass-rim-on .mode-pill,
            html.lsvg-glass-rim-on .icon-btn,
            html.lsvg-glass-rim-on .mini-btn {
                box-shadow: inset 0 1px 0 var(--lsvg-rim-top);
            }
            html.lsvg-glass-rim-on .btn:active,
            html.lsvg-glass-rim-on .icon-btn:active,
            html.lsvg-glass-rim-on .mini-btn:active,
            html.lsvg-glass-rim-on .mode-pill:active,
            html.lsvg-glass-rim-on .dur-pill:active {
                transform: scale(0.965);
            }
            html.lsvg-glass-rim-on.lsvg-flavor-balanced .note-board::before {
                content: '';
                position: absolute;
                inset: 6px;
                border-radius: 13px;
                border: 1px dashed var(--card-border);
                opacity: 0.55;
                pointer-events: none;
            }

            /* === B. 💿 活体矢量播放器 5 套皮肤舞台 === */
            html.lsvg-vinyl-on #vinylDisc.lsvg-vinyl-upgraded {
                width: clamp(114px, 12.6vh, 134px) !important;
                height: clamp(98px, 11vh, 116px) !important;
                background: transparent !important;
                border: none !important;
                border-radius: 0 !important;
                box-shadow: none !important;
                animation: none !important;
                position: relative;
                display: flex;
                align-items: center;
                justify-content: center;
                overflow: visible !important;
                cursor: pointer;
                -webkit-tap-highlight-color: transparent;
                transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
            }
            html.lsvg-vinyl-on #vinylDisc.lsvg-vinyl-upgraded:hover { transform: scale(1.035); }
            html.lsvg-vinyl-on #vinylDisc.lsvg-vinyl-upgraded:active { transform: scale(0.965); }
            html.lsvg-vinyl-on #vinylDisc.lsvg-vinyl-upgraded.lsvg-skin-pop {
                animation: lsvgSkinSwitchPop 0.34s cubic-bezier(0.22, 1.32, 0.36, 1) !important;
            }
            @keyframes lsvgSkinSwitchPop {
                0%   { transform: scale(0.86); opacity: 0.65; }
                60%  { transform: scale(1.06); opacity: 1; }
                100% { transform: scale(1);    opacity: 1; }
            }
            html.lsvg-vinyl-on #vinylDisc.lsvg-vinyl-upgraded::after {
                display: none !important;
                content: none !important;
            }
            .lsvg-player-svg { width: 100%; height: 100%; overflow: visible; display: block; }

            .lsvg-skin-trigger {
                position: absolute;
                top: 84px;
                right: 12px;
                z-index: 9;
                width: 28px;
                height: 28px;
                border-radius: 50%;
                border: 1px solid var(--card-border);
                background: var(--card-subtle);
                color: var(--text-on-card);
                font-size: 13px;
                line-height: 1;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                backdrop-filter: blur(10px);
                -webkit-backdrop-filter: blur(10px);
                box-shadow: inset 0 1px 0 var(--lsvg-rim-top);
                transition: transform 0.18s ease, border-color 0.2s ease, background-color 0.2s ease;
            }
            .lsvg-skin-trigger:hover,
            .lsvg-skin-trigger.open {
                border-color: var(--accent);
                background: var(--card-subtle-hover);
                transform: scale(1.08);
            }
            .lsvg-skin-trigger.hidden { display: none !important; }

            .lsvg-skin-popover {
                position: absolute;
                top: 116px;
                right: 10px;
                z-index: 25;
                display: flex;
                align-items: center;
                gap: 4px;
                padding: 5px 6px;
                border-radius: 999px;
                background: rgba(28, 26, 24, 0.92);
                backdrop-filter: blur(18px);
                -webkit-backdrop-filter: blur(18px);
                border: 1px solid rgba(255, 255, 255, 0.18);
                box-shadow: 0 12px 28px rgba(0, 0, 0, 0.42);
                opacity: 0;
                transform: translateY(-6px) scale(0.94);
                transform-origin: top right;
                pointer-events: none;
                transition: opacity 0.18s ease, transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
            }
            html.lsvg-light-card .lsvg-skin-popover {
                background: rgba(255, 252, 248, 0.94);
                border-color: rgba(0, 0, 0, 0.10);
                box-shadow: 0 12px 28px rgba(68, 52, 46, 0.18);
            }
            .lsvg-skin-popover.open { opacity: 1; transform: translateY(0) scale(1); pointer-events: auto; }
            .lsvg-skin-chip {
                border: 1px solid transparent;
                background: transparent;
                color: #f5f5f4;
                padding: 4px 7px;
                border-radius: 999px;
                font-size: 11px;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                gap: 3px;
                white-space: nowrap;
                transition: background-color 0.16s ease, transform 0.15s ease;
            }
            html.lsvg-light-card .lsvg-skin-chip { color: #362e2a; }
            .lsvg-skin-chip:hover { background: rgba(128, 128, 128, 0.16); transform: translateY(-1px); }
            .lsvg-skin-chip.active {
                background: var(--accent);
                color: var(--text-on-accent, #ffffff) !important;
                font-weight: 600;
            }

            /* 5 套播放器动画 */
            .lsvg-disc-spin { transform-origin: 50px 54px; animation: lsvgSpin360 6.2s linear infinite; animation-play-state: paused; will-change: transform; }
            #vinylDisc.playing .lsvg-disc-spin { animation-play-state: running; }
            .lsvg-tonearm { transform-origin: 99px 23px; transform: rotate(0deg); transition: transform 0.62s cubic-bezier(0.34, 1.28, 0.64, 1); will-change: transform; }
            #vinylDisc.playing .lsvg-tonearm { transform: rotate(23deg); }

            .lsvg-cd-spin { transform-origin: 62px 48px; animation: lsvgSpin360 5.4s linear infinite; animation-play-state: paused; will-change: transform; }
            #vinylDisc.playing .lsvg-cd-spin { animation-play-state: running; }
            .lsvg-cd-cord { transform: translateY(0px); transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1); will-change: transform; }
            #vinylDisc.playing .lsvg-cd-cord { transform: translateY(4px); }

            .lsvg-reel-left  { transform-origin: 42px 56px; animation: lsvgSpin360 4.2s linear infinite; animation-play-state: paused; will-change: transform; }
            .lsvg-reel-right { transform-origin: 82px 56px; animation: lsvgSpin360 4.2s linear infinite; animation-play-state: paused; will-change: transform; }
            #vinylDisc.playing .lsvg-reel-left, #vinylDisc.playing .lsvg-reel-right { animation-play-state: running; }

            .lsvg-eq-bar { transform: scaleY(0.18); transition: transform 0.35s ease; will-change: transform; }
            .lsvg-eq-1 { transform-origin: 45px 43px; }   .lsvg-eq-2 { transform-origin: 50.5px 43px; }
            .lsvg-eq-3 { transform-origin: 56px 43px; }   .lsvg-eq-4 { transform-origin: 61.5px 43px; }
            .lsvg-eq-5 { transform-origin: 67px 43px; }   .lsvg-eq-6 { transform-origin: 72.5px 43px; }
            .lsvg-eq-7 { transform-origin: 78px 43px; }
            #vinylDisc.playing .lsvg-eq-1 { animation: lsvgEqBounce 0.95s ease-in-out infinite; }
            #vinylDisc.playing .lsvg-eq-2 { animation: lsvgEqBounce 0.72s ease-in-out 0.15s infinite; }
            #vinylDisc.playing .lsvg-eq-3 { animation: lsvgEqBounce 1.08s ease-in-out 0.28s infinite; }
            #vinylDisc.playing .lsvg-eq-4 { animation: lsvgEqBounce 0.80s ease-in-out 0.08s infinite; }
            #vinylDisc.playing .lsvg-eq-5 { animation: lsvgEqBounce 1.02s ease-in-out 0.36s infinite; }
            #vinylDisc.playing .lsvg-eq-6 { animation: lsvgEqBounce 0.76s ease-in-out 0.22s infinite; }
            #vinylDisc.playing .lsvg-eq-7 { animation: lsvgEqBounce 0.92s ease-in-out 0.42s infinite; }
            @keyframes lsvgEqBounce { 0%, 100% { transform: scaleY(0.24); } 35% { transform: scaleY(0.98); } 65% { transform: scaleY(0.48); } 82% { transform: scaleY(0.84); } }
            .lsvg-ipod-play-icon { opacity: 0.35; transition: opacity 0.25s ease; }
            #vinylDisc.playing .lsvg-ipod-play-icon { opacity: 1; }

            .lsvg-pixel-spin { transform-origin: 52px 54px; animation: lsvgSpin360 3.6s steps(12, end) infinite; animation-play-state: paused; will-change: transform; }
            #vinylDisc.playing .lsvg-pixel-spin { animation-play-state: running; }
            .lsvg-pixel-arm { transform-origin: 96px 26px; transform: rotate(0deg); transition: transform 0.32s steps(4, end); will-change: transform; }
            #vinylDisc.playing .lsvg-pixel-arm { transform: rotate(22deg); }

            @keyframes lsvgSpin360 { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
            .lsvg-vinyl-led { opacity: 0.35; transition: opacity 0.35s ease; }
            #vinylDisc.playing .lsvg-vinyl-led { opacity: 1; animation: lsvgLedPulse 2.4s ease-in-out infinite; }
            @keyframes lsvgLedPulse { 0%, 100% { opacity: 0.68; } 50% { opacity: 1; } }
            .lsvg-music-note { opacity: 0; transform-box: fill-box; transform-origin: center; will-change: transform, opacity; }
            #vinylDisc.playing .lsvg-note-1 { animation: lsvgNoteFloat 2.8s ease-out infinite; }
            #vinylDisc.playing .lsvg-note-2 { animation: lsvgNoteFloat 2.8s ease-out 1.4s infinite; }
            @keyframes lsvgNoteFloat {
                0%   { opacity: 0; transform: translate(0px, 4px) scale(0.75) rotate(-8deg); }
                22%  { opacity: 0.92; }
                80%  { opacity: 0.55; }
                100% { opacity: 0; transform: translate(7px, -18px) scale(1.06) rotate(12deg); }
            }

            /* === C. ☕ 书桌活体陪伴小托盘（饮品杯 + 进度环 + 夜间模式小台灯） === */
            .lsvg-desk-dock {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                padding: 4px 10px;
                margin-bottom: 2px;
                border-radius: 999px;
                background: var(--card-bg-rgba);
                backdrop-filter: blur(14px);
                -webkit-backdrop-filter: blur(14px);
                border: 1px solid var(--card-border);
                box-shadow: inset 0 1px 0 var(--lsvg-rim-top), 0 6px 18px rgba(0, 0, 0, 0.14);
                color: var(--text-on-card);
                max-width: calc(100vw - 32px);
                position: relative;
                z-index: 6;
                transition: opacity 0.25s ease, transform 0.25s ease, border-color 0.3s ease;
            }
            html.lsvg-night-mode .lsvg-desk-dock {
                border-color: rgba(251, 191, 36, 0.28);
            }
            .lsvg-desk-dock.hidden { display: none !important; }
            .lsvg-dock-btn {
                position: relative;
                width: 38px;
                height: 38px;
                padding: 0;
                border: none;
                border-radius: 50%;
                background: transparent;
                color: var(--text-on-card);
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                -webkit-tap-highlight-color: transparent;
                transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.2s ease;
            }
            .lsvg-dock-btn:hover { background: var(--card-subtle); }
            .lsvg-dock-btn:active { transform: scale(0.91); }
            .lsvg-dock-btn.pop { animation: lsvgDockPop 0.34s cubic-bezier(0.22, 1.35, 0.36, 1); }
            @keyframes lsvgDockPop { 0% { transform: scale(1); } 40% { transform: scale(1.16); } 100% { transform: scale(1); } }
            .lsvg-dock-divider { width: 1px; height: 18px; background: var(--card-border); flex-shrink: 0; }
            .lsvg-dock-label {
                font-size: 11px;
                font-weight: 500;
                color: var(--text-muted-on-card);
                padding: 0 4px 0 2px;
                white-space: nowrap;
                max-width: 132px;
                overflow: hidden;
                text-overflow: ellipsis;
                user-select: none;
                transition: color 0.2s ease;
            }
            .lsvg-desk-dock.focusing .lsvg-dock-label,
            html.lsvg-night-mode .lsvg-dock-label { color: var(--text-on-card); }

            .lsvg-steam-path { opacity: 0; will-change: transform, opacity; }
            .lsvg-desk-dock .lsvg-steam-1 { animation: lsvgSteamSoft 3.4s ease-in-out infinite; }
            .lsvg-desk-dock .lsvg-steam-2 { animation: lsvgSteamSoft 3.4s ease-in-out 1.1s infinite; }
            .lsvg-desk-dock .lsvg-steam-3 { animation: lsvgSteamSoft 3.4s ease-in-out 2.2s infinite; }
            .lsvg-desk-dock.focusing .lsvg-steam-1 { animation: lsvgSteamActive 2.2s ease-in-out infinite; }
            .lsvg-desk-dock.focusing .lsvg-steam-2 { animation: lsvgSteamActive 2.2s ease-in-out 0.72s infinite; }
            .lsvg-desk-dock.focusing .lsvg-steam-3 { animation: lsvgSteamActive 2.2s ease-in-out 1.44s infinite; }
            @keyframes lsvgSteamSoft { 0% { opacity: 0; transform: translateY(2px); } 35% { opacity: 0.34; } 100% { opacity: 0; transform: translateY(-5px); } }
            @keyframes lsvgSteamActive { 0% { opacity: 0; transform: translateY(2.5px) scaleY(0.92); } 32% { opacity: 0.88; } 100% { opacity: 0; transform: translateY(-7px) scaleY(1.08); } }

            .lsvg-ring-fg { transition: stroke-dashoffset 0.55s ease, opacity 0.3s ease; opacity: 0; }
            .lsvg-desk-dock.session-on .lsvg-ring-fg { opacity: 1; }

            /* 小台灯夜间模式点亮态 */
            .lsvg-lamp-btn[data-night="1"] {
                background: rgba(251, 191, 36, 0.14);
            }
            .lsvg-lamp-glow { opacity: 0; transition: opacity 0.35s ease; will-change: opacity; }
            .lsvg-lamp-btn[data-night="1"] .lsvg-lamp-glow {
                opacity: 1;
                animation: lsvgLampBreathStrong 3.4s ease-in-out infinite;
            }
            .lsvg-lamp-shade-lit { opacity: 0; transition: opacity 0.35s ease; }
            .lsvg-lamp-btn[data-night="1"] .lsvg-lamp-shade-lit { opacity: 1; }
            .lsvg-lamp-rays { opacity: 0; transition: opacity 0.35s ease; }
            .lsvg-lamp-btn[data-night="1"] .lsvg-lamp-rays { opacity: 0.85; }
            @keyframes lsvgLampBreathStrong { 0%, 100% { opacity: 0.76; } 50% { opacity: 1; } }

            /* === D. 🔖 书页外框「上竖式金属夹书签」（夹在 #readerContainer 顶框外侧，0 遮挡正文！） === */
            html.lsvg-bookmark-on #readerContainer {
                overflow: visible !important;
                position: relative !important;
            }
            html.lsvg-bookmark-on #readerContainer > .paper-texture {
                overflow: hidden;
            }
            @media (max-width: 1020px) {
                html.lsvg-bookmark-on .workspace.reader-open #readerContainer {
                    margin-top: 20px;
                }
            }
            .lsvg-clip-bookmark {
                position: absolute;
                top: -32px;
                right: 22px;
                z-index: 22;
                width: 44px;
                height: 46px;
                padding: 0;
                border: none;
                background: transparent;
                cursor: pointer;
                display: none;
                align-items: flex-end;
                justify-content: center;
                -webkit-tap-highlight-color: transparent;
                transform-origin: center 34px;
                transform: translateY(7px) scale(0.94);
                opacity: 0.78;
                transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.26s ease;
                will-change: transform, opacity;
            }
            html.lsvg-bookmark-on .lsvg-clip-bookmark {
                display: inline-flex;
            }
            .lsvg-clip-bookmark:hover {
                transform: translateY(2px) scale(1.02);
                opacity: 0.98;
            }
            .lsvg-clip-bookmark.marked {
                transform: translateY(0px) scale(1);
                opacity: 1;
            }
            .lsvg-clip-bookmark.pop {
                animation: lsvgClipSpring 0.48s cubic-bezier(0.22, 1.5, 0.36, 1);
            }
            @keyframes lsvgClipSpring {
                0%   { transform: translateY(10px) scale(0.9); }
                52%  { transform: translateY(-5px) scale(1.08); }
                100% { transform: translateY(0px)  scale(1); }
            }
            .lsvg-clip-bookmark svg {
                width: 44px;
                height: 46px;
                overflow: visible;
                display: block;
            }
            .lsvg-clip-charm {
                transform-origin: 22px 16px;
                animation: lsvgCharmSway 4.6s ease-in-out infinite;
                will-change: transform;
            }
            @keyframes lsvgCharmSway {
                0%, 100% { transform: rotate(-2.4deg); }
                50%      { transform: rotate(2.8deg); }
            }
            .lsvg-clip-mark-glow {
                opacity: 0.32;
                transition: opacity 0.3s ease;
            }
            .lsvg-clip-bookmark.marked .lsvg-clip-mark-glow {
                opacity: 1;
            }

            /* 悬在顶框外侧的书签小提示条（带「换款式」一键现场切换，绝不遮挡正文！） */
            .lsvg-bookmark-toast {
                position: absolute;
                top: -31px;
                right: 70px;
                z-index: 24;
                display: inline-flex;
                align-items: center;
                gap: 6px;
                padding: 4px 10px;
                border-radius: 999px;
                font-size: 11.5px;
                font-weight: 500;
                background: rgba(28, 26, 24, 0.90);
                color: #f5f5f4;
                border: 1px solid rgba(255, 255, 255, 0.16);
                box-shadow: 0 8px 20px rgba(0, 0, 0, 0.28);
                backdrop-filter: blur(12px);
                -webkit-backdrop-filter: blur(12px);
                pointer-events: none;
                opacity: 0;
                transform: translateX(8px);
                transition: opacity 0.22s ease, transform 0.22s ease;
                white-space: nowrap;
                max-width: calc(100% - 86px);
            }
            html.lsvg-light-card .lsvg-bookmark-toast {
                background: rgba(255, 252, 248, 0.94);
                color: #362e2a;
                border-color: rgba(0, 0, 0, 0.10);
                box-shadow: 0 8px 20px rgba(68, 52, 46, 0.16);
            }
            .lsvg-bookmark-toast.show {
                opacity: 1;
                transform: translateX(0);
                pointer-events: auto;
            }
            .lsvg-toast-cycle-btn {
                border: none;
                background: var(--accent);
                color: var(--text-on-accent, #ffffff);
                padding: 2px 7px;
                border-radius: 999px;
                font-size: 10.5px;
                font-weight: 600;
                cursor: pointer;
                flex-shrink: 0;
            }
            .lsvg-bookmark-jump {
                display: none;
                align-items: center;
                gap: 3px;
                margin-left: 6px;
                padding: 2px 8px;
                border-radius: 999px;
                border: 1px solid var(--accent);
                background: var(--paper-btn-bg, rgba(128, 128, 128, 0.1));
                color: var(--paper-text, inherit);
                font-size: 11px;
                font-weight: 500;
                cursor: pointer;
                transition: transform 0.15s ease;
            }
            .lsvg-bookmark-jump.show { display: inline-flex; }
            .lsvg-bookmark-jump:hover { transform: translateY(-1px); }

            /* === E. 🩹 便利贴半透明和纸胶带 + 收起态书页图标 === */
            html.lsvg-journal-on #stickyNote {
                position: relative !important;
                overflow: visible !important;
                box-shadow: 2px 8px 20px rgba(0, 0, 0, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.32);
            }
            .lsvg-washi-tape {
                position: absolute;
                top: -11px;
                left: 50%;
                width: 78px;
                height: 22px;
                transform: translateX(-50%) rotate(-1.8deg);
                pointer-events: none;
                z-index: 4;
                display: none;
            }
            html.lsvg-journal-on #stickyNote.show .lsvg-washi-tape { display: block; }
            html.lsvg-flavor-apple .lsvg-washi-tape { opacity: 0.72; }

            .lsvg-book-icon-wrap {
                width: 28px;
                height: 28px;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
            }
            .lsvg-bookmark-ribbon {
                transform-origin: 18px 8px;
                animation: lsvgRibbonSway 4.2s ease-in-out infinite;
                will-change: transform;
            }
            @keyframes lsvgRibbonSway { 0%, 100% { transform: rotate(-3deg); } 50% { transform: rotate(4.5deg); } }

            /* === F. ✨ 番茄通关矢量星花礼炮 === */
            .lsvg-burst-layer { position: fixed; inset: 0; pointer-events: none; z-index: 290; overflow: hidden; }
            .lsvg-burst-piece {
                position: fixed;
                pointer-events: none;
                opacity: 0;
                will-change: transform, opacity;
                animation: lsvgBurstFly var(--dur, 1.35s) cubic-bezier(0.16, 0.88, 0.32, 1) forwards;
            }
            @keyframes lsvgBurstFly {
                0%   { opacity: 0; transform: translate3d(0, 0, 0) scale(0.35) rotate(0deg); }
                16%  { opacity: 1; }
                72%  { opacity: 0.92; }
                100% { opacity: 0; transform: translate3d(var(--dx), var(--dy), 0) scale(var(--sc, 1.05)) rotate(var(--rot, 140deg)); }
            }

            /* === G. 🎛️ 美化面板内嵌控制区 === */
            .lsvg-drink-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; margin: 6px 0 10px; }
            .lsvg-skin-grid  { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; margin: 6px 0 10px; }
            .lsvg-pill-btn {
                background: #292524;
                border: 1px solid #44403c;
                color: #e7e5e4;
                padding: 6px 7px;
                border-radius: 9px;
                font-size: 11.5px;
                cursor: pointer;
                text-align: center;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                transition: all 0.16s ease;
            }
            .lsvg-pill-btn:hover { border-color: var(--accent, #d97706); color: #fef3c7; }
            .lsvg-pill-btn.active {
                background: rgba(217, 119, 6, 0.25);
                border-color: var(--accent, #d97706);
                color: #fef3c7;
                font-weight: 600;
            }

            @media (prefers-reduced-motion: reduce) {
                .lsvg-disc-spin, .lsvg-cd-spin, .lsvg-reel-left, .lsvg-reel-right,
                .lsvg-pixel-spin, .lsvg-eq-bar, .lsvg-music-note, .lsvg-steam-path,
                .lsvg-lamp-glow, .lsvg-room-lamp-glow-breath, .lsvg-bookmark-ribbon, .lsvg-clip-charm {
                    animation: none !important;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // =========================================================================
    // 2. 🌙 全站夜间模式引擎（小台灯一键触发 · 联动壁纸/卡片/状态栏/书页纸纹）
    // =========================================================================
    function ensureRoomLampAura() {
        let aura = document.getElementById('lsvgRoomLampAura');
        if (!aura) {
            aura = document.createElement('div');
            aura.id = 'lsvgRoomLampAura';
            aura.className = 'lsvg-room-lamp-aura';
            aura.innerHTML = '<div class="lsvg-room-lamp-glow-breath"></div>';
            const bgLayer = document.getElementById('roomBgLayer');
            if (bgLayer && bgLayer.parentNode) {
                // 关键修复：插在 #roomBgLayer 之后，确保压在壁纸上层、UI 卡片下层，绝不再被壁纸挡住！
                bgLayer.insertAdjacentElement('afterend', aura);
            } else {
                document.body.insertBefore(aura, document.body.firstChild);
            }
        }
        aura.classList.toggle('on', Boolean(cfg.nightMode));
    }

    function applyNightMode(enabled, userTriggered = false) {
        cfg.nightMode = Boolean(enabled);
        saveCfg();
        syncSurfaceTokens();
        ensureRoomLampAura();

        const lampBtn = document.getElementById('lsvgLampBtn');
        if (lampBtn) {
            lampBtn.setAttribute('data-night', cfg.nightMode ? '1' : '0');
            if (userTriggered) {
                lampBtn.classList.remove('pop');
                void lampBtn.offsetWidth;
                lampBtn.classList.add('pop');
            }
        }

        // 1. 同步浏览器顶部状态栏 / 底部条颜色
        const meta = document.getElementById('metaThemeColor');
        if (cfg.nightMode) {
            document.documentElement.style.backgroundColor = '#141315';
            if (meta) meta.setAttribute('content', '#141315');
        } else {
            document.documentElement.style.backgroundColor = '';
            if (typeof appConfig !== 'undefined') {
                if (typeof window.applyThemeColors === 'function') {
                    window.applyThemeColors(appConfig.pageBgColor, appConfig.cardBgColor, appConfig.accentColor, appConfig.timerColor);
                }
                if (typeof window.applyWallpaper === 'function') {
                    window.applyWallpaper(appConfig.bgImage, appConfig.bgMode, appConfig.bgBlur, appConfig.bgDim, appConfig.bgImageMobile);
                }
            }
        }

        // 2. 联动阅读器纸纹（切夜间自动进深夜护眼纸，退出自动还原日间纸纹！）
        if (userTriggered && typeof window.setPaperTheme === 'function') {
            if (cfg.nightMode) {
                const curPaper = localStorage.getItem(PAPER_THEME_STORAGE_KEY) || 'cream';
                if (curPaper && curPaper !== 'night') {
                    cfg.dayPaperTheme = curPaper;
                    saveCfg();
                }
                window.setPaperTheme('night');
            } else {
                const restoreTheme = (cfg.dayPaperTheme && cfg.dayPaperTheme !== 'night') ? cfg.dayPaperTheme : 'cream';
                window.setPaperTheme(restoreTheme);
            }
        }

        if (userTriggered) {
            flashDockLabel(cfg.nightMode ? '🌙 夜间模式已开启' : '☀️ 已恢复日间模式');
        }
        syncPanelControls();
    }

    function toggleNightMode() {
        applyNightMode(!cfg.nightMode, true);
    }

    // =========================================================================
    // 3. 👗 播放器 5 套纯 SVG 皮肤渲染引擎
    // =========================================================================
    function buildVinylSkinSvg() {
        return `
        <svg class="lsvg-player-svg" viewBox="0 0 124 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
                <linearGradient id="lsvgChassisGrad" x1="8" y1="6" x2="116" y2="104" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="var(--lsvg-chassis-a)"/>
                    <stop offset="100%" stop-color="var(--lsvg-chassis-b)"/>
                </linearGradient>
                <radialGradient id="lsvgVinylBody" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#2e2b29"/>
                    <stop offset="56%" stop-color="#1c1a19"/>
                    <stop offset="88%" stop-color="#272422"/>
                    <stop offset="100%" stop-color="#141211"/>
                </radialGradient>
                <linearGradient id="lsvgVinylSheen" x1="18" y1="18" x2="84" y2="88" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#ffffff" stop-opacity="0.28"/>
                    <stop offset="32%" stop-color="#ffffff" stop-opacity="0"/>
                    <stop offset="68%" stop-color="#ffffff" stop-opacity="0"/>
                    <stop offset="100%" stop-color="#ffffff" stop-opacity="0.16"/>
                </linearGradient>
                <linearGradient id="lsvgArmMetal" x1="92" y1="18" x2="86" y2="76" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#f5f5f4"/>
                    <stop offset="50%" stop-color="#c6c2bc"/>
                    <stop offset="100%" stop-color="#8b857e"/>
                </linearGradient>
            </defs>
            <rect x="6" y="7" width="112" height="94" rx="20" fill="url(#lsvgChassisGrad)" stroke="var(--lsvg-ink)" stroke-opacity="0.34" stroke-width="var(--lsvg-stroke-w, 1.3)"/>
            <path d="M22 9.5 H102" stroke="#ffffff" stroke-opacity="0.45" stroke-width="1" stroke-linecap="round"/>
            <circle class="lsvg-vinyl-led" cx="17" cy="89" r="3" fill="var(--accent)"/>
            <rect x="97" y="76" width="10" height="15" rx="4" fill="var(--lsvg-ink)" fill-opacity="0.08" stroke="var(--lsvg-ink)" stroke-opacity="0.3" stroke-width="1"/>
            <line x1="102" y1="79" x2="102" y2="88" stroke="var(--lsvg-ink)" stroke-opacity="0.35" stroke-width="1.2" stroke-linecap="round"/>
            <rect x="99" y="82.5" width="6" height="3" rx="1.2" fill="var(--accent)"/>
            <circle cx="50" cy="54" r="39.5" fill="var(--lsvg-ink)" fill-opacity="0.08"/>
            <g class="lsvg-disc-spin">
                <circle cx="50" cy="54" r="37.5" fill="url(#lsvgVinylBody)" stroke="var(--lsvg-ink)" stroke-opacity="0.55" stroke-width="1.25"/>
                <circle cx="50" cy="54" r="32.5" stroke="#ffffff" stroke-opacity="0.09" stroke-width="0.9"/>
                <circle cx="50" cy="54" r="27"   stroke="#ffffff" stroke-opacity="0.08" stroke-width="0.85" stroke-dasharray="28 14 42 18"/>
                <circle cx="50" cy="54" r="21.5" stroke="#ffffff" stroke-opacity="0.11" stroke-width="0.85" stroke-dasharray="18 10 34 12"/>
                <circle cx="50" cy="54" r="13.5" fill="var(--accent)" stroke="#fffdf9" stroke-opacity="0.65" stroke-width="1.1"/>
                <circle cx="50" cy="54" r="10.2" stroke="#fffdf9" stroke-opacity="0.35" stroke-width="0.8" stroke-dasharray="3 2.5"/>
                <path d="M50 45.2 L51 47.4 L53.2 48.2 L51 49 L50 51.2 L49 49 L46.8 48.2 L49 47.4 Z" fill="var(--text-on-accent, #ffffff)" opacity="0.88"/>
                <circle cx="50" cy="54" r="3.4" fill="#1c1917" stroke="#fffdf9" stroke-opacity="0.7" stroke-width="0.9"/>
            </g>
            <circle cx="50" cy="54" r="37" fill="url(#lsvgVinylSheen)" pointer-events="none"/>
            <path d="M25 38 A29 29 0 0 1 46 25" stroke="#ffffff" stroke-opacity="0.24" stroke-width="1.4" stroke-linecap="round"/>
            <circle cx="99" cy="23" r="8.2" fill="url(#lsvgChassisGrad)" stroke="var(--lsvg-ink)" stroke-opacity="0.42" stroke-width="1.2"/>
            <circle cx="99" cy="23" r="3.2" fill="var(--lsvg-ink)" fill-opacity="0.45"/>
            <g class="lsvg-tonearm">
                <path d="M99 23 L99 50 Q99 58 93 64 L85 70" stroke="var(--lsvg-ink)" stroke-opacity="0.4" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M99 23 L99 50 Q99 58 93 64 L85 70" stroke="url(#lsvgArmMetal)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
                <rect x="79.5" y="67.5" width="8.5" height="5" rx="2" transform="rotate(-38 83.75 70)" fill="var(--accent)" stroke="var(--lsvg-ink)" stroke-opacity="0.55" stroke-width="1"/>
                <circle cx="99" cy="23" r="2.2" fill="#ffffff" opacity="0.85"/>
            </g>
            <g class="lsvg-music-note lsvg-note-1" fill="var(--accent)">
                <path d="M77 45 V35.5 L83.5 34 V43.2" stroke="var(--accent)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
                <ellipse cx="75.4" cy="45.2" rx="2.2" ry="1.6"/>
                <ellipse cx="81.9" cy="43.5" rx="2.2" ry="1.6"/>
            </g>
            <g class="lsvg-music-note lsvg-note-2" fill="var(--lsvg-ink)">
                <path d="M64 31 V23 L68.5 22" stroke="var(--lsvg-ink)" stroke-opacity="0.72" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
                <ellipse cx="62.5" cy="31.3" rx="2" ry="1.45" opacity="0.75"/>
            </g>
        </svg>`;
    }

    function buildCdSkinSvg() {
        return `
        <svg class="lsvg-player-svg" viewBox="0 0 124 114" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
                <linearGradient id="lsvgAcrylicGrad" x1="16" y1="6" x2="108" y2="94" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="var(--lsvg-chassis-a)"/>
                    <stop offset="100%" stop-color="var(--lsvg-chassis-b)"/>
                </linearGradient>
                <linearGradient id="lsvgCdHoloA" x1="28" y1="14" x2="96" y2="82" gradientUnits="userSpaceOnUse">
                    <stop offset="0%"   stop-color="#f5f3ff"/>
                    <stop offset="22%"  stop-color="#fbcfe8"/>
                    <stop offset="46%"  stop-color="#bae6fd"/>
                    <stop offset="70%"  stop-color="#d9f99d"/>
                    <stop offset="88%"  stop-color="#fde68a"/>
                    <stop offset="100%" stop-color="#e0e7ff"/>
                </linearGradient>
                <linearGradient id="lsvgCdHoloB" x1="94" y1="16" x2="30" y2="80" gradientUnits="userSpaceOnUse">
                    <stop offset="0%"   stop-color="#ffffff" stop-opacity="0.72"/>
                    <stop offset="32%"  stop-color="#a5f3fc" stop-opacity="0.18"/>
                    <stop offset="50%"  stop-color="#ffffff" stop-opacity="0.82"/>
                    <stop offset="72%"  stop-color="#f9a8d4" stop-opacity="0.22"/>
                    <stop offset="100%" stop-color="#ffffff" stop-opacity="0.55"/>
                </linearGradient>
                <linearGradient id="lsvgCdGlassTop" x1="20" y1="10" x2="96" y2="86" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#ffffff" stop-opacity="0.45"/>
                    <stop offset="36%" stop-color="#ffffff" stop-opacity="0"/>
                    <stop offset="100%" stop-color="#ffffff" stop-opacity="0.18"/>
                </linearGradient>
            </defs>
            <g class="lsvg-cd-cord">
                <line x1="62" y1="90" x2="62" y2="104" stroke="var(--lsvg-ink)" stroke-opacity="0.48" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="58.5" y="101.5" width="7" height="7" rx="3.5" fill="var(--accent)" stroke="var(--lsvg-ink)" stroke-opacity="0.5" stroke-width="1"/>
            </g>
            <rect x="16" y="6" width="92" height="86" rx="18" fill="url(#lsvgAcrylicGrad)" stroke="var(--lsvg-ink)" stroke-opacity="0.34" stroke-width="var(--lsvg-stroke-w, 1.3)"/>
            <rect x="20" y="10" width="84" height="78" rx="14" stroke="#ffffff" stroke-opacity="0.42" stroke-width="0.9"/>
            <circle cx="24" cy="14" r="1.7" fill="var(--lsvg-ink)" fill-opacity="0.32"/>
            <circle cx="100" cy="14" r="1.7" fill="var(--lsvg-ink)" fill-opacity="0.32"/>
            <circle cx="24" cy="84" r="1.7" fill="var(--lsvg-ink)" fill-opacity="0.32"/>
            <circle cx="100" cy="84" r="1.7" fill="var(--lsvg-ink)" fill-opacity="0.32"/>
            <circle class="lsvg-vinyl-led" cx="95" cy="77" r="2.8" fill="var(--accent)"/>
            <g class="lsvg-cd-spin">
                <circle cx="62" cy="48" r="34.5" fill="url(#lsvgCdHoloA)" stroke="var(--lsvg-ink)" stroke-opacity="0.42" stroke-width="1.2"/>
                <circle cx="62" cy="48" r="34"   fill="url(#lsvgCdHoloB)"/>
                <path d="M62 48 L36 26 A34 34 0 0 1 56 14 Z" fill="#ffffff" fill-opacity="0.44"/>
                <path d="M62 48 L88 70 A34 34 0 0 1 68 82 Z" fill="#ffffff" fill-opacity="0.36"/>
                <path d="M62 48 L89 27 A34 34 0 0 1 95 45 Z" fill="#93c5fd" fill-opacity="0.28"/>
                <path d="M62 48 L35 69 A34 34 0 0 1 29 51 Z" fill="#f9a8d4" fill-opacity="0.28"/>
                <circle cx="62" cy="48" r="27" stroke="#ffffff" stroke-opacity="0.48" stroke-width="0.8" stroke-dasharray="14 10"/>
                <circle cx="62" cy="48" r="14.5" fill="#ffffff" fill-opacity="0.52" stroke="var(--lsvg-ink)" stroke-opacity="0.24" stroke-width="0.9"/>
                <circle cx="62" cy="48" r="9.2" fill="var(--accent)" stroke="#ffffff" stroke-opacity="0.8" stroke-width="1.1"/>
                <path d="M62 21 L63.2 24 L66.2 25.2 L63.2 26.4 L62 29.4 L60.8 26.4 L57.8 25.2 L60.8 24 Z" fill="#ffffff" opacity="0.92"/>
                <circle cx="62" cy="48" r="4.2" fill="#1f1d1b" fill-opacity="0.72" stroke="#ffffff" stroke-width="1"/>
            </g>
            <rect x="16" y="6" width="92" height="86" rx="18" fill="url(#lsvgCdGlassTop)" pointer-events="none"/>
            <path d="M29 18 Q44 12 62 12" stroke="#ffffff" stroke-opacity="0.65" stroke-width="1.4" stroke-linecap="round"/>
            <g class="lsvg-music-note lsvg-note-1" fill="var(--accent)">
                <path d="M97 34 L98.4 37.2 L101.6 38.6 L98.4 40 L97 43.2 L95.6 40 L92.4 38.6 L95.6 37.2 Z"/>
            </g>
            <g class="lsvg-music-note lsvg-note-2" fill="var(--lsvg-ink)">
                <path d="M26 30 V22 L31 20.8" stroke="var(--lsvg-ink)" stroke-opacity="0.7" stroke-width="1.35" stroke-linecap="round" fill="none"/>
                <ellipse cx="24.5" cy="30.2" rx="2" ry="1.45" opacity="0.72"/>
            </g>
        </svg>`;
    }

    function buildCassetteSkinSvg() {
        return `
        <svg class="lsvg-player-svg" viewBox="0 0 124 106" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
                <linearGradient id="lsvgTapeShell" x1="8" y1="14" x2="116" y2="92" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="var(--lsvg-chassis-a)"/>
                    <stop offset="100%" stop-color="var(--lsvg-chassis-b)"/>
                </linearGradient>
                <linearGradient id="lsvgTapeTint" x1="8" y1="14" x2="116" y2="92" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.22"/>
                    <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.08"/>
                </linearGradient>
            </defs>
            <rect x="7" y="15" width="110" height="74" rx="12" fill="url(#lsvgTapeShell)" stroke="var(--lsvg-ink)" stroke-opacity="0.46" stroke-width="var(--lsvg-stroke-w, 1.4)"/>
            <rect x="7" y="15" width="110" height="74" rx="12" fill="url(#lsvgTapeTint)"/>
            <circle cx="14.5" cy="22.5" r="2" fill="var(--lsvg-ink)" fill-opacity="0.34"/>
            <circle cx="109.5" cy="22.5" r="2" fill="var(--lsvg-ink)" fill-opacity="0.34"/>
            <circle cx="14.5" cy="81.5" r="2" fill="var(--lsvg-ink)" fill-opacity="0.34"/>
            <circle cx="109.5" cy="81.5" r="2" fill="var(--lsvg-ink)" fill-opacity="0.34"/>
            <rect x="16" y="22" width="92" height="50" rx="6" fill="#fffaf2" fill-opacity="0.9" stroke="var(--lsvg-ink)" stroke-opacity="0.28" stroke-width="1"/>
            <path d="M16 28 C16 24.7 18.7 22 22 22 H102 C105.3 22 108 24.7 108 28 V32 H16 Z" fill="var(--accent)" opacity="0.88"/>
            <text x="23" y="29.4" fill="var(--text-on-accent, #ffffff)" font-size="6.2" font-weight="700" font-family="-apple-system, BlinkMacSystemFont, sans-serif" letter-spacing="0.8">SIDE A · CLOUDRIFT</text>
            <circle class="lsvg-vinyl-led" cx="101" cy="27" r="2.2" fill="#ffffff"/>
            <line x1="22" y1="38" x2="102" y2="38" stroke="#c8bfb2" stroke-width="0.7" stroke-dasharray="2 2"/>
            <rect x="25" y="43" width="74" height="26" rx="13" fill="#23201e" fill-opacity="0.86" stroke="var(--lsvg-ink)" stroke-opacity="0.35" stroke-width="1"/>
            <rect x="44" y="48.5" width="36" height="15" rx="3" fill="#3a332d" opacity="0.78"/>
            <line x1="50" y1="53" x2="74" y2="53" stroke="#ffffff" stroke-opacity="0.16" stroke-width="1"/>
            <line x1="50" y1="59" x2="74" y2="59" stroke="#ffffff" stroke-opacity="0.14" stroke-width="1"/>
            <g class="lsvg-reel-left">
                <circle cx="42" cy="56" r="10.2" fill="#171514" stroke="var(--accent)" stroke-opacity="0.45" stroke-width="1.2"/>
                <circle cx="42" cy="56" r="6.2"  fill="#fffdf8" stroke="#3a332d" stroke-width="0.9"/>
                <path d="M42 49.8 V52.5 M42 59.5 V62.2 M35.8 56 H38.5 M45.5 56 H48.2 M37.6 51.6 L39.5 53.5 M44.5 58.5 L46.4 60.4" stroke="#292524" stroke-width="1.4" stroke-linecap="round"/>
                <circle cx="42" cy="56" r="2.2" fill="#292524"/>
            </g>
            <g class="lsvg-reel-right">
                <circle cx="82" cy="56" r="10.2" fill="#171514" stroke="var(--accent)" stroke-opacity="0.45" stroke-width="1.2"/>
                <circle cx="82" cy="56" r="6.2"  fill="#fffdf8" stroke="#3a332d" stroke-width="0.9"/>
                <path d="M82 49.8 V52.5 M82 59.5 V62.2 M75.8 56 H78.5 M85.5 56 H88.2 M77.6 51.6 L79.5 53.5 M84.5 58.5 L86.4 60.4" stroke="#292524" stroke-width="1.4" stroke-linecap="round"/>
                <circle cx="82" cy="56" r="2.2" fill="#292524"/>
            </g>
            <path d="M26 89 L32 76.5 H92 L98 89 Z" fill="var(--lsvg-chassis-b)" stroke="var(--lsvg-ink)" stroke-opacity="0.38" stroke-width="1.15" stroke-linejoin="round"/>
            <circle cx="41" cy="83.5" r="2.2" fill="var(--lsvg-ink)" fill-opacity="0.42"/>
            <circle cx="83" cy="83.5" r="2.2" fill="var(--lsvg-ink)" fill-opacity="0.42"/>
            <rect x="57" y="81.5" width="10" height="4" rx="2" fill="var(--lsvg-ink)" fill-opacity="0.28"/>
            <g class="lsvg-music-note lsvg-note-1" fill="var(--accent)">
                <path d="M96 22 V13.5 L102 12 V20" stroke="var(--accent)" stroke-width="1.4" stroke-linecap="round" fill="none"/>
                <ellipse cx="94.5" cy="22.2" rx="2" ry="1.45"/>
                <ellipse cx="100.5" cy="20.3" rx="2" ry="1.45"/>
            </g>
            <g class="lsvg-music-note lsvg-note-2" fill="var(--lsvg-ink)">
                <path d="M28 19 L29.2 21.8 L32 23 L29.2 24.2 L28 27 L26.8 24.2 L24 23 L26.8 21.8 Z" opacity="0.72"/>
            </g>
        </svg>`;
    }

    function buildIpodSkinSvg() {
        return `
        <svg class="lsvg-player-svg" viewBox="0 0 124 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
                <linearGradient id="lsvgIpodBody" x1="31" y1="4" x2="93" y2="104" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="var(--lsvg-chassis-a)"/>
                    <stop offset="100%" stop-color="var(--lsvg-chassis-b)"/>
                </linearGradient>
                <linearGradient id="lsvgIpodScreenGlow" x1="37" y1="12" x2="87" y2="48" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#ffffff" stop-opacity="0.22"/>
                    <stop offset="45%" stop-color="#ffffff" stop-opacity="0"/>
                    <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.16"/>
                </linearGradient>
            </defs>
            <rect x="30" y="5" width="64" height="99" rx="13" fill="url(#lsvgIpodBody)" stroke="var(--lsvg-ink)" stroke-opacity="0.42" stroke-width="var(--lsvg-stroke-w, 1.35)"/>
            <rect x="32.5" y="7.5" width="59" height="94" rx="10.5" stroke="#ffffff" stroke-opacity="0.45" stroke-width="0.9"/>
            <rect x="37" y="12" width="50" height="36" rx="5.5" fill="var(--lsvg-ipod-screen)" stroke="var(--lsvg-ink)" stroke-opacity="0.4" stroke-width="1"/>
            <rect x="37" y="12" width="50" height="36" rx="5.5" fill="url(#lsvgIpodScreenGlow)"/>
            <path class="lsvg-ipod-play-icon" d="M41.5 16.5 L45 18.6 L41.5 20.7 Z" fill="var(--accent)"/>
            <rect x="75.5" y="16.8" width="7.2" height="3.8" rx="1" stroke="#cbd5e1" stroke-opacity="0.7" stroke-width="0.8"/>
            <rect x="76.8" y="17.8" width="4.4" height="1.8" rx="0.4" fill="#86efac"/>
            <line x1="39" y1="22.8" x2="85" y2="22.8" stroke="#ffffff" stroke-opacity="0.14" stroke-width="0.8"/>
            <rect class="lsvg-eq-bar lsvg-eq-1" x="43.3" y="27" width="3.4" height="16" rx="1.6" fill="var(--accent)"/>
            <rect class="lsvg-eq-bar lsvg-eq-2" x="48.8" y="27" width="3.4" height="16" rx="1.6" fill="#fde68a"/>
            <rect class="lsvg-eq-bar lsvg-eq-3" x="54.3" y="27" width="3.4" height="16" rx="1.6" fill="var(--accent)"/>
            <rect class="lsvg-eq-bar lsvg-eq-4" x="59.8" y="27" width="3.4" height="16" rx="1.6" fill="#f9a8d4"/>
            <rect class="lsvg-eq-bar lsvg-eq-5" x="65.3" y="27" width="3.4" height="16" rx="1.6" fill="var(--accent)"/>
            <rect class="lsvg-eq-bar lsvg-eq-6" x="70.8" y="27" width="3.4" height="16" rx="1.6" fill="#93c5fd"/>
            <rect class="lsvg-eq-bar lsvg-eq-7" x="76.3" y="27" width="3.4" height="16" rx="1.6" fill="var(--accent)"/>
            <circle cx="62" cy="76" r="21.5" fill="var(--lsvg-ipod-wheel)" stroke="var(--lsvg-ink)" stroke-opacity="0.32" stroke-width="1.1"/>
            <text x="62" y="61.5" text-anchor="middle" fill="var(--lsvg-ink)" fill-opacity="0.58" font-size="4.8" font-weight="700" font-family="-apple-system, sans-serif">MENU</text>
            <path d="M46.5 74.2 L44.2 76 L46.5 77.8 M49 74.2 L46.7 76 L49 77.8" stroke="var(--lsvg-ink)" stroke-opacity="0.55" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M75.5 74.2 L77.8 76 L75.5 77.8 M78 74.2 L80.3 76 L78 77.8" stroke="var(--lsvg-ink)" stroke-opacity="0.55" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M59.2 91 L61.8 92.5 L59.2 94 Z M63.4 91 V94 M65.2 91 V94" fill="var(--lsvg-ink)" fill-opacity="0.55" stroke="var(--lsvg-ink)" stroke-opacity="0.55" stroke-width="0.9" stroke-linecap="round"/>
            <circle cx="62" cy="76" r="8.2" fill="var(--accent)" stroke="#ffffff" stroke-opacity="0.65" stroke-width="1.1"/>
            <circle class="lsvg-vinyl-led" cx="62" cy="76" r="3.2" fill="var(--text-on-accent, #ffffff)"/>
            <g class="lsvg-music-note lsvg-note-1" fill="var(--accent)">
                <path d="M101 38 V29.5 L107 28 V36.2" stroke="var(--accent)" stroke-width="1.4" stroke-linecap="round" fill="none"/>
                <ellipse cx="99.5" cy="38.2" rx="2.1" ry="1.5"/>
                <ellipse cx="105.5" cy="36.4" rx="2.1" ry="1.5"/>
            </g>
            <g class="lsvg-music-note lsvg-note-2" fill="var(--lsvg-ink)">
                <path d="M21 32 V24 L25.5 23" stroke="var(--lsvg-ink)" stroke-opacity="0.72" stroke-width="1.35" stroke-linecap="round" fill="none"/>
                <ellipse cx="19.5" cy="32.2" rx="2" ry="1.4" opacity="0.72"/>
            </g>
        </svg>`;
    }

    function buildPixelSkinSvg() {
        return `
        <svg class="lsvg-player-svg" viewBox="0 0 124 110" fill="none" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="8"  y="12" width="108" height="86" fill="#ffffff"/>
            <rect x="12" y="8"  width="100" height="94" fill="#ffffff"/>
            <rect x="12" y="12" width="100" height="86" fill="#2b2628"/>
            <rect x="16" y="16" width="92" height="78" fill="#ece8e4"/>
            <rect x="16" y="16" width="92" height="4"  fill="#ffffff"/>
            <rect x="16" y="90" width="92" height="4"  fill="#cfc8c2"/>
            <rect class="lsvg-vinyl-led" x="20" y="82" width="6" height="6" fill="var(--accent)"/>
            <rect x="92" y="70" width="10" height="18" fill="#2b2628"/>
            <rect x="94" y="72" width="6"  height="14" fill="#cfc8c2"/>
            <rect x="94" y="78" width="6"  height="4"  fill="var(--accent)"/>
            <g class="lsvg-pixel-spin">
                <rect x="30" y="24" width="44" height="60" fill="#231f20"/>
                <rect x="24" y="30" width="56" height="48" fill="#231f20"/>
                <rect x="22" y="38" width="60" height="32" fill="#231f20"/>
                <rect x="38" y="22" width="28" height="64" fill="#231f20"/>
                <rect x="30" y="34" width="4" height="4" fill="#6b6468"/>
                <rect x="34" y="30" width="6" height="4" fill="#6b6468"/>
                <rect x="64" y="74" width="6" height="4" fill="#524c50"/>
                <rect x="70" y="70" width="4" height="4" fill="#524c50"/>
                <rect x="42" y="44" width="20" height="20" fill="var(--accent)"/>
                <rect x="46" y="40" width="12" height="28" fill="var(--accent)"/>
                <rect x="40" y="46" width="24" height="16" fill="var(--accent)"/>
                <rect x="46" y="44" width="4"  height="4"  fill="#ffffff"/>
                <rect x="50" y="52" width="4"  height="4"  fill="#231f20"/>
            </g>
            <rect x="90" y="20" width="12" height="12" fill="#2b2628"/>
            <rect x="92" y="22" width="8"  height="8"  fill="#b8b0aa"/>
            <g class="lsvg-pixel-arm">
                <rect x="94" y="26" width="4" height="24" fill="#2b2628"/>
                <rect x="90" y="48" width="6" height="6"  fill="#2b2628"/>
                <rect x="86" y="52" width="6" height="6"  fill="#2b2628"/>
                <rect x="80" y="56" width="8" height="8"  fill="var(--accent)"/>
                <rect x="82" y="58" width="4" height="4"  fill="#ffffff"/>
            </g>
            <g class="lsvg-music-note lsvg-note-1">
                <rect x="76" y="28" width="10" height="3" fill="var(--accent)"/>
                <rect x="76" y="31" width="3"  height="9" fill="var(--accent)"/>
                <rect x="83" y="31" width="3"  height="8" fill="var(--accent)"/>
                <rect x="73" y="38" width="6"  height="5" fill="var(--accent)"/>
                <rect x="80" y="37" width="6"  height="5" fill="var(--accent)"/>
            </g>
            <g class="lsvg-music-note lsvg-note-2">
                <rect x="20" y="24" width="4" height="12" fill="#fbbf24"/>
                <rect x="16" y="28" width="12" height="4" fill="#fbbf24"/>
            </g>
        </svg>`;
    }

    function buildPlayerSkinSvg(skinId) {
        if (skinId === 'cd')       return buildCdSkinSvg();
        if (skinId === 'cassette') return buildCassetteSkinSvg();
        if (skinId === 'ipod')     return buildIpodSkinSvg();
        if (skinId === 'pixel')    return buildPixelSkinSvg();
        return buildVinylSkinSvg();
    }

    function toggleSkinPopover(forceState) {
        skinMenuOpen = typeof forceState === 'boolean' ? forceState : !skinMenuOpen;
        document.getElementById('lsvgSkinPopover')?.classList.toggle('open', skinMenuOpen);
        document.getElementById('lsvgSkinTrigger')?.classList.toggle('open', skinMenuOpen);
    }

    function mountSkinQuickSwitcher() {
        const card = document.querySelector('.vinyl-card');
        if (!card) return;
        let trigger = document.getElementById('lsvgSkinTrigger');
        let pop = document.getElementById('lsvgSkinPopover');

        if (!trigger) {
            trigger = document.createElement('button');
            trigger.type = 'button';
            trigger.id = 'lsvgSkinTrigger';
            trigger.className = 'lsvg-skin-trigger';
            trigger.title = '切换播放器皮肤（5 套矢量皮肤）';
            trigger.addEventListener('click', (e) => { e.stopPropagation(); toggleSkinPopover(); });
            card.appendChild(trigger);
        }

        if (!pop) {
            pop = document.createElement('div');
            pop.id = 'lsvgSkinPopover';
            pop.className = 'lsvg-skin-popover';
            pop.addEventListener('click', (e) => e.stopPropagation());
            pop.innerHTML = PLAYER_SKINS.map(s => `
                <button type="button" class="lsvg-skin-chip" data-lsvg-quick-skin="${s.id}" title="${s.name}">
                    <span>${s.icon}</span><span>${s.short}</span>
                </button>
            `).join('');
            pop.querySelectorAll('[data-lsvg-quick-skin]').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    setPlayerSkin(btn.dataset.lsvgQuickSkin, true);
                    toggleSkinPopover(false);
                });
            });
            card.appendChild(pop);
            document.addEventListener('click', () => { if (skinMenuOpen) toggleSkinPopover(false); });
        }

        trigger.classList.toggle('hidden', !cfg.vinyl);
        trigger.textContent = getSkinMeta(cfg.playerSkin).icon;
        pop.querySelectorAll('[data-lsvg-quick-skin]').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lsvgQuickSkin === cfg.playerSkin);
        });
        if (!cfg.vinyl) toggleSkinPopover(false);
    }

    function setPlayerSkin(skinId, withAnim = true) {
        if (!PLAYER_SKINS.some(s => s.id === skinId)) return;
        cfg.playerSkin = skinId;
        cfg.vinyl = true;
        saveCfg();
        syncSurfaceTokens();
        mountTurntable(true);
        if (withAnim) {
            const disc = document.getElementById('vinylDisc');
            if (disc) {
                disc.classList.remove('lsvg-skin-pop');
                void disc.offsetWidth;
                disc.classList.add('lsvg-skin-pop');
            }
            const toast = document.getElementById('musicToast');
            const meta = getSkinMeta(skinId);
            if (toast) toast.textContent = `${meta.icon} 已换上「${meta.name}」`;
        }
        syncPanelControls();
    }

    function mountTurntable(forceRebuild = false) {
        const disc = document.getElementById('vinylDisc');
        if (!disc) return;
        if (!cfg.vinyl) {
            disc.classList.remove('lsvg-vinyl-upgraded');
            delete disc.dataset.lsvgSkin;
            const existing = disc.querySelector('.lsvg-player-svg');
            if (existing) existing.remove();
            mountSkinQuickSwitcher();
            return;
        }
        disc.classList.add('lsvg-vinyl-upgraded');
        if (forceRebuild || disc.dataset.lsvgSkin !== cfg.playerSkin || !disc.querySelector('.lsvg-player-svg')) {
            disc.dataset.lsvgSkin = cfg.playerSkin;
            disc.innerHTML = buildPlayerSkinSvg(cfg.playerSkin);
        }
        const player = document.getElementById('audioPlayer');
        if (player && !player.dataset.lsvgBound) {
            player.dataset.lsvgBound = '1';
            player.addEventListener('play', () => disc.classList.add('playing'));
            player.addEventListener('pause', () => disc.classList.remove('playing'));
            player.addEventListener('ended', () => disc.classList.remove('playing'));
        }
        if (player && !player.paused) disc.classList.add('playing');
        mountSkinQuickSwitcher();
    }

    // =========================================================================
    // 4. ☕ 书桌活体小托盘（6 款饮品杯 + 进度环 + 全站夜间模式小台灯）
    // =========================================================================
    function buildDrinkDetailSvg(meta) {
        if (meta.detail === 'boba') {
            return `
                <circle cx="15.5" cy="28.5" r="1.1" fill="#4a3121" opacity="0.75"/>
                <circle cx="19"   cy="29"   r="1.1" fill="#4a3121" opacity="0.75"/>
                <circle cx="22.3" cy="28.3" r="1.1" fill="#4a3121" opacity="0.75"/>
                <path d="M21 17 L23.5 11.2" stroke="var(--accent)" stroke-width="1.7" stroke-linecap="round" opacity="0.85"/>
            `;
        }
        if (meta.detail === 'ice') {
            return `
                <rect x="14.5" y="19.5" width="4.2" height="4.2" rx="1" transform="rotate(-12 16.6 21.6)" fill="#ffffff" fill-opacity="0.58" stroke="#ffffff" stroke-width="0.7"/>
                <rect x="19.8" y="20.6" width="3.8" height="3.8" rx="0.9" transform="rotate(14 21.7 22.5)" fill="#ffffff" fill-opacity="0.48" stroke="#ffffff" stroke-width="0.7"/>
            `;
        }
        if (meta.detail === 'heart') {
            return `<path d="M19 25.4 C17 23.8 16.2 22.7 17.2 21.8 C17.9 21.2 18.7 21.6 19 22.2 C19.3 21.6 20.1 21.2 20.8 21.8 C21.8 22.7 21 23.8 19 25.4 Z" fill="#fffaf3" opacity="0.85"/>`;
        }
        if (meta.detail === 'leaf') {
            return `<path d="M17.2 24.8 Q19 21.4 21.6 22.4 Q20 25.4 17.2 24.8 Z" fill="#fffdf8" opacity="0.72"/>`;
        }
        return `<ellipse cx="19" cy="20.5" rx="5.2" ry="1.4" fill="#ffffff" opacity="0.52"/>`;
    }

    function buildCupSvg(drinkId) {
        const meta = getDrinkMeta(drinkId);
        const steamSvg = meta.iced
            ? `
                <circle class="lsvg-steam-path lsvg-steam-1" cx="15.5" cy="14" r="1.15" fill="var(--lsvg-steam)"/>
                <circle class="lsvg-steam-path lsvg-steam-2" cx="19.5" cy="12.5" r="0.95" fill="var(--lsvg-steam)"/>
                <circle class="lsvg-steam-path lsvg-steam-3" cx="22.8" cy="14.2" r="1.05" fill="var(--lsvg-steam)"/>
              `
            : `
                <path class="lsvg-steam-path lsvg-steam-1" d="M15.2 15.2 Q14.2 12.8 15.5 10.6" stroke="var(--lsvg-steam)" stroke-width="1.25" stroke-linecap="round"/>
                <path class="lsvg-steam-path lsvg-steam-2" d="M19.0 14.5 Q20.1 11.9 18.8 9.5"  stroke="var(--lsvg-steam)" stroke-width="1.35" stroke-linecap="round"/>
                <path class="lsvg-steam-path lsvg-steam-3" d="M22.8 15.2 Q21.8 12.8 23.0 10.7" stroke="var(--lsvg-steam)" stroke-width="1.2"  stroke-linecap="round"/>
              `;

        return `
        <svg viewBox="0 0 38 38" width="38" height="38" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="19" cy="19" r="17" stroke="var(--card-border)" stroke-width="1.35" opacity="0.65"/>
            <circle class="lsvg-ring-fg" id="lsvgFocusRing" cx="19" cy="19" r="17"
                    stroke="var(--accent)" stroke-width="2" stroke-linecap="round"
                    stroke-dasharray="106.81" stroke-dashoffset="106.81"
                    transform="rotate(-90 19 19)"/>
            ${steamSvg}
            <path d="M25.4 20.4 H27.2 C28.9 20.4 29.8 21.6 29.8 23.2 C29.8 24.9 28.8 26.2 27.1 26.2 H25.1"
                  stroke="var(--lsvg-ink)" stroke-width="var(--lsvg-stroke-w, 1.35)" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M12.2 18.4 H25.8 L24.9 27.2 C24.6 29.4 23.0 30.8 20.8 30.8 H17.2 C15.0 30.8 13.4 29.4 13.1 27.2 Z"
                  fill="${meta.cup}" stroke="var(--lsvg-ink)" stroke-width="var(--lsvg-stroke-w, 1.35)" stroke-linejoin="round"/>
            <path d="M13.3 20.2 H24.7 L24.0 26.8 C23.8 28.4 22.5 29.5 20.8 29.5 H17.2 C15.5 29.5 14.2 28.4 14.0 26.8 Z"
                  fill="${meta.liquid}" opacity="0.92"/>
            <ellipse cx="19" cy="19.6" rx="5.8" ry="1.45" fill="${meta.foam}" opacity="0.92"/>
            ${buildDrinkDetailSvg(meta)}
            <path d="M14.3 21.5 L14.7 26.6" stroke="#ffffff" stroke-opacity="0.55" stroke-width="1.15" stroke-linecap="round"/>
        </svg>`;
    }

    function buildLampSvg() {
        return `
        <svg viewBox="0 0 38 38" width="38" height="38" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
                <radialGradient id="lsvgLampConeGrad" cx="50%" cy="18%" r="74%">
                    <stop offset="0%" stop-color="#ffe8a3" stop-opacity="0.95"/>
                    <stop offset="55%" stop-color="#fbbf24" stop-opacity="0.38"/>
                    <stop offset="100%" stop-color="#fbbf24" stop-opacity="0"/>
                </radialGradient>
            </defs>
            <!-- 夜间模式开启时的暖光束 -->
            <path class="lsvg-lamp-glow" d="M12 18.5 H26 L33 33.5 H5 Z" fill="url(#lsvgLampConeGrad)"/>
            <g class="lsvg-lamp-rays" stroke="#fbbf24" stroke-width="1.15" stroke-linecap="round">
                <line x1="11.2" y1="22.5" x2="9.0"  y2="25.5"/>
                <line x1="26.8" y1="22.5" x2="29.0" y2="25.5"/>
                <line x1="19"   y1="23.2" x2="19"   y2="26.4"/>
            </g>
            <!-- 台灯支架与底座 -->
            <path d="M19 18.5 V30.2" stroke="var(--lsvg-ink)" stroke-width="var(--lsvg-stroke-w, 1.4)" stroke-linecap="round"/>
            <path d="M13.5 30.8 H24.5" stroke="var(--lsvg-ink)" stroke-width="1.7" stroke-linecap="round"/>
            <!-- 拉绳小吊坠 -->
            <path d="M22.5 18.5 V22.6" stroke="var(--lsvg-ink)" stroke-opacity="0.65" stroke-width="1" stroke-linecap="round"/>
            <circle cx="22.5" cy="23.4" r="1.3" fill="#fbbf24"/>
            <!-- 极简圆拱灯罩（日间素雅、夜间透出暖琥珀光） -->
            <path d="M11 18.5 C11 12.6 14.4 9.5 19 9.5 C23.6 9.5 27 12.6 27 18.5 Z"
                  fill="var(--lsvg-chassis-a)" stroke="var(--lsvg-ink)" stroke-width="var(--lsvg-stroke-w, 1.35)" stroke-linejoin="round"/>
            <path class="lsvg-lamp-shade-lit" d="M11.6 18.2 C11.6 13.0 14.8 10.1 19 10.1 C23.2 10.1 26.4 13.0 26.4 18.2 Z"
                  fill="#fde68a" fill-opacity="0.72"/>
            <path d="M14.2 12.8 A6.2 6.2 0 0 1 18.6 11.2" stroke="#ffffff" stroke-opacity="0.78" stroke-width="1.2" stroke-linecap="round"/>
            <ellipse class="lsvg-lamp-glow" cx="19" cy="18.6" rx="4.2" ry="1.6" fill="#fef3c7"/>
        </svg>`;
    }

    function flashDockLabel(text) {
        const lbl = document.getElementById('lsvgDockLabel');
        if (!lbl) return;
        lbl.textContent = text;
        clearTimeout(dockHintTimer);
        dockHintTimer = setTimeout(() => {
            dockHintTimer = null;
            updateDockRuntimeState();
        }, 2200);
    }

    function mountDeskDock() {
        const dash = document.getElementById('focusDashboard');
        const label = document.getElementById('timerStatusLabel');
        if (!dash || !label) return;

        let dock = document.getElementById('lsvgDeskDock');
        if (!dock) {
            dock = document.createElement('div');
            dock.id = 'lsvgDeskDock';
            dock.className = 'lsvg-desk-dock';
            dock.innerHTML = `
                <button type="button" class="lsvg-dock-btn lsvg-cup-btn" id="lsvgCupBtn" title="点击切换自习室饮品"></button>
                <span class="lsvg-dock-divider"></span>
                <button type="button" class="lsvg-dock-btn lsvg-lamp-btn" id="lsvgLampBtn" title="点击切换全站夜间护眼模式"></button>
                <span class="lsvg-dock-label" id="lsvgDockLabel"></span>
            `;
            dash.insertBefore(dock, label);

            document.getElementById('lsvgCupBtn').addEventListener('click', () => cycleDrink());
            document.getElementById('lsvgLampBtn').addEventListener('click', () => toggleNightMode());
        }

        dock.classList.toggle('hidden', !cfg.deskDock);
        const cupBtn = document.getElementById('lsvgCupBtn');
        const lampBtn = document.getElementById('lsvgLampBtn');
        if (cupBtn) cupBtn.innerHTML = buildCupSvg(cfg.drink);
        if (lampBtn) {
            lampBtn.innerHTML = buildLampSvg();
            lampBtn.setAttribute('data-night', cfg.nightMode ? '1' : '0');
        }
        ensureRoomLampAura();
        updateDockRuntimeState();
    }

    function cycleDrink(targetId = null) {
        if (targetId && DRINKS.some(d => d.id === targetId)) {
            cfg.drink = targetId;
        } else {
            const idx = DRINKS.findIndex(d => d.id === cfg.drink);
            cfg.drink = DRINKS[(idx + 1) % DRINKS.length].id;
        }
        saveCfg();
        const cupBtn = document.getElementById('lsvgCupBtn');
        if (cupBtn) {
            cupBtn.innerHTML = buildCupSvg(cfg.drink);
            cupBtn.classList.remove('pop');
            void cupBtn.offsetWidth;
            cupBtn.classList.add('pop');
        }
        lastProgressRatio = -1;
        updateDockRuntimeState();
        const meta = getDrinkMeta(cfg.drink);
        flashDockLabel(`${meta.icon} ${meta.name}`);
        syncPanelControls();
    }

    function readTimerRuntime() {
        let focusing = false, active = false, paused = false, total = 1500, remain = 1500;
        try {
            if (typeof isFocusing !== 'undefined') focusing = Boolean(isFocusing);
            if (typeof sessionActive !== 'undefined') active = Boolean(sessionActive);
            if (typeof isPaused !== 'undefined') paused = Boolean(isPaused);
            if (typeof totalSeconds !== 'undefined' && totalSeconds > 0) total = totalSeconds;
            if (typeof remainingSeconds !== 'undefined') remain = Math.max(0, remainingSeconds);
        } catch {}
        return { focusing, active, paused, total, remain };
    }

    function updateDockRuntimeState() {
        const dock = document.getElementById('lsvgDeskDock');
        if (!dock || !cfg.deskDock) return;
        const { focusing, active, paused, total, remain } = readTimerRuntime();
        dock.classList.toggle('focusing', focusing);
        dock.classList.toggle('session-on', active);

        const ring = document.getElementById('lsvgFocusRing');
        if (ring) {
            const C = 106.81;
            const ratio = active ? Math.max(0, Math.min(1, 1 - remain / Math.max(1, total))) : 0;
            if (Math.abs(ratio - lastProgressRatio) > 0.002) {
                lastProgressRatio = ratio;
                ring.style.strokeDashoffset = String((C * (1 - ratio)).toFixed(2));
            }
        }

        if (!dockHintTimer) {
            const lbl = document.getElementById('lsvgDockLabel');
            if (lbl) {
                const meta = getDrinkMeta(cfg.drink);
                const nightTag = cfg.nightMode ? ' · 夜间' : '';
                if (focusing) {
                    const pct = Math.round(Math.max(0, Math.min(100, (1 - remain / Math.max(1, total)) * 100)));
                    lbl.textContent = `${meta.name} · ${pct}%`;
                } else if (paused) {
                    lbl.textContent = `${meta.name} · 小憩中`;
                } else {
                    lbl.textContent = `${meta.name}${nightTag}`;
                }
            }
        }
    }

    // =========================================================================
    // 5. 🔖 书页外框「上竖式金属夹书签」（5 套精致款式 · 0 遮挡正文 · 现场可换款）
    // =========================================================================
    function buildMoonBookmarkSvg() {
        return `
        <svg viewBox="0 0 44 46" width="44" height="46" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
                <linearGradient id="lsvgBrassGold" x1="8" y1="4" x2="36" y2="42" gradientUnits="userSpaceOnUse">
                    <stop offset="0%"   stop-color="#fef3c7"/>
                    <stop offset="38%"  stop-color="#eab308"/>
                    <stop offset="76%"  stop-color="#ca8a04"/>
                    <stop offset="100%" stop-color="#fef08a"/>
                </linearGradient>
            </defs>
            <!-- 夹入书页顶框的细金属卡脚（仅占顶边 9px，绝不挡正文） -->
            <path d="M18.5 31 V40.5 C18.5 42.4 20 43.8 22 43.8 C24 43.8 25.5 42.4 25.5 40.5 V31"
                  stroke="url(#lsvgBrassGold)" stroke-width="2.1" stroke-linecap="round"/>
            <path d="M22 28 V38.5" stroke="url(#lsvgBrassGold)" stroke-width="1.6" stroke-linecap="round"/>
            <!-- 往上竖起的星月金属头 -->
            <g class="lsvg-clip-charm">
                <!-- 鎏金弯月 -->
                <path d="M26.5 6.5 C19.5 6.8 14.5 12.2 14.8 19 C15.1 25.4 20.6 29.8 27.2 28.8 C22.5 27.8 19.6 23.8 19.8 18.8 C20 13.8 22.8 9.2 26.5 6.5 Z"
                      fill="url(#lsvgBrassGold)" stroke="#92400e" stroke-opacity="0.45" stroke-width="0.85" stroke-linejoin="round"/>
                <!-- 垂挂小星芒 -->
                <line x1="27.2" y1="12.5" x2="27.2" y2="16.5" stroke="#fde68a" stroke-width="0.9"/>
                <path class="lsvg-clip-mark-glow" d="M27.2 15.2 L28.4 18.4 L31.6 19.6 L28.4 20.8 L27.2 24 L26 20.8 L22.8 19.6 L26 18.4 Z"
                      fill="#fef9c3" stroke="#b45309" stroke-opacity="0.35" stroke-width="0.6"/>
                <circle cx="15" cy="9.5" r="1.2" fill="#fef3c7" class="lsvg-clip-mark-glow"/>
            </g>
        </svg>`;
    }

    function buildGinkgoBookmarkSvg() {
        return `
        <svg viewBox="0 0 44 46" width="44" height="46" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
                <linearGradient id="lsvgGinkgoGold" x1="8" y1="5" x2="36" y2="38" gradientUnits="userSpaceOnUse">
                    <stop offset="0%"   stop-color="#fef9c3"/>
                    <stop offset="45%"  stop-color="#f59e0b"/>
                    <stop offset="100%" stop-color="#b45309"/>
                </linearGradient>
            </defs>
            <!-- 细长黄铜卡脚 -->
            <path d="M19 32 V40.5 C19 42.3 20.3 43.6 22 43.6 C23.7 43.6 25 42.3 25 40.5 V32"
                  stroke="url(#lsvgGinkgoGold)" stroke-width="2" stroke-linecap="round"/>
            <!-- 往上舒展的银杏叶 -->
            <g class="lsvg-clip-charm">
                <path d="M22 33 V25" stroke="url(#lsvgGinkgoGold)" stroke-width="2" stroke-linecap="round"/>
                <path d="M22 26 C15 24 8.5 18.5 9.5 11.2 C12.5 8.5 17 8 20.5 11.2 L22 15.2 L23.5 11.2 C27 8 31.5 8.5 34.5 11.2 C35.5 18.5 29 24 22 26 Z"
                      fill="url(#lsvgGinkgoGold)" fill-opacity="0.92" stroke="#92400e" stroke-opacity="0.52" stroke-width="1" stroke-linejoin="round"/>
                <!-- 细腻叶脉 -->
                <path d="M22 24.5 L15 13.5 M22 24.5 L18.5 12 M22 24.5 L25.5 12 M22 24.5 L29 13.5"
                      stroke="#fffbeb" stroke-opacity="0.62" stroke-width="0.85" stroke-linecap="round"/>
                <!-- 茎底小珍珠点缀 -->
                <circle class="lsvg-clip-mark-glow" cx="22" cy="27.2" r="2.2" fill="#fffdf8" stroke="#d97706" stroke-width="0.7"/>
            </g>
        </svg>`;
    }

    function buildCatClipBookmarkSvg() {
        return `
        <svg viewBox="0 0 44 46" width="44" height="46" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
                <linearGradient id="lsvgSilverWire" x1="8" y1="6" x2="36" y2="42" gradientUnits="userSpaceOnUse">
                    <stop offset="0%"   stop-color="#ffffff"/>
                    <stop offset="48%"  stop-color="#d4d4d8"/>
                    <stop offset="100%" stop-color="#71717a"/>
                </linearGradient>
            </defs>
            <!-- 夹入书框的拉丝银回形针底脚 -->
            <path d="M16.5 31 V40.2 C16.5 42.3 18.2 43.8 20.3 43.8 H23.7 C25.8 43.8 27.5 42.3 27.5 40.2 V31"
                  stroke="url(#lsvgSilverWire)" stroke-width="2.2" stroke-linecap="round"/>
            <!-- 探出书框顶部的极简金属猫猫头 -->
            <g class="lsvg-clip-charm">
                <path d="M12.5 31 V14.5 C12.5 11.2 14.5 9.8 16.4 11.6 L19 14.2 H25 L27.6 11.6 C29.5 9.8 31.5 11.2 31.5 14.5 V31"
                      fill="var(--lsvg-chassis-a)" fill-opacity="0.78" stroke="url(#lsvgSilverWire)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
                <!-- 小猫五官（点亮态微暖） -->
                <circle cx="18.2" cy="21.5" r="1.35" fill="var(--lsvg-ink)"/>
                <circle cx="25.8" cy="21.5" r="1.35" fill="var(--lsvg-ink)"/>
                <path d="M20.5 24.4 Q22 25.8 23.5 24.4" stroke="var(--accent)" stroke-width="1.35" stroke-linecap="round"/>
                <path class="lsvg-clip-mark-glow" d="M14.5 22.8 H11 M14.5 25 H11.5 M29.5 22.8 H33 M29.5 25 H32.5"
                      stroke="url(#lsvgSilverWire)" stroke-width="1.15" stroke-linecap="round"/>
            </g>
        </svg>`;
    }

    function buildButterflyBookmarkSvg() {
        return `
        <svg viewBox="0 0 44 46" width="44" height="46" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
                <linearGradient id="lsvgWingMetal" x1="8" y1="6" x2="36" y2="42" gradientUnits="userSpaceOnUse">
                    <stop offset="0%"   stop-color="#fef3c7"/>
                    <stop offset="50%"  stop-color="#e5e7eb"/>
                    <stop offset="100%" stop-color="#f59e0b"/>
                </linearGradient>
            </defs>
            <!-- 细金属夹脚 -->
            <path d="M19.2 31 V40.5 C19.2 42.3 20.4 43.6 22 43.6 C23.6 43.6 24.8 42.3 24.8 40.5 V31"
                  stroke="url(#lsvgWingMetal)" stroke-width="1.9" stroke-linecap="round"/>
            <!-- 停驻书顶的琉璃蝶翼 -->
            <g class="lsvg-clip-charm">
                <!-- 左翼 -->
                <path d="M21.2 21 C16.5 11.5 7.5 10.5 7.2 17.2 C7 21.5 12.2 24.2 17 24.2 C12.5 25 10.8 28.5 13.6 30.8 C16.4 32.8 20.2 29.8 21.2 25.4 Z"
                      fill="var(--accent)" fill-opacity="0.72" stroke="url(#lsvgWingMetal)" stroke-width="1.25" stroke-linejoin="round"/>
                <!-- 右翼 -->
                <path d="M22.8 21 C27.5 11.5 36.5 10.5 36.8 17.2 C37 21.5 31.8 24.2 27 24.2 C31.5 25 33.2 28.5 30.4 30.8 C27.6 32.8 23.8 29.8 22.8 25.4 Z"
                      fill="var(--accent)" fill-opacity="0.72" stroke="url(#lsvgWingMetal)" stroke-width="1.25" stroke-linejoin="round"/>
                <!-- 蝶翼透光高光 -->
                <circle class="lsvg-clip-mark-glow" cx="13.2" cy="17.5" r="2.2" fill="#ffffff" fill-opacity="0.7"/>
                <circle class="lsvg-clip-mark-glow" cx="30.8" cy="17.5" r="2.2" fill="#ffffff" fill-opacity="0.7"/>
                <!-- 金属蝶身与触角 -->
                <rect x="20.9" y="16.8" width="2.2" height="12.6" rx="1.1" fill="url(#lsvgWingMetal)"/>
                <path d="M21.4 17 Q19.5 12.5 17.2 11.5 M22.6 17 Q24.5 12.5 26.8 11.5" stroke="url(#lsvgWingMetal)" stroke-width="1" stroke-linecap="round"/>
            </g>
        </svg>`;
    }

    function buildTabBookmarkSvg() {
        return `
        <svg viewBox="0 0 44 46" width="44" height="46" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <!-- 贴在书页外框顶部的日系手账圆角凸耳索引贴 -->
            <path d="M10 38 V15.5 C10 10.8 13.8 7 18.5 7 H25.5 C30.2 7 34 10.8 34 15.5 V38 H10 Z"
                  fill="var(--accent)" fill-opacity="0.9" stroke="#ffffff" stroke-opacity="0.6" stroke-width="1.1"/>
            <!-- 半透明柔光顶部 -->
            <path d="M12.5 11.5 H31.5" stroke="#ffffff" stroke-opacity="0.5" stroke-width="1" stroke-linecap="round"/>
            <!-- 手账虚线边框 -->
            <path d="M13 35 V15.8 C13 12.6 15.6 10 18.8 10 H25.2 C28.4 10 31 12.6 31 15.8 V35"
                  stroke="var(--text-on-accent, #ffffff)" stroke-opacity="0.4" stroke-width="0.9" stroke-dasharray="2.4 2.4"/>
            <!-- 中央四角小星标 -->
            <path class="lsvg-clip-mark-glow" d="M22 14.5 L23.5 18.5 L27.5 20 L23.5 21.5 L22 25.5 L20.5 21.5 L16.5 20 L20.5 18.5 Z"
                  fill="var(--text-on-accent, #ffffff)"/>
            <!-- 书页顶边暗缝 -->
            <line x1="9" y1="33" x2="35" y2="33" stroke="#000000" stroke-opacity="0.22" stroke-width="1.2"/>
        </svg>`;
    }

    function buildClipBookmarkSvg(styleId) {
        if (styleId === 'ginkgo')    return buildGinkgoBookmarkSvg();
        if (styleId === 'cat')       return buildCatClipBookmarkSvg();
        if (styleId === 'butterfly') return buildButterflyBookmarkSvg();
        if (styleId === 'tab')       return buildTabBookmarkSvg();
        return buildMoonBookmarkSvg();
    }

    function getActiveBookKey() {
        try {
            if (typeof currentBookId !== 'undefined' && currentBookId !== null && currentBookId !== '') {
                return `book_${currentBookId}`;
            }
        } catch {}
        const title = (document.getElementById('bookTitle')?.textContent || 'sample').trim();
        return `sample_${title.slice(0, 24)}`;
    }

    function getActivePageIdx() {
        try {
            if (typeof currentPageIdx !== 'undefined' && typeof currentPageIdx === 'number') {
                return currentPageIdx;
            }
        } catch {}
        const inp = document.getElementById('pageJumpInput');
        return Math.max(0, (parseInt(inp?.value || '1', 10) || 1) - 1);
    }

    function showBookmarkToast(text, showCycleBtn = true) {
        const toast = document.getElementById('lsvgBookmarkToast');
        if (!toast) return;
        toast.innerHTML = `<span>${text}</span>${showCycleBtn ? '<button type="button" class="lsvg-toast-cycle-btn" id="lsvgToastCycleBtn">换款式</button>' : ''}`;
        const cyc = document.getElementById('lsvgToastCycleBtn');
        if (cyc) {
            cyc.addEventListener('click', (e) => {
                e.stopPropagation();
                cycleBookmarkStyle();
            });
        }
        toast.classList.add('show');
        clearTimeout(bookmarkToastTimer);
        bookmarkToastTimer = setTimeout(() => {
            toast.classList.remove('show');
        }, 3200);
    }

    function syncReaderBookmarkUI() {
        const btn = document.getElementById('lsvgClipBookmark');
        const jumpBtn = document.getElementById('lsvgBookmarkJump');
        if (!btn) return;

        const map = loadBookmarksMap();
        const key = getActiveBookKey();
        const curIdx = getActivePageIdx();
        const savedIdx = typeof map[key] === 'number' ? map[key] : -1;
        const isMarkedHere = savedIdx === curIdx;
        const meta = getBookmarkMeta(cfg.bookmarkStyle);

        btn.classList.toggle('marked', isMarkedHere);
        btn.title = isMarkedHere
            ? `${meta.icon} ${meta.name} · 已夹第 ${curIdx + 1} 页（点击取下）`
            : `${meta.icon} ${meta.name} · 点击夹住第 ${curIdx + 1} 页`;

        if (jumpBtn) {
            const showJump = Boolean(cfg.readerBookmark) && savedIdx >= 0 && savedIdx !== curIdx;
            jumpBtn.classList.toggle('show', showJump);
            if (showJump) {
                jumpBtn.textContent = `${meta.icon} 第${savedIdx + 1}页`;
                jumpBtn.title = `跳回你夹书签的第 ${savedIdx + 1} 页`;
            }
        }
    }

    function setBookmarkStyle(styleId, announce = true) {
        if (!BOOKMARK_STYLES.some(s => s.id === styleId)) return;
        cfg.bookmarkStyle = styleId;
        cfg.readerBookmark = true;
        saveCfg();
        syncSurfaceTokens();
        mountReaderClipBookmark(true);
        const btn = document.getElementById('lsvgClipBookmark');
        if (btn) {
            btn.classList.remove('pop');
            void btn.offsetWidth;
            btn.classList.add('pop');
        }
        if (announce) {
            const meta = getBookmarkMeta(styleId);
            showBookmarkToast(`${meta.icon} 已换「${meta.name}」`, true);
        }
        syncPanelControls();
    }

    function cycleBookmarkStyle() {
        const idx = BOOKMARK_STYLES.findIndex(s => s.id === cfg.bookmarkStyle);
        const next = BOOKMARK_STYLES[(idx + 1) % BOOKMARK_STYLES.length];
        setBookmarkStyle(next.id, true);
    }

    function toggleCurrentPageBookmark() {
        const map = loadBookmarksMap();
        const key = getActiveBookKey();
        const curIdx = getActivePageIdx();
        const btn = document.getElementById('lsvgClipBookmark');
        const meta = getBookmarkMeta(cfg.bookmarkStyle);

        if (map[key] === curIdx) {
            delete map[key];
            saveBookmarksMap(map);
            syncReaderBookmarkUI();
            showBookmarkToast(`已取下第 ${curIdx + 1} 页书签`, true);
        } else {
            map[key] = curIdx;
            saveBookmarksMap(map);
            if (btn) {
                btn.classList.remove('pop');
                void btn.offsetWidth;
                btn.classList.add('pop');
            }
            syncReaderBookmarkUI();
            showBookmarkToast(`${meta.icon} 已夹住第 ${curIdx + 1} 页`, true);
        }
    }

    function jumpToSavedBookmark() {
        const map = loadBookmarksMap();
        const savedIdx = map[getActiveBookKey()];
        if (typeof savedIdx !== 'number' || savedIdx < 0) return;
        if (typeof window.jumpToPageInput === 'function') {
            window.jumpToPageInput(String(savedIdx + 1));
        } else if (typeof currentPageIdx !== 'undefined' && typeof window.renderCurrentBookPage === 'function') {
            currentPageIdx = savedIdx;
            window.renderCurrentBookPage(true);
        }
        syncReaderBookmarkUI();
        showBookmarkToast(`✨ 已翻回书签页 · 第 ${savedIdx + 1} 页`, false);
    }

    function mountReaderClipBookmark(forceRebuild = false) {
        // 清理旧版挡字的下垂丝带元素（如果页面缓存里还残留）
        document.getElementById('lsvgPageBookmark')?.remove();

        const readerBox = document.getElementById('readerContainer');
        if (!readerBox) return;

        let btn = document.getElementById('lsvgClipBookmark');
        if (!btn) {
            btn = document.createElement('button');
            btn.type = 'button';
            btn.id = 'lsvgClipBookmark';
            btn.className = 'lsvg-clip-bookmark';
            btn.setAttribute('aria-label', '书页金属夹书签');
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleCurrentPageBookmark();
            });
            readerBox.appendChild(btn);
        }

        if (forceRebuild || btn.dataset.lsvgStyle !== cfg.bookmarkStyle || !btn.querySelector('svg')) {
            btn.dataset.lsvgStyle = cfg.bookmarkStyle;
            btn.innerHTML = buildClipBookmarkSvg(cfg.bookmarkStyle);
        }

        let toast = document.getElementById('lsvgBookmarkToast');
        if (!toast || toast.parentElement !== readerBox) {
            toast?.remove();
            toast = document.createElement('div');
            toast.id = 'lsvgBookmarkToast';
            toast.className = 'lsvg-bookmark-toast';
            readerBox.appendChild(toast);
        }

        const pageInd = readerBox.querySelector('.page-indicator');
        if (pageInd && !document.getElementById('lsvgBookmarkJump')) {
            const jump = document.createElement('button');
            jump.type = 'button';
            jump.id = 'lsvgBookmarkJump';
            jump.className = 'lsvg-bookmark-jump';
            jump.addEventListener('click', (e) => {
                e.stopPropagation();
                jumpToSavedBookmark();
            });
            pageInd.appendChild(jump);
        }

        syncReaderBookmarkUI();
    }

    // =========================================================================
    // 6. 🩹 便利贴半透明和纸胶带 + 收起态书页图标
    // =========================================================================
    function mountWashiTape() {
        const note = document.getElementById('stickyNote');
        if (!note) return;
        let tape = note.querySelector('.lsvg-washi-tape');
        if (!cfg.journalDetails) {
            if (tape) tape.remove();
            return;
        }
        if (!tape) {
            tape = document.createElement('div');
            tape.className = 'lsvg-washi-tape';
            tape.innerHTML = `
            <svg viewBox="0 0 86 24" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <defs>
                    <pattern id="lsvgWashiDots" width="8" height="8" patternUnits="userSpaceOnUse">
                        <circle cx="3" cy="3" r="0.95" fill="var(--lsvg-tape-dot)"/>
                        <circle cx="7" cy="7" r="0.7"  fill="var(--lsvg-tape-dot)"/>
                    </pattern>
                </defs>
                <path d="M5 3 L81 3 L79 7 L82 11.5 L78.5 16 L81 21 L5 21 L7.5 16.5 L4 12 L7 7.5 Z"
                      fill="var(--lsvg-tape-fill)" stroke="var(--lsvg-tape-stroke)" stroke-width="0.9"/>
                <path d="M5 3 L81 3 L79 7 L82 11.5 L78.5 16 L81 21 L5 21 L7.5 16.5 L4 12 L7 7.5 Z"
                      fill="url(#lsvgWashiDots)"/>
                <line x1="9" y1="5.2" x2="77" y2="5.2" stroke="#ffffff" stroke-opacity="0.45" stroke-width="0.8"/>
            </svg>`;
            note.insertBefore(tape, note.firstChild);
        }
    }

    function mountLivingBookIcon() {
        const widget = document.getElementById('bookWidget');
        if (!widget) return;
        const firstSpan = widget.querySelector('span');
        if (!firstSpan) return;

        if (!firstSpan.dataset.lsvgOrigHtml) {
            firstSpan.dataset.lsvgOrigHtml = firstSpan.innerHTML;
        }
        if (!cfg.journalDetails) {
            firstSpan.classList.remove('lsvg-book-icon-wrap');
            firstSpan.innerHTML = firstSpan.dataset.lsvgOrigHtml;
            return;
        }
        if (!firstSpan.querySelector('.lsvg-book-svg')) {
            firstSpan.classList.add('lsvg-book-icon-wrap');
            firstSpan.innerHTML = `
            <svg class="lsvg-book-svg" viewBox="0 0 28 28" width="26" height="26" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M3.5 7.5 C3.5 6.4 4.4 5.6 5.6 5.8 C8.8 6.2 12 7.2 14 8.8 C16 7.2 19.2 6.2 22.4 5.8 C23.6 5.6 24.5 6.4 24.5 7.5 V20.8 C24.5 21.8 23.7 22.6 22.7 22.6 C19.5 22.6 16.3 23.3 14 24.6 C11.7 23.3 8.5 22.6 5.3 22.6 C4.3 22.6 3.5 21.8 3.5 20.8 Z"
                      fill="var(--lsvg-chassis-a)" stroke="var(--lsvg-ink)" stroke-width="1.35" stroke-linejoin="round"/>
                <path d="M14 8.8 V24.3" stroke="var(--lsvg-ink)" stroke-opacity="0.55" stroke-width="1.15" stroke-linecap="round"/>
                <path d="M6.8 11.2 H11.2 M6.8 14.4 H11.2 M6.8 17.6 H10.2" stroke="var(--lsvg-ink)" stroke-opacity="0.38" stroke-width="1.1" stroke-linecap="round"/>
                <path d="M16.8 14.4 H21.2 M16.8 17.6 H20.2" stroke="var(--lsvg-ink)" stroke-opacity="0.38" stroke-width="1.1" stroke-linecap="round"/>
                <path class="lsvg-bookmark-ribbon" d="M17.2 6.8 H20.2 V14.2 L18.7 12.6 L17.2 14.2 Z"
                      fill="var(--accent)" stroke="var(--lsvg-ink)" stroke-opacity="0.45" stroke-width="0.9" stroke-linejoin="round"/>
            </svg>`;
        }
    }

    // =========================================================================
    // 7. ✨ 专注通关矢量星花礼炮
    // =========================================================================
    function triggerCelebration(force = false) {
        if (!force && !cfg.celebration) return;
        const target = document.getElementById('timerDisplay') || document.getElementById('focusDashboard');
        const rect = target ? target.getBoundingClientRect() : {
            left: window.innerWidth / 2 - 40,
            top: window.innerHeight * 0.3,
            width: 80,
            height: 40
        };
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;

        const layer = document.createElement('div');
        layer.className = 'lsvg-burst-layer';
        const palette = ['var(--accent, #d97706)', '#fbbf24', '#f9a8d4', '#fde68a', '#93c5fd', '#a7f3d0'];
        const shapes = [
            (c) => `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 1 L10.8 7.2 L17 9 L10.8 10.8 L9 17 L7.2 10.8 L1 9 L7.2 7.2 Z" fill="${c}"/></svg>`,
            (c) => `<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="4.2" fill="${c}" opacity="0.9"/></svg>`,
            (c) => `<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 10 Q8 2 13 8" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/></svg>`,
            (c) => `<svg width="15" height="15" viewBox="0 0 15 15" fill="none"><path d="M7.5 1.5 L9.1 5.6 L13.5 6 L10.1 8.8 L11.2 13.1 L7.5 10.7 L3.8 13.1 L4.9 8.8 L1.5 6 L5.9 5.6 Z" fill="${c}"/></svg>`
        ];

        const count = 16;
        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
            const dist = 68 + Math.random() * 88;
            const dx = Math.round(Math.cos(angle) * dist);
            const dy = Math.round(Math.sin(angle) * dist - 22);
            const piece = document.createElement('div');
            piece.className = 'lsvg-burst-piece';
            piece.style.left = `${Math.round(cx)}px`;
            piece.style.top = `${Math.round(cy)}px`;
            piece.style.setProperty('--dx', `${dx}px`);
            piece.style.setProperty('--dy', `${dy}px`);
            piece.style.setProperty('--rot', `${Math.round((Math.random() - 0.5) * 260)}deg`);
            piece.style.setProperty('--sc', (0.85 + Math.random() * 0.45).toFixed(2));
            piece.style.setProperty('--dur', `${(1.05 + Math.random() * 0.45).toFixed(2)}s`);
            piece.style.animationDelay = `${(Math.random() * 0.14).toFixed(2)}s`;
            const col = palette[i % palette.length];
            piece.innerHTML = shapes[i % shapes.length](col);
            layer.appendChild(piece);
        }

        document.body.appendChild(layer);
        setTimeout(() => layer.remove(), 1750);
    }

    // =========================================================================
    // 8. 🎛️ 自动挂入「🎨 桌面美化」弹窗的完整控制台
    // =========================================================================
    function syncPanelControls() {
        const box = document.getElementById('livingSvgSettingsBox');
        if (!box) return;
        const setChk = (id, v) => { const el = document.getElementById(id); if (el) el.checked = Boolean(v); };
        setChk('lsvgOptNight', cfg.nightMode);
        setChk('lsvgOptVinyl', cfg.vinyl);
        setChk('lsvgOptDock', cfg.deskDock);
        setChk('lsvgOptBookmark', cfg.readerBookmark);
        setChk('lsvgOptJournal', cfg.journalDetails);
        setChk('lsvgOptRim', cfg.glassRim);
        setChk('lsvgOptBurst', cfg.celebration);

        box.querySelectorAll('[data-lsvg-flavor]').forEach(b => {
            b.classList.toggle('active', b.dataset.lsvgFlavor === cfg.flavor);
        });
        box.querySelectorAll('[data-lsvg-skin]').forEach(b => {
            b.classList.toggle('active', b.dataset.lsvgSkin === cfg.playerSkin);
        });
        box.querySelectorAll('[data-lsvg-bm]').forEach(b => {
            b.classList.toggle('active', b.dataset.lsvgBm === cfg.bookmarkStyle);
        });
        box.querySelectorAll('[data-lsvg-drink]').forEach(b => {
            b.classList.toggle('active', b.dataset.lsvgDrink === cfg.drink);
        });
    }

    function applyAll() {
        syncSurfaceTokens();
        ensureRoomLampAura();
        mountTurntable(false);
        mountDeskDock();
        mountReaderClipBookmark(false);
        mountWashiTape();
        mountLivingBookIcon();
        if (cfg.nightMode) {
            document.documentElement.style.backgroundColor = '#141315';
            const meta = document.getElementById('metaThemeColor');
            if (meta) meta.setAttribute('content', '#141315');
        }
        syncPanelControls();
    }

    function mountSettingsSection() {
        const host = document.getElementById('appearanceModalBody');
        if (!host || document.getElementById('livingSvgSettingsBox')) return;

        const box = document.createElement('div');
        box.id = 'livingSvgSettingsBox';
        box.className = 'settings-section-box';
        box.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
                <span style="font-size:13px;color:#fef3c7;font-weight:500;">✨ 活体矢量小摆件（夜间台灯 · 皮肤衣柜 · 金属书签）</span>
                <button type="button" class="mini-btn" style="padding:2px 8px;font-size:11px;" onclick="window.LivingSVG.celebrate(true)">🎉 试放星星</button>
            </div>

            <label class="switch-row" style="padding-top:2px;margin-bottom:8px;border-bottom:1px dashed #33302d;">
                <span>🌙 全站夜间护眼模式（主屏点小台灯一键开关）<small>深色毛玻璃 + 壁纸暖光柔暗 + 阅读器切深夜纸纹，不覆盖日间配色</small></span>
                <input type="checkbox" id="lsvgOptNight">
            </label>

            <div style="font-size:11px;color:#a8a29e;margin-bottom:5px;">🔖 书页上竖金属夹书签款式（夹在书框顶部，绝不遮字！）</div>
            <div class="lsvg-skin-grid">
                ${BOOKMARK_STYLES.map(b => `
                    <button type="button" class="lsvg-pill-btn" data-lsvg-bm="${b.id}" title="${b.desc}" onclick="window.LivingSVG.setBookmarkStyle('${b.id}')">${b.icon} ${b.name}</button>
                `).join('')}
            </div>

            <div style="font-size:11px;color:#a8a29e;margin-bottom:5px;">👗 共享留声机皮肤衣柜（留声机右上角也可一键速切）</div>
            <div class="lsvg-skin-grid">
                ${PLAYER_SKINS.map(s => `
                    <button type="button" class="lsvg-pill-btn" data-lsvg-skin="${s.id}" title="${s.desc}" onclick="window.LivingSVG.setSkin('${s.id}')">${s.icon} ${s.name}</button>
                `).join('')}
            </div>

            <div style="font-size:11px;color:#a8a29e;margin-bottom:5px;">质感平衡（本机生效 · 0 加载延迟）</div>
            <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-bottom:10px;">
                <button type="button" class="lsvg-pill-btn" data-lsvg-flavor="balanced" onclick="window.LivingSVG.setFlavor('balanced')">📓 苹果微手账（推荐）</button>
                <button type="button" class="lsvg-pill-btn" data-lsvg-flavor="apple"    onclick="window.LivingSVG.setFlavor('apple')">🍏 偏苹果清透极简</button>
            </div>

            <div style="font-size:11px;color:#a8a29e;margin-bottom:4px;">书桌今日饮品（主屏点击杯子也可随时换）</div>
            <div class="lsvg-drink-grid">
                ${DRINKS.map(d => `<button type="button" class="lsvg-pill-btn" data-lsvg-drink="${d.id}" onclick="window.LivingSVG.setDrink('${d.id}')">${d.icon} ${d.name}</button>`).join('')}
            </div>

            <label class="switch-row">
                <span>💿 活体矢量播放器皮肤<small>启用 5 套动态矢量皮肤，暂停精准定格不跳帧</small></span>
                <input type="checkbox" id="lsvgOptVinyl">
            </label>
            <label class="switch-row">
                <span>🔖 书页上竖金属夹书签<small>夹在阅读器顶框上方，点击夹页并支持页码旁一键跳回</small></span>
                <input type="checkbox" id="lsvgOptBookmark">
            </label>
            <label class="switch-row">
                <span>☕ 书桌陪伴小托盘<small>热气饮品杯 + 专注进度环 + 夜间模式小台灯</small></span>
                <input type="checkbox" id="lsvgOptDock">
            </label>
            <label class="switch-row">
                <span>🩹 便利贴和纸胶带 & 书页图标<small>便利贴顶边斜贴半透明和纸胶带 + 晃动书签小图标</small></span>
                <input type="checkbox" id="lsvgOptJournal">
            </label>
            <label class="switch-row">
                <span>🧊 液态玻璃折射丝边<small>为毛玻璃卡片补上 iOS 顶部高光丝边与微弹按压</small></span>
                <input type="checkbox" id="lsvgOptRim">
            </label>
            <label class="switch-row">
                <span>✨ 专注通关星花礼炮<small>每轮番茄钟圆满完成时轻盈炸开矢量小星星</small></span>
                <input type="checkbox" id="lsvgOptBurst">
            </label>
        `;
        host.appendChild(box);

        document.getElementById('lsvgOptNight')?.addEventListener('change', (e) => {
            applyNightMode(e.target.checked, true);
        });

        const bindChk = (id, key) => {
            const el = document.getElementById(id);
            if (!el) return;
            el.addEventListener('change', () => {
                cfg[key] = el.checked;
                saveCfg();
                applyAll();
            });
        };
        bindChk('lsvgOptVinyl', 'vinyl');
        bindChk('lsvgOptBookmark', 'readerBookmark');
        bindChk('lsvgOptDock', 'deskDock');
        bindChk('lsvgOptJournal', 'journalDetails');
        bindChk('lsvgOptRim', 'glassRim');
        bindChk('lsvgOptBurst', 'celebration');
        syncPanelControls();
    }

    // =========================================================================
    // 9. 🔗 安全钩子（联动配色、壁纸、计时、翻页、切书与通关）
    // =========================================================================
    function hookGlobals() {
        if (typeof window.applyThemeColors === 'function' && !window.applyThemeColors._lsvgWrapped) {
            const orig = window.applyThemeColors;
            window.applyThemeColors = function () {
                const ret = orig.apply(this, arguments);
                syncSurfaceTokens();
                if (cfg.nightMode) {
                    document.documentElement.style.backgroundColor = '#141315';
                    const meta = document.getElementById('metaThemeColor');
                    if (meta) meta.setAttribute('content', '#141315');
                }
                return ret;
            };
            window.applyThemeColors._lsvgWrapped = true;
        }

        if (typeof window.applyWallpaper === 'function' && !window.applyWallpaper._lsvgWrapped) {
            const orig = window.applyWallpaper;
            window.applyWallpaper = function () {
                const ret = orig.apply(this, arguments);
                syncSurfaceTokens();
                if (cfg.nightMode) {
                    setTimeout(() => {
                        if (!cfg.nightMode) return;
                        document.documentElement.style.backgroundColor = '#141315';
                        const meta = document.getElementById('metaThemeColor');
                        if (meta) meta.setAttribute('content', '#141315');
                    }, 180);
                }
                return ret;
            };
            window.applyWallpaper._lsvgWrapped = true;
        }

        if (typeof window.updateTimerUI === 'function' && !window.updateTimerUI._lsvgWrapped) {
            const orig = window.updateTimerUI;
            window.updateTimerUI = function () {
                const ret = orig.apply(this, arguments);
                updateDockRuntimeState();
                return ret;
            };
            window.updateTimerUI._lsvgWrapped = true;
        }

        if (typeof window.completeFocusNaturally === 'function' && !window.completeFocusNaturally._lsvgWrapped) {
            const orig = window.completeFocusNaturally;
            window.completeFocusNaturally = async function () {
                triggerCelebration(false);
                return orig.apply(this, arguments);
            };
            window.completeFocusNaturally._lsvgWrapped = true;
        }

        if (typeof window.renderCurrentBookPage === 'function' && !window.renderCurrentBookPage._lsvgWrapped) {
            const orig = window.renderCurrentBookPage;
            window.renderCurrentBookPage = function () {
                const ret = orig.apply(this, arguments);
                syncReaderBookmarkUI();
                return ret;
            };
            window.renderCurrentBookPage._lsvgWrapped = true;
        }

        if (typeof window.renderBook === 'function' && !window.renderBook._lsvgWrapped) {
            const orig = window.renderBook;
            window.renderBook = function () {
                const ret = orig.apply(this, arguments);
                syncReaderBookmarkUI();
                return ret;
            };
            window.renderBook._lsvgWrapped = true;
        }

        if (window.AppearanceUI && typeof window.AppearanceUI.open === 'function' && !window.AppearanceUI.open._lsvgWrapped) {
            const orig = window.AppearanceUI.open;
            window.AppearanceUI.open = function () {
                mountSettingsSection();
                syncPanelControls();
                return orig.apply(this, arguments);
            };
            window.AppearanceUI.open._lsvgWrapped = true;
        }
    }

    function boot() {
        injectStyles();
        applyAll();
        mountSettingsSection();
        hookGlobals();
        setInterval(updateDockRuntimeState, 1000);
    }

    window.LivingSVG = {
        setSkin(id) { setPlayerSkin(id, true); },
        setBookmarkStyle(id) { setBookmarkStyle(id, true); },
        cycleBookmarkStyle() { cycleBookmarkStyle(); },
        toggleNightMode() { toggleNightMode(); },
        setNightMode(on) { applyNightMode(Boolean(on), true); },
        setFlavor(f) {
            cfg.flavor = f === 'apple' ? 'apple' : 'balanced';
            saveCfg();
            applyAll();
        },
        setDrink(id) { cycleDrink(id); },
        toggleBookmark() { toggleCurrentPageBookmark(); },
        celebrate(force = true) { triggerCelebration(force); },
        refresh: applyAll
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
    window.addEventListener('load', () => {
        hookGlobals();
        mountSettingsSection();
        applyAll();
    });
})();
