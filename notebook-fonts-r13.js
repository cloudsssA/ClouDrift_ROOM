'use strict';
const fs=require('node:fs'),path=require('node:path'),express=require('express');
const MAX=35*1024*1024, CAP=200*1024*1024, validId=id=>/^cf_[a-f0-9]{12}$/.test(id);
function format(buf){if(!Buffer.isBuffer(buf)||buf.length<12)return '';const magic=buf.subarray(0,4).toString('hex');return ({'00010000':'ttf','4f54544f':'otf','774f4646':'woff','774f4632':'woff2','74727565':'ttf'})[magic]||'';}
module.exports=function mount(app,dir=path.join(__dirname,'data','notebook-fonts')){
 const auth=(req,res,next)=>res.locals.siteSession?.signedIn?next():res.sendStatus(401);
 const base='/api/notebook-fonts';
 function list(){if(!fs.existsSync(dir))return [];return fs.readdirSync(dir).filter(x=>/^cf_[a-f0-9]{12}\.json$/.test(x)).flatMap(x=>{try{const m=JSON.parse(fs.readFileSync(path.join(dir,x),'utf8'));return validId(m.id)&&['ttf','otf','woff','woff2'].includes(m.ext)&&fs.existsSync(path.join(dir,m.id+'.bin'))?[m]:[];}catch{return [];}});}
 app.get(base,auth,(req,res)=>res.json(list()));
 app.get(base+'/:id',auth,(req,res)=>{const m=list().find(x=>x.id===req.params.id);if(!m)return res.sendStatus(404);res.type('application/octet-stream').sendFile(path.join(dir,m.id+'.bin'));});
 app.put(base+'/:id',auth,express.raw({type:'application/octet-stream',limit:MAX}),(req,res)=>{try{const id=req.params.id,ext=format(req.body);if(!validId(id)||!ext||req.body.length>MAX)return res.status(400).json({error:'字体格式无效'});let name;try{name=decodeURIComponent(String(req.get('x-font-name')||'' )).trim().slice(0,32);}catch{return res.sendStatus(400);}if(!name)return res.sendStatus(400);const old=list(),existing=old.find(x=>x.id===id);if(existing){if(!fs.readFileSync(path.join(dir,id+'.bin')).equals(req.body))return res.status(409).json({error:'字体编号冲突'});return res.json(existing);}if(old.length>=40||old.reduce((n,x)=>n+x.size,0)+req.body.length>CAP)return res.status(413).json({error:'字体库容量已满'});fs.mkdirSync(dir,{recursive:true});const rec={id,name,family:'CRFont_'+id,ext,format:({ttf:'truetype',otf:'opentype'})[ext]||ext,mime:'font/'+ext,size:req.body.length,addedAt:Date.now()};fs.writeFileSync(path.join(dir,id+'.bin'),req.body,{flag:'w'});fs.writeFileSync(path.join(dir,id+'.json'),JSON.stringify(rec),{flag:'w'});res.json(rec);}catch(e){console.error('Notebook font sync:',e.message);res.status(500).json({error:'字体保存失败'});}});
 app.delete(base+'/:id',auth,(req,res)=>{if(!validId(req.params.id))return res.sendStatus(400);for(const ext of ['.bin','.json'])fs.rmSync(path.join(dir,req.params.id+ext),{force:true});res.json({ok:true});});
};
module.exports.format=format;
