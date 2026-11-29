// Single-owner access for ClouDrift. Authentication runs before all static and API routes.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { promisify } = require('node:util');
const scrypt = promisify(crypto.scrypt);
const credentialFile = path.join(__dirname, 'data', '.site-account.json');
const machinePaths = new Set(['/mcp', '/mcp/sse', '/mcp/messages', '/api/mcp/context',
    '/api/mcp/resolve-music', '/api/mcp/reply-highlight', '/api/mcp/post-note', '/api/mcp/reply-chat']);

function mount(app, db, readMcpToken) {
    let account;
    try {
        account = JSON.parse(fs.readFileSync(credentialFile, 'utf8'));
    } catch (err) {
        if (err.code !== 'ENOENT') throw err;

        const salt = crypto.randomBytes(16);
        account = {username:'cloudrift', setup:true, salt:salt.toString('hex'),
            hash:crypto.scryptSync('cloudrift', salt, 32).toString('hex')};
        fs.mkdirSync(path.dirname(credentialFile), {recursive:true});
        fs.writeFileSync(credentialFile, JSON.stringify(account), {mode:0o600, flag:'wx'});
    }
    if (!account || typeof account.username !== 'string' || !/^[a-f0-9]{32}$/.test(account.salt)
        || !/^[a-f0-9]{64}$/.test(account.hash)) throw Error('Invalid ClouDrift site account');
    let setupCode = account.setup ? crypto.randomBytes(12).toString('hex') : '';
    if (setupCode) console.log(`🔑 ClouDrift 远程首次设置码：${setupCode}`);
    if (Boolean(process.env.CLOUDRIFT_TLS_CERT) !== Boolean(process.env.CLOUDRIFT_TLS_KEY))
        throw Error('Set both CLOUDRIFT_TLS_CERT and CLOUDRIFT_TLS_KEY');
    db.exec('CREATE TABLE IF NOT EXISTS site_login_sessions (id TEXT PRIMARY KEY, account_hash TEXT NOT NULL, expires INTEGER NOT NULL)');
    if (!db.prepare('PRAGMA table_info(site_login_sessions)').all().some(c => c.name === 'remember'))
        db.exec('ALTER TABLE site_login_sessions ADD COLUMN remember INTEGER NOT NULL DEFAULT 1');
    const active = db.prepare('SELECT remember FROM site_login_sessions WHERE id=? AND account_hash=? AND expires>?');
    const insert = db.prepare('INSERT INTO site_login_sessions (id,account_hash,expires,remember) VALUES (?,?,?,?)');
    const remove = db.prepare('DELETE FROM site_login_sessions WHERE id=?');
    const prune = db.prepare('DELETE FROM site_login_sessions WHERE expires<=? OR account_hash<>?');
    const parseForm = require('express').urlencoded({extended:false, limit:'6kb', parameterLimit:6});
    const page = fs.readFileSync(path.join(__dirname, 'site-login.html'), 'utf8');
    const script = page.match(/<script>([\s\S]*?)<\/script>/)[1];
    const scriptHash = crypto.createHash('sha256').update(script.replace(/\r\n?/g, '\n')).digest('base64');
    const cookieName = 'cloudrift_room_session';
    const month = 30 * 24 * 60 * 60 * 1000;
    const fingerprint = value => crypto.createHash('sha256').update(value).digest('hex');
    let windowStart = 0, attempts = 0, pending = 0;
    app.use(async (req, res, next) => {
        res.set('Cache-Control', 'private, no-store');
        res.set('Referrer-Policy', 'same-origin');
        res.set('X-Content-Type-Options', 'nosniff');
        const localProxy = ['127.0.0.1','::1','::ffff:127.0.0.1'].includes(req.socket.remoteAddress);
        const secure = Boolean(req.socket.encrypted || (localProxy && req.get('x-forwarded-proto') === 'https'));
        const origin = req.get('origin');
        const expectedOrigin = (secure ? 'https://' : 'http://') + req.get('host');
        if ((origin && origin !== expectedOrigin) ||
            (req.get('sec-fetch-site') === 'cross-site' && req.get('sec-fetch-mode') !== 'navigate'))
            return res.sendStatus(403);
        const route = req.path.toLowerCase().replace(/\/$/, '');
        if (machinePaths.has(route)) {
            const token = readMcpToken().trim();
            const header = req.get('authorization') || '';
            const supplied = /^Bearer /i.test(header) ? header.slice(7) : req.query.token || req.get('x-mcp-token');
            if (!token || typeof supplied !== 'string' || supplied !== token) return res.sendStatus(401);
            return next(); // The original endpoint also verifies the role binding.
        }
        const token = /(?:^|;\s*)cloudrift_room_session=([a-f0-9]{64})(?:;|$)/.exec(req.get('cookie') || '')?.[1];
        const id = token && fingerprint(token);
        const session = id && active.get(id, account.hash, Date.now());
        const directLocal = localProxy && /^(localhost|127\.0\.0\.1|\[::1\])(:[0-9]+)?$/i.test(req.get('host') || '')
            && !Object.keys(req.headers).some(k => k === 'forwarded' || k.startsWith('x-forwarded-') || k === 'x-real-ip');
        res.locals.siteSession = {id, signedIn:Boolean(session), remember:Boolean(session?.remember), secure, directLocal};
        if (['/login','/logout','/account'].includes(route)) {
            res.set('Content-Security-Policy', `default-src 'none'; script-src 'sha256-${scriptHash}'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'`);
            if (req.method === 'POST' && origin !== expectedOrigin) return res.sendStatus(403);
            return next();
        }
        if (session && !account.setup) return next();
        if (req.method === 'GET' && (req.path === '/' || req.get('sec-fetch-mode') === 'navigate') &&
            !/^\/(api|uploads)(\/|$)/i.test(req.path)) return res.redirect(303, session ? '/account' : '/login');
        return res.status(401).json({error:'请先登录 ClouDrift'});
    });
    function render(res, message = '', status = 200) {
        const {signedIn, directLocal} = res.locals.siteSession;
        const setup = Boolean(account.setup);
        const username = account.username.replace(/[&"<>]/g, c => ({'&':'&amp;', '"':'&quot;', '<':'&lt;', '>':'&gt;'}[c]));
        return res.status(status).type('html').send(page
            .replace('<!--message-->', message)
            .replace('LOGIN_HIDDEN', signedIn ? 'hidden' : '')
            .replace('LOGIN_HINT', setup ? '首次登录：初始账号和密码均为 cloudrift（全小写）。' : '本实例已有账号，请使用已保存的账号和密码。')
            .replace('ACCOUNT_HIDDEN', signedIn ? '' : 'hidden')
            .replace('ACCOUNT_TITLE', setup ? '首次设置账号和密码' : '账号与安全')
            .replace('CURRENT_HIDDEN', setup ? 'hidden' : '')
            .replace('CURRENT_REQUIRED', setup ? 'disabled' : 'required')
            .replace('CODE_HIDDEN', setup && !directLocal ? '' : 'hidden')
            .replace('CODE_REQUIRED', setup && !directLocal ? 'required' : 'disabled')
            .replace('PASSWORD_HINT', setup ? '设置密码（12 至 256 位）' : '新密码（留空保留当前密码）')
            .replace('PASSWORD_REQUIRED', setup ? 'required' : '')
            .replace('RETURN_HIDDEN', setup ? 'hidden' : '')
            .replace('ACCOUNT_VALUE', () => signedIn ? username : ''));
    }
    function issueSession(res, remember) {
        const token = crypto.randomBytes(32).toString('hex');
        const session = res.locals.siteSession;
        const now = Date.now();
        prune.run(now, account.hash);
        if (session.id) remove.run(session.id);
        insert.run(fingerprint(token), account.hash, now + month, Number(remember));
        res.cookie(cookieName, token, {httpOnly:true, sameSite:'lax', secure:session.secure,
            path:'/', ...(remember ? {maxAge:month} : {})});
    }
    async function matches(password, snapshot) {
        const hash = await scrypt(password, Buffer.from(snapshot.salt,'hex'), 32);
        return crypto.timingSafeEqual(hash, Buffer.from(snapshot.hash,'hex')) && snapshot === account;
    }
    function limited(handler) {
        return async (req,res) => {
            if (Date.now() - windowStart >= 60000) { windowStart = Date.now(); attempts = 0; }
            if (attempts >= 20 || pending >= 2) {
                res.set('Retry-After','60');
                return render(res, '尝试次数较多，请稍后再试。', 429);
            }
            attempts++; pending++;
            try { return await handler(req,res); } finally { pending--; }
        };
    }
    app.get('/login', (req,res) => render(res));
    app.get('/account', (req,res) => res.locals.siteSession.signedIn ? render(res) : res.redirect(303,'/login'));
    app.post('/login', parseForm, limited(async (req,res) => {
        const {username, password, remember} = req.body || {};
        if (typeof username !== 'string' || typeof password !== 'string') return render(res, '请填写账号和密码。', 400);
        if (!(await matches(password, account)) || username !== account.username)
            return render(res, '账号或密码不正确。', 401);
        issueSession(res, remember === 'on');
        return res.redirect(303, account.setup ? '/account' : '/');
    }));
    app.post('/account', parseForm, limited(async (req,res) => {
        const session = res.locals.siteSession;
        if (!session.signedIn) return res.sendStatus(401);
        const snapshot = account;
        const {username, password = '', current = '', code, confirm = ''} = req.body || {};
        if (snapshot.setup) {
            if (!session.directLocal && code !== setupCode) return render(res, '请输入启动终端显示的首次设置码。', 403);
        } else if (typeof current !== 'string' || !(await matches(current, snapshot))) {
            return render(res, '当前密码不正确。', 403);
        }
        if (typeof username !== 'string' || !username.trim() || username.trim().length > 100 || /[:\p{Cc}]/u.test(username))
            return render(res, '账号需为 1 至 100 个可显示字符，不能包含冒号。', 400);
        if (typeof password !== 'string' || ((password || snapshot.setup) && (password.length < 12 || password.length > 256)))
            return render(res, '新密码需为 12 至 256 位。', 400);
        if (password !== confirm) return render(res, '两次输入的新密码不同。', 400);
        const salt = crypto.randomBytes(16);
        const hash = await scrypt(password || current, salt, 32);
        if (snapshot !== account) return res.sendStatus(409);
        const updated = {username:username.trim(), salt:salt.toString('hex'), hash:hash.toString('hex')};
        const tmp = credentialFile + '.' + crypto.randomUUID();
        try {
            fs.writeFileSync(tmp, JSON.stringify(updated), {mode:0o600, flag:'wx', flush:true});
            fs.renameSync(tmp, credentialFile);
        } finally { fs.rmSync(tmp, {force:true}); }
        account = updated;
        setupCode = '';
        issueSession(res, session.remember);
        return res.redirect(303,'/');
    }));
    app.post('/logout', (req,res) => {
        const session = res.locals.siteSession;
        if (session.id) remove.run(session.id);
        res.clearCookie(cookieName, {httpOnly:true, sameSite:'lax', secure:session.secure, path:'/'});
        return res.redirect(303,'/login');
    });
}
function listen(app, port) {
    if (process.env.CLOUDRIFT_TLS_CERT) {
        const server = require('node:https').createServer({
            cert: fs.readFileSync(process.env.CLOUDRIFT_TLS_CERT), key: fs.readFileSync(process.env.CLOUDRIFT_TLS_KEY)
        }, app);
        return server.listen(port, '0.0.0.0');
    }
    return app.listen(port, process.env.CLOUDRIFT_HOST || '0.0.0.0');
}
module.exports = { mount, listen };
