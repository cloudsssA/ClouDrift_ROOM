import {getDocument,GlobalWorkerOptions,TextLayer} from './pdf-engine/pdf.min.mjs';
GlobalWorkerOptions.workerSrc='/pdf-engine/pdf.worker.min.mjs';
const el=(tag,cls)=>Object.assign(document.createElement(tag),cls?{className:cls}:{});
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
function stored(key,value){
    try {if(value===undefined)return localStorage.getItem(key);localStorage.setItem(key,String(value));}catch{}
}
function anchor(item){
    try{return item?.pdf_anchor && JSON.parse(item.pdf_anchor);}catch{return null;}
}
export class Pages {
    constructor(host,book,url,link,onExcerpt){
        this.onExcerpt=onExcerpt;
        this.host=host;this.id=book.id;this.url=url;this.pages=[];this.active=new Set();this.highlights=[];
        this.key='cloudrift.pdf.page.'+book.id;
        this.page=Number(stored(this.key))||1;
        this.mode=stored('cloudrift.pdf.mode')==='single'?'single':'scroll';
        this.nav=el('div','pdf-nav');this.scroller=el('div','pdf-scroll');
        const button=(label,title,fn)=>{
            const b=el('button');b.type='button';b.textContent=label;b.setAttribute('aria-label',title);b.onclick=fn;return b;
        };
        this.prev=button('‹','上一页',()=>this.jump(this.page-1));
        this.next=button('›','下一页',()=>this.jump(this.page+1));
        this.field=el('input');this.field.type='number';this.field.min=1;this.field.inputMode='numeric';
        this.field.setAttribute('aria-label','PDF 页码');
        this.field.onchange=()=>this.jump(Number(this.field.value)||this.page);
        this.field.onkeydown=e=>{if(e.key==='Enter')this.field.blur();};
        this.count=el('span');this.count.textContent='/ …';
        this.selector=el('select');this.selector.setAttribute('aria-label','PDF 阅读方式');
        this.selector.append(new Option('上下滚动','scroll'),new Option('单页翻阅','single'));
        this.selector.value=this.mode;
        this.selector.onchange=()=>{
            this.mode=this.selector.value;stored('cloudrift.pdf.mode',this.mode);
            this.jump(this.page);
        };
        this.nav.append(this.prev,this.field,this.count,this.next,this.selector,link);
        host.replaceChildren(this.nav,this.scroller);
        this.scroller.onscroll=()=>this.schedule();
        this.resize=new ResizeObserver(()=>this.schedule());this.resize.observe(this.scroller);
    }
    async start(){
        this.task=getDocument({url:this.url,cMapUrl:'/pdf-engine/cmaps/',cMapPacked:true,
            standardFontDataUrl:'/pdf-engine/standard_fonts/',isEvalSupported:false,enableXfa:false});
        this.doc=await this.task.promise;if(this.closed)return;
        const first=await this.doc.getPage(1);if(this.closed)return;
        const base=first.getViewport({scale:1});
        const frag=document.createDocumentFragment();
        for(let n=1;n<=this.doc.numPages;n++){
            const sheet=el('div','pdf-sheet');sheet.dataset.page=n;sheet.style.aspectRatio=base.width+'/'+base.height;
            this.pages.push({sheet,n});frag.append(sheet);
        }
        this.scroller.append(frag);this.count.textContent='/ '+this.pages.length;this.field.max=this.pages.length;
        this.jump(this.page);
    }
    fitMobileHeight(){
        const sheet=this.pages[this.page-1]?.sheet;
        if(!sheet || !this.scroller.clientWidth)return;
        const height=sheet.offsetHeight;
        if(height>0){
            const target=height+(this.mode==='scroll'?14:0);
            this.scroller.style.setProperty('--pdf-page-height',target+'px');
            this.scroller.dataset.mode=this.mode;
        }
    }
    schedule(){
        if(this.frame||this.closed)return;
        this.frame=requestAnimationFrame(()=>{this.frame=0;this.update();});
    }
    controls(){
        if(document.activeElement!==this.field)this.field.value=this.page;
        this.prev.disabled=this.page<=1;this.next.disabled=this.page>=this.pages.length;
        stored(this.key,this.page);
    }
    jump(n){
        if(!this.pages.length)return;
        this.page=clamp(Math.round(n),1,this.pages.length);
        for(const p of this.pages)p.sheet.hidden=this.mode==='single'&&p.n!==this.page;
        const sheet=this.pages[this.page-1].sheet;
        this.scroller.scrollTop=this.mode==='single'?0:sheet.offsetTop;
        this.restoreWhenVisible=!this.scroller.clientHeight;
        this.fitMobileHeight();this.field.value=this.page;this.controls();this.schedule();
    }
    // Resolve the first visible page by binary search, including mixed-size documents.
    at(offset){
        let lo=0,hi=this.pages.length-1;
        while(lo<hi){
            const mid=(lo+hi+1)>>1;
            if(this.pages[mid].sheet.offsetTop<=offset)lo=mid;else hi=mid-1;
        }
        return lo;
    }
    update(){
        const view=this.scroller,width=view.clientWidth;
        if(!this.pages.length||width<2||!view.clientHeight)return;
        if(this.restoreWhenVisible){
            this.restoreWhenVisible=false;
            view.scrollTop=this.mode==='single'?0:this.pages[this.page-1].sheet.offsetTop;
        }
        let lo=this.page-1,hi=lo;
        if(this.mode==='scroll'){
            lo=this.at(view.scrollTop+2);hi=this.at(view.scrollTop+view.clientHeight);
            this.page=lo+1;
            lo=Math.max(0,lo-1);hi=Math.min(this.pages.length-1,hi+1);
        }
        this.fitMobileHeight();
        this.controls();
        for(const p of this.active){
            if(p.width!==width||p.n-1<lo||p.n-1>hi)this.release(p);
        }
        for(let i=lo;i<=hi;i++){
            const p=this.pages[i];if(!p.token)this.paint(p,width);
        }
    }
    release(p){
        p.token=null;p.paint?.cancel();p.text?.cancel();p.paint=p.text=null;
        if(p.canvas){p.canvas.width=p.canvas.height=1;p.canvas=null;}
        p.sheet.replaceChildren();p.ink=null;this.active.delete(p);
    }
    async paint(p,width){
        const token={};p.token=token;p.width=width;this.active.add(p);
        const current=()=>p.token===token&&!this.closed;
        try{
            const page=await this.doc.getPage(p.n);if(!current())return;
            const unit=page.getViewport({scale:1}),scale=width/unit.width;
            const viewport=page.getViewport({scale});
            const oldTop=this.pages[this.page-1].sheet.offsetTop;
            p.sheet.style.aspectRatio=unit.width+'/'+unit.height;
            if(p.n===this.page)this.fitMobileHeight();
            if(this.mode==='scroll'&&p.n<this.page)this.scroller.scrollTop+=this.pages[this.page-1].sheet.offsetTop-oldTop;
            const pixel=Math.min(window.devicePixelRatio||1,2,4096/Math.max(viewport.width,viewport.height),Math.sqrt(4000000/(viewport.width*viewport.height)));
            const canvas=p.canvas=el('canvas');
            canvas.width=Math.max(1,Math.ceil(viewport.width*pixel));canvas.height=Math.max(1,Math.ceil(viewport.height*pixel));
            const ink=p.ink=el('div','pdf-ink'),words=el('div','pdf-words');
            words.style.setProperty('--scale-factor',scale);
            p.sheet.append(canvas,ink,words);this.paintInk(p);
            p.paint=page.render({canvasContext:canvas.getContext('2d'),viewport,transform:[pixel,0,0,pixel,0,0]});
            await p.paint.promise;if(!current())return;
            p.text=new TextLayer({textContentSource:page.streamTextContent(),container:words,viewport});
            await p.text.render();if(!current())return;
            if(!words.textContent.trim()){
                const note=el('button','pdf-page-msg');note.type='button';note.textContent='此页无可选文字 · 粘贴摘录';
                note.onclick=()=>{
                    const quote=prompt('粘贴系统识别出的文字（2–360 字），可保存备注或分享给角色。')?.trim();
                    if (!quote)return;
                    if(quote.length<2||quote.length>360){alert('请粘贴 2–360 字。此次未发送。');return;}
                    this.onExcerpt(quote);
                };
                p.sheet.append(note);
            }
            this.schedule();
        }catch(err){
            if(current())this.message(p,'此页加载失败，可打开原件：'+err.message);
        }
    }
    message(p,text){const msg=el('span','pdf-page-msg');msg.textContent=text;p.sheet.append(msg);}
    capture(range){
        const layer=node=>(node.nodeType===1?node:node.parentElement)?.closest('.pdf-words');
        const words=layer(range.startContainer);
        if(!words||words!==layer(range.endContainer)||!this.host.contains(words))return null;
        const sheet=words.parentElement,box=sheet.getBoundingClientRect(),rects=[];
        const walker=document.createTreeWalker(words,NodeFilter.SHOW_TEXT);
        while(walker.nextNode()){
            const node=walker.currentNode;if(!range.intersectsNode(node))continue;
            const r=document.createRange();r.selectNodeContents(node);
            if(range.startContainer===node)r.setStart(node,range.startOffset);
            if(range.endContainer===node)r.setEnd(node,range.endOffset);
            if(r.collapsed)continue;
            for(const b of r.getClientRects()){
                const rect=[(b.left-box.left)/box.width,(b.top-box.top)/box.height,(b.right-box.left)/box.width,(b.bottom-box.top)/box.height].map(v=>clamp(v,0,1));
                if(rect[2]>rect[0]&&rect[3]>rect[1])rects.push(rect);
            }
        }
        if(rects.length&&rects.length<=400)return {bookId:this.id,page:Number(sheet.dataset.page),rects};
        return null;
    }
    mark(list){
        this.highlights=list.filter(h=>h.book_id===this.id).map(h=>({id:h.id,a:anchor(h)})).filter(h=>h.a);
        for(const p of this.active)this.paintInk(p);
    }
    paintInk(p){
        if(!p.ink)return;
        const frag=document.createDocumentFragment();
        for(const h of this.highlights.filter(h=>h.a.page===p.n)){
            for(const [x,y,x2,y2] of h.a.rects){
                const mark=el('i',this.focus===h.id?'focused':'');
                Object.assign(mark.style,{left:x*100+'%',top:y*100+'%',width:(x2-x)*100+'%',height:(y2-y)*100+'%'});
                frag.append(mark);
            }
        }
        p.ink.replaceChildren(frag);
    }
    locate(item){
        const a=anchor(item);if(!a||item.book_id!==this.id||!this.pages[a.page-1])return false;
        this.focus=item.id;this.jump(a.page);
        const p=this.pages[a.page-1];
        const y=a.rects[0][1]*p.sheet.offsetHeight;
        this.scroller.scrollTop=p.sheet.offsetTop+Math.max(0,Math.min(y-this.scroller.clientHeight*.25,p.sheet.offsetHeight-this.scroller.clientHeight));
        this.paintInk(p);this.host.scrollIntoView({block:'nearest'});return true;
    }
    close(){
        this.closed=true;cancelAnimationFrame(this.frame);this.resize.disconnect();
        for(const p of this.active)this.release(p);
        this.task?.destroy().catch(()=>{});
    }
}
