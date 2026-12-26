// Pelayan carta dunia (Supabase, projek teroka). Kunci ini kunci awam: ia hanya boleh memanggil tiga fungsi dalam pelayan/carta.sql
// Kosong bermakna carta hanya guna rekod sendiri dan rekod kawan yang dihantar melalui link
export const PELAYAN={url:'https://rmjcexgytsgwstljtvlz.supabase.co',kunci:'sb_publishable_8wlMPWXhqI5yoTCNepUYeQ_6yxc9hZ6'};
// salinan di Claude tak dibenarkan menghubungi pelayan luar, jadi carta dunia hanya ada di website
const SEKAT=/claude/i.test(location.hostname);
export const adaAwan=()=>!SEKAT&&!!(PELAYAN.url&&PELAYAN.kunci);
export async function panggil(f,b){const c=new AbortController(),t=setTimeout(()=>c.abort(),9000);try{const r=await fetch(`${PELAYAN.url}/rest/v1/rpc/${f}`,{method:'POST',headers:{apikey:PELAYAN.kunci,'Content-Type':'application/json'},body:JSON.stringify(b),signal:c.signal});if(!r.ok)throw new Error(f+' '+r.status);const s=await r.text();return s?JSON.parse(s):null}finally{clearTimeout(t)}}
