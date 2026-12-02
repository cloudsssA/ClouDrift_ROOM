// Non-modal native communication host. Only the native window and toast accept input.
const $=id=>document.getElementById(id);
let target='',ready=false, pendingOpen='',pendingNotice=null, generation=0;
const frame=()=>$('r13NativeFrame');
function send(type,extra={}){frame().contentWindow?.postMessage({type,...extra},location.origin);}
function ensureFrame(){if(!frame().getAttribute('src'))frame().src='/notebook/comm-native?v=r15';}
function status(s){$('r12CommStatus').textContent=s;}
function hidePicker(){$('r14Contacts').hidden=true;$('r12OpenComm').setAttribute('aria-expanded','false');}
async function pick(key){const v=++generation;const panel=$('r14Contacts');panel.style.setProperty('--r14-picker-top',Math.ceil($('r12OpenComm').getBoundingClientRect().bottom+8)+'px');panel.hidden=false;$('r12OpenComm').setAttribute('aria-expanded','true');status('正在读取联系人…');const sel=$('r12Contact');sel.disabled=true;
 try{const r=await fetch('/api/contacts',{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);const rows=await r.json();if(v!==generation||panel.hidden)return;sel.replaceChildren(...rows.map(c=>new Option(c.name,c.key)));sel.value=rows.some(c=>c.key===target)?target:rows.some(c=>c.key===key)?key:rows[0]?.key||'';sel.disabled=false;status(rows.length?'':'没有可用联系人');}
 catch(e){if(v===generation)status(e.message);}
}
export function openComm(key){if(!key)return;target=key;pendingOpen=key;hidePicker();ensureFrame();if(ready){send('cd-r13-open',{key});pendingOpen='';}}
export function notifyComm(key,title,text){pendingNotice={key,title,text};ensureFrame();if(ready){send('cd-r14-notice',pendingNotice);pendingNotice=null;}}
export function initComm(getRole){
 const panel=$('r14Contacts'),button=$('r12OpenComm'),sel=$('r12Contact');
 button.onclick=()=>{if(!panel.hidden){hidePicker();return;}pick(getRole());};
 $('r12CloseComm').onclick=hidePicker;$('r14OpenSelected').onclick=()=>openComm(sel.value);sel.onchange=()=>openComm(sel.value);
 document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!panel.contains(e.target)&&!button.contains(e.target))hidePicker();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')hidePicker();});
 // Same-origin iframe calls this synchronously during native drag and resize. CSS clipping
 // affects hit testing, leaving the notebook editable outside the native rectangles.
 window.__cdR14Regions=(source,rects)=>{if(source!==frame().contentWindow||!Array.isArray(rects))return;const w=frame().clientWidth,h=frame().clientHeight;const paths=[];
  for(const r of rects.slice(0,12)){if(!Array.isArray(r)||r.length!==4||!r.every(Number.isFinite))continue;const [x,y,X,Y]=r;const a=Math.max(0,Math.floor(x)),b=Math.max(0,Math.floor(y)),c=Math.min(w,Math.ceil(X)),d=Math.min(h,Math.ceil(Y));if(c>a&&d>b)paths.push(`M${a} ${b}H${c}V${d}H${a}Z`);}
  // A full-viewport clip still creates a clipping layer in WebKit. Remove it during adjustment.
  const full=rects.some(r=>Array.isArray(r)&&r.length===4&&r.every(Number.isFinite)&&r[0]<=0&&r[1]<=0&&r[2]>=w-1&&r[3]>=h-1);
  frame().style.clipPath=full?'none':paths.length?`path('${paths.join(' ')}')`:'inset(100%)';frame().style.pointerEvents=paths.length?'auto':'none';
 };
 window.addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==frame().contentWindow)return;const d=e.data||{};
  if(d.type==='cd-r13-ready'){ready=true;if(pendingOpen){send('cd-r13-open',{key:pendingOpen});pendingOpen='';}if(pendingNotice){send('cd-r14-notice',pendingNotice);pendingNotice=null;}}
  if(d.type==='cd-r13-opened'){target=d.key;hidePicker();}
  if(d.type==='cd-r13-close'){target='';}
  if(d.type==='cd-r13-error'){panel.hidden=false;status('通讯：'+String(d.message||'打开失败'));}
 });
}
