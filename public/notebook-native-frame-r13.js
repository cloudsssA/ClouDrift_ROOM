(() => {
  let active=false, serial=0, loading=false, ready=false, lastRegions='';
  let headerPointer=null;
  const emit=(type,more={})=>parent.postMessage({type,...more},location.origin);
  const drawer=document.getElementById('commDrawer'),banner=document.getElementById('commToastBanner');
  function regions(){
    const rects=[]; const add=el=>{const r=el.getBoundingClientRect();if(r.width&&r.height)rects.push([r.left,r.top,r.right,r.bottom]);};
    // Native adjustment/drag needs an un-clipped viewport for pointer capture across iframe edges.
    const adjusting=drawer.classList.contains('open') && (headerPointer!==null || ['adjust-mode','dragging','resizing','bg-adjust-mode'].some(c=>drawer.classList.contains(c)));
    if(adjusting || document.querySelector('.modal-backdrop.open'))rects.push([0,0,innerWidth,innerHeight]);
    else {if(drawer.classList.contains('open')){add(drawer);for(const el of drawer.querySelectorAll('.chat-gear-popover.open'))add(el);}if(banner.classList.contains('show'))add(banner);for(const el of document.querySelectorAll('.chat-bubble-ctx-menu.show'))add(el);}
    const sig=JSON.stringify(rects);if(sig!==lastRegions){lastRegions=sig;try{parent.__cdR14Regions(window,rects);}catch{}}
  }
  // Expand before the native header captures a pointer; release even if the gesture is cancelled.
  const header=drawer.querySelector('.im-header');
  header.addEventListener('pointerdown',e=>{if(e.target.closest('button')||(e.pointerType==='mouse'&&e.button!==0))return;headerPointer=e.pointerId;regions();},true);
  const release=e=>{if(e.pointerId===headerPointer){headerPointer=null;regions();}};
  for(const event of ['pointerup','pointercancel','lostpointercapture'])header.addEventListener(event,release);
  window.addEventListener('blur',()=>{headerPointer=null;regions();});
  // Geometry can change during native CSS transitions and pointer capture; update the clip only as needed.
  const loop=()=>{regions();requestAnimationFrame(loop);};requestAnimationFrame(loop);
  async function init(){const r=await fetch('/api/config',{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);appConfig={...appConfig,...await r.json()};if(appConfig.soloMode)throw Error('单人模式下通讯不可用');document.documentElement.style.setProperty('--accent',appConfig.accentColor||'#d97706');ready=true;emit('cd-r13-ready');}
  async function contact(key){const r=await fetch('/api/contacts',{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);const rows=await r.json();const friend=rows.find(c=>c.key===key);if(!friend)throw Error('联系人不存在');return friend;}
  async function open(key){const v=++serial;active=true;try{if(!ready)throw Error('通讯尚未初始化');const friend=await contact(key);if(v!==serial||!active)return;await window.openFriend(friend);if(v===serial&&active){emit('cd-r13-opened',{key:friend.key});regions();}}catch(e){if(v===serial)emit('cd-r13-error',{message:e.message});}}
  let noticeSerial=0;
  async function notice({key,title,text}){const v=++noticeSerial;try{const friend=await contact(key);if(v!==noticeSerial)return;
    const replied=String(title).includes('已回复');let preview=text;
    if(replied){try{const r=await fetch(chatURL('',key),{cache:'no-store'});if(r.ok){const d=await r.json(),m=[...(d.data||[])].reverse().find(x=>x.role==='assistant');if(m){let content=m.content;try{const mm=JSON.parse(content);if(mm.__mm)content=mm.text||'发来一条语音或图片';}catch{}preview=String(content||text).slice(0,180);}}}catch{}if(v!==noticeSerial)return;}
    try{const top=parent.document.querySelector('.topbar').getBoundingClientRect().bottom;document.documentElement.style.setProperty('--r14-toast-top',Math.max(16,Math.ceil(top+6))+'px');}catch{}
    showCommBanner(replied?`${friend.name} 发来一条通讯`:title,preview,replied,{onClick:()=>open(friend.key)});
    document.getElementById('toastAvatar').innerHTML=renderAvatarHtml(friend.avatar,friend.name);regions();if(active&&key===chatKey())poll();
  }catch(e){emit('cd-r13-error',{message:e.message});}}
  async function poll(){if(!active||loading||!ready||!chatKey()||window.ChatPro?.hasPendingChat())return;const v=serial,key=chatKey();loading=true;try{const r=await fetch(chatURL(''),{cache:'no-store'});if(!r.ok)return;const data=await r.json();if(!active||v!==serial||key!==chatKey()||data.activeCharKey!==key||window.ChatPro?.hasPendingChat())return;const rows=data.data||[],sig=a=>JSON.stringify(a.map(x=>[x.id,x.content]));if(sig(rows)!==sig(chatHistory)){const box=document.getElementById('imMessagesList'),atBottom=box.scrollHeight-box.scrollTop-box.clientHeight<80,top=box.scrollTop;chatHistory=rows;renderChatMessages(rows);if(!atBottom)box.scrollTop=top;}}catch{}finally{loading=false;}}
  window.addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==parent)return;const d=e.data||{};if(d.type==='cd-r13-open')open(d.key);if(d.type==='cd-r14-notice')notice(d);if(d.type==='cd-r13-hide'){active=false;serial++;drawer.classList.remove('open');regions();}if(d.type==='cd-r13-refresh')poll();});
  new MutationObserver(()=>{if(!drawer.classList.contains('open')&&active){active=false;serial++;}regions();}).observe(drawer,{attributes:true,attributeFilter:['class','style']});
  setInterval(poll,4000);init().catch(e=>emit('cd-r13-error',{message:e.message}));
})();
