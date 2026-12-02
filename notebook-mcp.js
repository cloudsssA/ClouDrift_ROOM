// Called only inside the authenticated MCP owner context.
const bookId = {type:'string',description:'list_notebooks 返回的书 ID'};
const page = {type:'integer',minimum:1,description:'页码，从 1 开始'};
const rev = {type:'integer',minimum:0,description:'最近一次读取的版本号；冲突时重新读取'};
function tool(name,description,properties,required=Object.keys(properties)) {
    return {name,description,inputSchema:{type:'object',properties,required,additionalProperties:false}};
}
const definitions = [
    tool('list_notebooks','列出当前角色获授权的笔记本和页数。',{}),
    tool('read_notebook_page','按页码读取已保存的正文、批注、作者、图层位置和素材类型。nextOffset 非空时继续读取。',{bookId,page,offset:{type:'integer',minimum:0}},['bookId','page']),
    tool('create_notebook_page','在授权共同书写的手账末尾添加空白页。',{bookId,rev}),
    tool('add_notebook_text','在指定页追加独立文字框。使用该书为角色配置的字体、字号和墨色，建议参考已有元素选择空白位置。',{
        bookId,page,rev,text:{type:'string',minLength:1,maxLength:300},x:{type:'number',minimum:0,maximum:680},y:{type:'number',minimum:0,maximum:900},
    },['bookId','page','rev','text']),
];
const byName = new Map(definitions.map(d=>[d.name,d]));
function execute(name,args,actorId,store) {
    const definition=byName.get(name);
    if(!definition)return null;
    const schema=definition.inputSchema;
    if(!args || typeof args!=='object' || Array.isArray(args) ||
        Object.keys(args).some(k=>!Object.hasOwn(schema.properties,k)) ||
        schema.required.some(k=>!Object.hasOwn(args,k))) throw Error('笔记本工具参数不完整或不支持');
    for(const [key,v] of Object.entries(args)){
        const rule=schema.properties[key];
        if(rule.type==='string' ? typeof v!=='string' || !v.trim() || v.length>(rule.maxLength||100) :
            !Number.isFinite(v) || (rule.type==='integer' && !Number.isInteger(v)) || v<rule.minimum || v>(rule.maximum??Number.MAX_SAFE_INTEGER))
            throw Error('无效参数 '+key);
    }
    const actor={type:'role',id:actorId};
    const reply=value=>({content:[{type:'text',text:JSON.stringify(value)}]});
    if(name==='list_notebooks')return reply(store.list(actor).map(b=>({
        bookId:b.id,name:b.settings.name,access:b.settings.access,rev:b.rev,pageCount:store.pageIds(b.id,actor).length,
    })));
    if(name==='create_notebook_page')return reply(store.appendPage(args.bookId,args.rev,actor));
    const pid=store.pageIds(args.bookId,actor)[args.page-1]?.id;
    if(!pid)throw Error('页码超出范围');
    const p=store.readPage(args.bookId,pid,actor);
    if(name==='read_notebook_page'){
        const offset=args.offset??0;
        const objects=p.elements.slice(offset,offset+12).map(e=>({
            id:e.id,type:e.type,author:e.author,x:e.x,y:e.y,w:e.w,h:e.h,rotation:e.rotation,layer:e.layer,
            ...(e.type==='text'||e.type==='annotation'?{text:e.data.text}:{}),
            ...(e.type==='sticker'?{sticker:e.data.key}:{}),
            ...(e.type==='stroke'?{ink:e.data.color}:{}),
        }));
        const end=offset+objects.length;
        return reply({name:p.settings.name,page:args.page,rev:p.rev,paperSize:[720,960],objects,nextOffset:end<p.elements.length?end:null});
    }
    const style=p.settings.style;
    const w=600;
    // Keep the full text editable even when a large configured font requires more than one page.
    const rows=args.text.split('\n').reduce((n,s)=>n+Math.max(1,Math.ceil([...s].length*style.size/w)),0);
    const h=Math.ceil((rows+1)*style.size*1.32);
    if(h>960)throw Error('这段文字以当前角色字号放不进一页，请分段或缩小字号');
    const bottom=p.elements.reduce((n,e)=>Math.max(n,e.y+e.h),0);
    const x=Math.min(args.x??44,720-w), y=args.y??Math.max(20,bottom+18);
    if(y+h>960)throw Error('此处剩余空间不足，请指定空白位置或新建一页');
    return reply(store.append(args.bookId,pid,args.rev,{type:'text',x,y,w,h,rotation:0,locked:false,
        data:{text:args.text,color:style.ink,font:style.font,size:style.size}},actor));
}
module.exports={definitions,execute};
