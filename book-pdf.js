// Keep originals in the existing book database, separate from metadata queries.
const express = require('express');
module.exports = function mountBookPdf(app, books) {
    books.transaction(() => {
        if (!books.prepare('PRAGMA table_info(books)').all().some(col => col.name === 'format'))
            books.exec("ALTER TABLE books ADD COLUMN format TEXT NOT NULL DEFAULT 'text'");
        if (books.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name='highlights'").get() &&
            !books.prepare('PRAGMA table_info(highlights)').all().some(col => col.name === 'pdf_anchor'))
            books.exec('ALTER TABLE highlights ADD COLUMN pdf_anchor TEXT');
        books.exec(`CREATE TABLE IF NOT EXISTS book_pdf_files (
            book_id INTEGER PRIMARY KEY REFERENCES books(id) ON DELETE CASCADE, bytes BLOB NOT NULL
        );
        CREATE TRIGGER IF NOT EXISTS book_pdf_cleanup AFTER DELETE ON books
        BEGIN DELETE FROM book_pdf_files WHERE book_id=OLD.id; END;`);
    })();
    const insert = books.transaction((title, saved, bytes) => {
        const {lastInsertRowid:id} = books.prepare(
            "INSERT INTO books(title,content,saved_to_shelf,format) VALUES (?,'',?,'pdf')"
        ).run(title,saved);
        books.prepare('INSERT INTO book_pdf_files(book_id,bytes) VALUES (?,?)').run(id,bytes);
        return {id,title,saved_to_shelf:saved,format:'pdf',content:''};
    });
    app.get('/api/books/pdf-status', (req,res) => {
        res.set('Cache-Control','no-store').json({success:true, pdfUpload:true, version:'pages3'});
    });
    app.post('/api/books/pdf', express.raw({type:'application/pdf',limit:'64mb',inflate:false}), (req,res) => {
        const bytes=req.body;
        if (!Buffer.isBuffer(bytes) || bytes.indexOf('%PDF-')<0 || bytes.indexOf('%PDF-')>1023)
            return res.status(400).json({message:'文件缺少 PDF 标识，请检查原文件'});
        const title=String(req.query.title||'PDF 读物').trim().slice(0,240)||'PDF 读物';
        res.status(201).json({book:insert(title,req.query.shelf==='0'?0:1,bytes)});
    });
    app.get('/api/books/:id/original.pdf',(req,res)=>{
        const id=req.params.id;
        const row=books.prepare('SELECT length(bytes) AS size FROM book_pdf_files WHERE book_id=?').get(id);
        if(!row)return res.status(404).json({message:'此书没有保存 PDF 原件，请重新导入原始 PDF'});
        const size=row.size;
        res.type('application/pdf').set({'Accept-Ranges':'bytes','Content-Disposition':'inline','X-Content-Type-Options':'nosniff'});
        let start=0,end=size-1;
        const ranges=req.range(size);
        if(ranges===-1)return res.set('Content-Range','bytes */'+size).status(416).end();
        if(Array.isArray(ranges)&&ranges.type==='bytes'&&ranges.length===1){
            ({start,end}=ranges[0]);
            res.status(206).set('Content-Range',`bytes ${start}-${end}/${size}`);
        }
        const length=end-start+1;
        res.set('Content-Length',String(length));
        if(req.method==='HEAD')return res.end();
        const data=books.prepare('SELECT substr(bytes,?,?) AS chunk FROM book_pdf_files WHERE book_id=?').get(start+1,length,id);
        res.end(data.chunk);
    });
};
