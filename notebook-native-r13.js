'use strict';
const fs = require('node:fs'), path = require('node:path');
const allowed = new Set(['/chat-pro.js','/voice-ui.js','/contacts-ui.js','/diagnostics-client-r11.js']);
function makeNativePage(source) {
  if (!source.includes('id="commDrawer"') || !source.includes('id="imMessagesList"') || !source.includes('window.addEventListener(\'DOMContentLoaded\', async () => {')) throw Error('原版通讯结构不匹配');
  // Same room HTML and same chat scripts; do not run room-only timers, pets, music or theater.
  let html=source.replace(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>\s*<\/script>/gi,(all,src)=>allowed.has(src.split('?')[0])?all:'');
  html=html.replace('<head>','<head><base href="/"><script>window.__notebookCommR13=true;</script>');
  html=html.replace("window.addEventListener('DOMContentLoaded', async () => {", "window.addEventListener('DOMContentLoaded', async () => {\n            if(window.__notebookCommR13)return;");
  html=html.replace('if (!proactiveCfg.enabled || document.hidden || proactiveInFlight) return;', 'if (window.__notebookCommR13 || !proactiveCfg.enabled || document.hidden || proactiveInFlight) return;');
  html=html.replace("const d = document.getElementById('commDrawer'); d.classList.toggle('open');", "const d = document.getElementById('commDrawer'); d.classList.toggle('open'); if(window.__notebookCommR13&&!d.classList.contains('open')) parent.postMessage({type:'cd-r13-close'},location.origin);");
  html=html.replace('</head>',`<style>
  html,body{background:transparent!important;overflow:hidden!important;margin:0!important;padding:0!important;height:100%!important;min-height:0!important}
  body::before,body::after{display:none!important}
  .comm-toast-banner{top:var(--r14-toast-top,16px)!important}
  body>*{visibility:hidden!important;pointer-events:none!important}
  body>#commDrawer.open,body>.modal-backdrop.open,body>.chat-bubble-ctx-menu.show,body>#commToastBanner.show{visibility:visible!important;pointer-events:auto!important}
  body>#commDrawer.open *,body>.modal-backdrop.open *,body>.chat-bubble-ctx-menu.show *,body>#commToastBanner.show *{visibility:visible}
  </style></head>`);
  html=html.replace('</body>', '<script src="/notebook-native-frame-r13.js?v=r15"></script></body>');
  return html;
}
module.exports=function mount(app){app.get('/notebook/comm-native', (req,res)=>{if(!res.locals.siteSession?.signedIn)return res.sendStatus(401);try{res.set('Cache-Control','no-store');res.type('html').send(makeNativePage(fs.readFileSync(path.join(__dirname,'public/index.html'),'utf8')));}catch(e){console.error('Notebook native comm:',e.message);res.status(500).send('通讯页面版本不兼容');}});};
module.exports.makeNativePage=makeNativePage;
