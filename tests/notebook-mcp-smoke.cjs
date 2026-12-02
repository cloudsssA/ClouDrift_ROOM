// Run against a temporary copy of the source, with its own data directory.
const fs=require('node:fs'), path=require('node:path'),os=require('node:os');
const {spawn}=require('node:child_process');
const net=require('node:net'), {once}=require('node:events');
const assert=require('node:assert/strict');
(async()=>{
    const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'notebook-mcp-')),root=path.resolve(__dirname,'..');
    let child,db;
    try{
        for(const file of fs.readdirSync(root).filter(f=>f.endsWith('.js')||['public','site-login.html'].includes(f)))
            fs.cpSync(path.join(root,file),path.join(tmp,file),{recursive:true});
        fs.symlinkSync(path.join(root,'node_modules'),path.join(tmp,'node_modules'),'junction');
        db=require(path.join(tmp,'db')).db;
        const set=db.prepare('INSERT OR REPLACE INTO settings(key,value) VALUES (?,?)');
        for(const [k,v] of Object.entries({activeCharKey:'custom_other',mcpToken:'testtoken',mcpOwner_custom_reader:'testowner',mcpOwner_custom_other:'otherowner'}))set.run(k,v);
        const {createStore,OWNER}=require('../notebook-store');
        const store=createStore(db,()=>true);
        const settings={name:'共享手账',color:'#abcdef',cover:'',material:'linen',spine:'band',paper:'grid',font:'serif',tint:'mist',role:'custom_reader',access:'write',
            style:{font:'serif',size:20,ink:'#113355',signature:'',stamp:'',sticker:'leaf',hand:''}};
        const b=store.create(settings,OWNER);
        const sock=net.createServer();sock.listen(0,'127.0.0.1');await once(sock,'listening');const port=sock.address().port;await new Promise(r=>sock.close(r));
        const base='http://127.0.0.1:'+port;
        child=spawn(process.execPath,['index.js'],{cwd:tmp,env:{...process.env,PORT:String(port),CLOUDRIFT_HOST:'127.0.0.1',CLOUDRIFT_TLS_CERT:'',CLOUDRIFT_TLS_KEY:''},stdio:'ignore'});
        for(let i=0;i<80;i++){try{if((await fetch(base+'/login')).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
        const rpc=async(method,params,owner='testowner',token='testtoken')=>{
            const r=await fetch(base+'/mcp?owner='+owner,{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method,params})});
            return r.ok?(await r.json()).result:r.status;
        };
        const call=(name,args,owner)=>rpc('tools/call',{name,arguments:args},owner);
        const value=r=>JSON.parse(r.content[0].text);
        assert.equal(await rpc('tools/list',{},'testowner','wrong'),401);
        assert.equal(await rpc('tools/list',{},'unknown'),409);
        assert((await rpc('tools/list',{})).tools.some(t=>t.name==='add_notebook_text'));
        assert.deepEqual(value(await call('list_notebooks',{},'otherowner')),[]);
        assert.equal(value(await call('list_notebooks',{}))[0].bookId,b.id);
        const read=()=>call('read_notebook_page',{bookId:b.id,page:1});
        const rev=value(await read()).rev;
        const args={bookId:b.id,page:1,rev,text:'周二见。'};
        assert.equal(value(await call('add_notebook_text',args)).rev,1);
        assert.equal((await call('add_notebook_text',args)).isError,true);
        const entry=value(await read()).objects[0];assert.equal(entry.text,args.text);assert.equal(entry.author.id,'custom_reader');
        assert.equal(value(await call('create_notebook_page',{bookId:b.id,rev:1})).rev,2);
        const doc=store.read(b.id,OWNER);doc.settings.access='read';doc.rev=store.save(b.id,doc,OWNER).rev;
        assert.equal((await call('add_notebook_text',{...args,rev:doc.rev})).isError,true);
        assert.equal(value(await read()).objects[0].id,entry.id);
        doc.settings.access='none';store.save(b.id,doc,OWNER);assert.equal((await read()).isError,true);
        console.log('PASS MCP HTTP: discovery, role binding, page read/write, revocation, conflict');
    } finally {
        if(child&&child.exitCode===null){const done=once(child,'exit');child.kill();await done;}
        db?.close();fs.rmSync(tmp,{recursive:true,force:true});
    }
})().catch(e=>{console.error(e);process.exitCode=1;});
