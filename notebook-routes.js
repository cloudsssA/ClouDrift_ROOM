const { createStore, OWNER, fail } = require('./notebook-store');
module.exports = function mountNotebook(app, db, contacts, mediaStore) {
    const store = createStore(db, (key) => contacts.keys().includes(key));
    const base = '/api/notebooks';
    function route(method, path, fn) {
        app[method](base + path, (req, res) => {
            try {
                if (!res.locals.siteSession?.signedIn) fail(401, '请先登录');
                res.json(fn(req));
            } catch (err) {
                if (!err.status) console.error('Notebook', err);
                res.status(err.status || 500).json({ error: err.status ? err.message : '笔记本操作失败' });
            }
        });
    }
    route('get', '', () => store.list(OWNER));
    route('get', '/roles', () => contacts.keys().map((key) => ({ key, name: contacts.name(key) })));
    route('post', '/media', (req) => {
        const src = req.body?.src;
        if (
            typeof src !== 'string' ||
            src.length > 8e6 ||
            !/^data:image\/(jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(src)
        )
            fail(400, '请选择小于 6 MB 的 JPEG、PNG 或 WebP 图片');
        const bytes = Buffer.from(src.slice(src.indexOf(',') + 1), 'base64');
        const valid = src.startsWith('data:image/jpeg;')
            ? bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255
            : src.startsWith('data:image/png;')
              ? bytes.subarray(0, 8).toString('hex') === '89504e470d0a1a0a'
              : bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP';
        if (!valid) fail(400, '图片格式不匹配');
        return { src: mediaStore.persistMedia(src, 'notebook') };
    });
    route('post', '', (req) => store.create(req.body, OWNER));
    route('get', '/:id', (req) => store.read(req.params.id, OWNER));
    route('put', '/:id', (req) => store.save(req.params.id, req.body, OWNER));
    route('delete', '/:id', (req) => {
        store.remove(req.params.id, req.body.rev, OWNER);
        return { ok: true };
    });
    app.get('/notebook-pdf.js', (req, res) => res.sendFile(require.resolve('pdf-lib/dist/pdf-lib.min.js')));
    return store;
};
