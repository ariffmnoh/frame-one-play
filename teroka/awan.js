// Pelayan carta. Kosong bermakna carta hanya guna rekod sendiri dan rekod kawan yang dihantar melalui link
export const PELAYAN={url:'',kunci:''};
export const adaAwan=()=>!!(PELAYAN.url&&PELAYAN.kunci);
export async function panggil(f,b){const c=new AbortController(),t=setTimeout(()=>c.abort(),9000);try{const r=await fetch(`${PELAYAN.url}/rest/v1/rpc/${f}`,{method:'POST',headers:{apikey:PELAYAN.kunci,'Content-Type':'application/json'},body:JSON.stringify(b),signal:c.signal});if(!r.ok)throw new Error(f+' '+r.status);const s=await r.text();return s?JSON.parse(s):null}finally{clearTimeout(t)}}
