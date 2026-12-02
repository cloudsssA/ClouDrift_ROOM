const { chromium, webkit, devices } = require(process.env.NOTEBOOK_PLAYWRIGHT || 'playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs'),
    path = require('node:path'),
    os = require('node:os'),
    net = require('node:net');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const project = path.resolve(__dirname, '..');
async function freePort() {
    const socket = net.createServer();
    socket.listen(0, '127.0.0.1');
    await once(socket, 'listening');
    const port = socket.address().port;
    await new Promise((r) => socket.close(r));
    return port;
}
(async () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cloudrift-notebook-'));
    let child, browser;
    try {
        for (const file of fs
            .readdirSync(project)
            .filter((f) => f.endsWith('.js') || f === 'public' || f === 'site-login.html'))
            fs.cpSync(path.join(project, file), path.join(tmp, file), { recursive: true });
        fs.symlinkSync(path.join(project, 'node_modules'), path.join(tmp, 'node_modules'), 'junction');
        const port = await freePort(),
            root = 'http://127.0.0.1:' + port;
        child = spawn(process.execPath, ['index.js'], {
            cwd: tmp,
            env: {
                ...process.env,
                PORT: String(port),
                CLOUDRIFT_HOST: '127.0.0.1',
                CLOUDRIFT_TLS_CERT: '',
                CLOUDRIFT_TLS_KEY: '',
            },
            stdio: 'ignore',
        });
        let ready = false;
        for (let i = 0; i < 100; i++) {
            if (child.exitCode !== null) throw Error('测试实例未能启动');
            try {
                ready = (await fetch(root + '/login')).ok;
            } catch {}
            if (ready) break;
            await new Promise((r) => setTimeout(r, 100));
        }
        assert(ready, '测试实例启动超时');
        const engine = process.argv[2] || 'chromium',
            mobile = !!process.argv[3];
        browser = await { chromium, webkit }[engine].launch(
            engine === 'chromium'
                ? { executablePath: process.env.NOTEBOOK_CHROMIUM, args: ['--no-sandbox'] }
                : {},
        );
        const ctx = await browser.newContext(
            mobile ? { ...devices['iPhone 13'] } : { viewport: { width: 1440, height: 960 } },
        );
        const req = ctx.request;
        assert.equal((await req.get(root + '/api/notebooks')).status(), 401);
        const headers = { Origin: root };
        let r = await req.post(root + '/login', {
            headers,
            form: { username: 'notebook-test', password: 'notebook-test-2026' },
            maxRedirects: 0,
        });
        if (r.status() !== 303) {
            await req.post(root + '/login', {
                headers,
                form: { username: 'cloudrift', password: 'cloudrift' },
                maxRedirects: 0,
            });
            r = await req.post(root + '/account', {
                headers,
                form: {
                    username: 'notebook-test',
                    password: 'notebook-test-2026',
                    confirm: 'notebook-test-2026',
                },
                maxRedirects: 0,
            });
        }
        assert.equal(r.status(), 303);
        for (const path of ['/api/contacts', '/api/characters', '/api/books', '/api/chat', '/api/users'])
            assert.equal((await req.get(root + path)).status(), 200, path);
        const p = await ctx.newPage(),
            errors = [];
        p.on('pageerror', (e) => {
            if (p.url().includes('/notebook/')) errors.push(e.message);
        });
        p.on('dialog', (d) => d.accept());
        await p.goto(root);
        await p.locator('#topBarMenuBtn').click();
        await p.getByRole('button', { name: '📓 笔记本' }).click();
        const name = '测试 ' + engine + ' ' + Date.now();
        await p.click('#new');
        await p.fill('[name=name]', name);
        await p.selectOption('[name=role]', { index: 1 });
        await p.selectOption('[name=access]', 'read');
        await p.click('#bindingForm .primary');
        await p.waitForSelector('#paper svg');
        await p.click('#text');
        await p.fill('[name=words]', '云云的手账\n黑墨与压花');
        await p.click('#writingForm .primary');
        await p.click('#sticker');
        await p.fill('#angle', '22');
        await p.fill('#scale', '120');
        await p.click('#transform');
        await p.click('#lock');
        assert(await p.isDisabled('#remove'));
        await p.click('#lock');
        await p.click('#down');
        await p.click('[data-mode=pen]');
        await p.locator('#paper').scrollIntoViewIfNeeded();
        const point = async () => {
            const b = await p.locator('#paper').boundingBox();
            return [b.x + b.width * 0.25, b.y + b.height * 0.35];
        };
        let [x, y] = await point();
        if (mobile) await p.touchscreen.tap(x, y);
        else {
            await p.mouse.move(x, y);
            await p.mouse.down();
            await p.mouse.move(x + 60, y + 40, { steps: 6 });
            await p.mouse.up();
        }
        assert.equal(await p.locator('#layers button').count(), 3);
        await p.click('[data-mode=erase]');
        await p.locator('#paper').scrollIntoViewIfNeeded();
        [x, y] = await point();
        if (mobile) await p.touchscreen.tap(x, y);
        else await p.mouse.click(x + 30, y + 20);
        assert.equal(await p.locator('#layers button').count(), 2);
        await p.click('#undo');
        assert.equal(await p.locator('#layers button').count(), 3);
        await p.click('#redo');
        assert.equal(await p.locator('#layers button').count(), 2);
        await p.setInputFiles('#file', path.join(project, 'public/icons/icon-192.png'));
        await p.waitForFunction(() => document.querySelectorAll('#layers button').length === 3);
        await p.click('#addPage');
        await p.click('#earlier');
        await p.click('#later');
        await p.click('#prev');
        await p.waitForFunction(() => document.querySelector('#status').textContent === '已保存');
        for (const kind of ['png', 'pdf']) {
            const [d] = await Promise.all([
                p.waitForEvent('download', { timeout: 25000 }),
                p.click('#' + kind),
            ]);
            const out = path.join(tmp, 'test.' + kind);
            await d.saveAs(out);
            const bytes = fs.readFileSync(out);
            if (kind === 'png') {
                assert.equal(bytes.readUInt32BE(16), 1440);
                assert.equal(bytes.readUInt32BE(20), 1920);
            } else assert.equal((await require('pdf-lib').PDFDocument.load(bytes)).getPageCount(), 2);
        }
        const snap = await (await req.get(root + '/api/notebooks')).json(),
            b = snap.find((s) => s.settings.name === name);
        const doc = await (await req.get(root + '/api/notebooks/' + b.id)).json();
        assert.equal(doc.pages.length, 2);
        assert.equal(doc.pages[0].elements.length, 3);
        assert(doc.pages[0].elements.every((e) => e.author.id === 'site-owner'));
        await p.click('#back');
        await p.getByRole('button', { name, exact: true }).click();
        assert.equal(await p.locator('#layers button').count(), 3);
        assert.equal(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
        if (mobile && engine === 'chromium') {
            await p.locator('#viewport').scrollIntoViewIfNeeded();
            const box = await p.locator('#paper').boundingBox(),
                cx = Math.round(box.x + box.width / 2),
                cy = Math.round(box.y + box.height / 2);
            const cdp = await ctx.newCDPSession(p);
            const send = (type, pts) =>
                cdp.send('Input.dispatchTouchEvent', {
                    type,
                    touchPoints: pts.map(([x, y], id) => ({ x, y, id })),
                });
            const before = await p.locator('#layers button').count();
            await p.click('[data-mode=pen]');
            await send('touchStart', [
                [cx - 25, cy],
                [cx + 25, cy],
            ]);
            await send('touchMove', [
                [cx - 50, cy + 15],
                [cx + 80, cy + 15],
            ]);
            await p.waitForTimeout(120);
            await send('touchEnd', []);
            const scale = await p
                .locator('#paper')
                .evaluate((n) => new DOMMatrix(getComputedStyle(n).transform).a);
            assert(scale > 1.5, '双指缩放未生效');
            assert.equal(await p.locator('#layers button').count(), before);
            await p.click('#fit');
        }
        if (!mobile) {
            const endpoint = root + '/api/notebooks/' + b.id;
            await p.route(endpoint, (route) =>
                route.request().method() === 'PUT' ? route.abort() : route.continue(),
            );
            await p.click('#sticker');
            await p.waitForSelector('#retry');
            await p.unroute(endpoint);
            await p.click('#retry');
            await p.waitForFunction(() => document.querySelector('#status').textContent === '已保存');
            const remote = await (await req.get(endpoint)).json();
            remote.settings.name = '另一端保存的书名';
            assert.equal((await req.put(endpoint, { data: remote })).status(), 200);
            await p.click('#sticker');
            await p.waitForSelector('#copy');
            assert((await p.locator('#status').innerText()).includes('另一个窗口'));
            const canonical = await (await req.get(endpoint)).json();
            assert.equal(canonical.settings.name, remote.settings.name);
            assert.equal(canonical.pages[0].elements.length, remote.pages[0].elements.length);
        }
        assert.deepEqual(errors, []);
        console.log('PASS', engine, mobile ? 'mobile' : 'desktop', doc.rev);
    } finally {
        if (browser) await browser.close();
        if (child && child.exitCode === null) {
            const done = once(child, 'exit');
            child.kill();
            await done;
        }
        fs.rmSync(tmp, { recursive: true, force: true });
    }
})().catch((e) => {
    console.error(e);
    process.exitCode = 1;
});
