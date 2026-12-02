// Client-generated correlation ID; no automatic POST retry after transport failure.
export function requestId(){const b=new Uint8Array(16);crypto.getRandomValues(b);return Array.from(b,x=>x.toString(16).padStart(2,'0')).join('');}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
export async function awaitReceipt(id,onUpdate){for(let i=0;i<65;i++){try{const r=await fetch('/api/diagnostics/share/'+encodeURIComponent(id),{cache:'no-store'});if(r.ok){const data=await r.json();onUpdate?.(data);if(data.state!=='processing')return data;}}catch{}await wait(i<5?1000:3000);}return null;}
