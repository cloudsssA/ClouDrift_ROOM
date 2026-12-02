'use strict';
const fs = require('node:fs'), path = require('node:path');
const { createHash, randomUUID } = require('node:crypto');
const validSrc = s => typeof s === 'string' && /^\/uploads\/notebook_[a-f0-9]{16}\.(jpg|png|webp)$/.test(s);
function makeStore(file, assetExists = () => true) {
    function read() { try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { if(e.code==='ENOENT') return {items:{}}; throw e; } }
    function write(data) { fs.mkdirSync(path.dirname(file),{recursive:true}); const tmp=file+'.'+randomUUID()+'.tmp'; try {fs.writeFileSync(tmp,JSON.stringify(data),{mode:0o600});fs.renameSync(tmp,file);}finally{fs.rmSync(tmp,{force:true});} }
    const list = data => Object.values(data.items).filter(x=>!x.deleted).sort((a,b)=>b.addedAt-a.addedAt);
    function clean(item) { const src=item?.src,name=typeof item?.name==='string'?item.name.trim().slice(0,24):'';if(!validSrc(src)||!name||!assetExists(src)) return null;return {id:'cs_'+createHash('sha256').update(src).digest('hex').slice(0,12),src,name,ratio:Number.isFinite(item.ratio)&&item.ratio>0?Math.max(.001,Math.min(1000,item.ratio)):1,addedAt:Date.now()}; }
    return { list:()=>list(read()), change(body) {const data=read(),op=body?.op;
        if(op==='merge'){if(!Array.isArray(body.items)||body.items.length>200)throw Object.assign(Error('无效贴纸列表'),{status:400});for(const item of body.items){const x=clean(item);if(x&&!data.items[x.src]&&list(data).length<200)data.items[x.src]=x;}}
        else if(op==='upsert'){const x=clean(body.item);if(!x)throw Object.assign(Error('贴纸或名称无效'),{status:400});const old=data.items[x.src];if((!old||old.deleted)&&list(data).length>=200)throw Object.assign(Error('贴纸库已满'),{status:409});data.items[x.src]={...x,addedAt:old&&!old.deleted?old.addedAt:x.addedAt};}
        else if(op==='rename'||op==='delete'){const src=body.src,old=validSrc(src)&&data.items[src];if(!old||old.deleted)throw Object.assign(Error('贴纸已移除，请刷新'),{status:409});if(op==='delete')data.items[src]={src,deleted:true};else{const name=typeof body.name==='string'?body.name.trim().slice(0,24):'';if(!name)throw Object.assign(Error('请填写名称'),{status:400});old.name=name;}}
        else throw Object.assign(Error('未知贴纸操作'),{status:400});write(data);return list(data);
    }};
}
module.exports=function mount(app,dir=path.join(__dirname,'data'),uploads=path.join(dir,'uploads')){
    const store=makeStore(path.join(dir,'notebook-stickers.json'),src=>fs.existsSync(path.join(uploads,path.basename(src))));
    const auth=(req,res,next)=>res.locals.siteSession?.signedIn?next():res.sendStatus(401);
    app.get('/api/notebook-stickers',auth,(req,res)=>{try{res.set('Cache-Control','no-store');res.json(store.list());}catch(e){console.error('Notebook stickers:',e.message);res.status(500).json({error:'读取贴纸库失败'});}});
    app.post('/api/notebook-stickers',auth,(req,res)=>{try{res.json(store.change(req.body));}catch(e){if(!e.status)console.error('Notebook stickers:',e.message);res.status(e.status||500).json({error:e.status?e.message:'保存贴纸库失败'});}});
};
module.exports.makeStore=makeStore;
