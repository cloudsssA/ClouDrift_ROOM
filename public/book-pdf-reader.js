// Upload keeps the original file; the page renderer loads on the first PDF open.
let pdfSession = null;
window.BookPdfReader = {
    display(book,base,onExcerpt) {
        if (pdfSession?.id===book.id) return;
        this.close();
        const host=document.getElementById('readerContent');
        const url=base+'/api/books/'+encodeURIComponent(book.id)+'/original.pdf';
        const fallback=document.createElement('a');
        fallback.href=url;fallback.target='_blank';fallback.rel='noopener';fallback.textContent='打开原件 ↗';
        host.replaceChildren(fallback);
        const state=pdfSession={id:book.id, marks:[]};
        import('/pdf-pages.mjs?v=r7-layout1').then(async ({Pages})=>{
            if(pdfSession!==state)return;
            state.view=new Pages(host,book,url,fallback,onExcerpt);
            state.view.mark(state.marks);
            await state.view.start();
        }).catch(err=>{
            if(pdfSession!==state)return;
            host.append(document.createTextNode(' PDF 无法显示：'+err.message+'。可打开原件。'));
        });
    },
    close(){pdfSession?.view?.close();pdfSession=null;},
    capture(range){return pdfSession?.view?.capture(range);},
    mark(list){if(pdfSession){pdfSession.marks=list;pdfSession.view?.mark(list);}},
    locate(item){return pdfSession?.view?.locate(item);},
    async upload(file,input,button,base,show) {
        const label=button?.textContent;
        try {
            if(file.size>64*1024*1024)throw Error('单个 PDF 最大支持 64 MiB');
            const title=file.name.replace(/\.pdf$/i,'')||'PDF 读物';
            const shelf=confirm('将《'+title+'》保存到书架？取消则仅临时阅读。');
            if(button){button.disabled=true;button.textContent='正在上传原文件…';}
            const query=new URLSearchParams({title,shelf:shelf?'1':'0'});
            const res=await fetch(base+'/api/books/pdf?'+query,{method:'POST',headers:{'Content-Type':'application/pdf'},body:file});
            const data=await res.json().catch(()=>({}));
            if(res.status===404)throw Error('上传接口 POST /api/books/pdf 不存在（HTTP 404）。请确认已替换 index.js 和 book-pdf.js，并重启同一项目目录的 Node 服务。');
            if(!res.ok||!data.book)throw Error(data.message||'上传失败（HTTP '+res.status+'）');
            await show(data.book);
        } catch(e){alert('PDF 导入失败：'+e.message);}
        finally {input.value='';if(button){button.disabled=false;button.textContent=label;}}
    }
};
