// Pelayan Teroka (Supabase, projek teroka). Kunci ini kunci awam: ia hanya boleh memanggil fungsi dalam pelayan/*.sql
// Kosong bermakna carta hanya guna rekod sendiri dan rekod kawan yang dihantar melalui link
// google: Client ID log masuk Google (awam, bukan rahsia). Kosong bermakna butang log masuk tak ditunjuk
export const PELAYAN={url:'https://rmjcexgytsgwstljtvlz.supabase.co',kunci:'sb_publishable_8wlMPWXhqI5yoTCNepUYeQ_6yxc9hZ6',google:'',gmasuk:'https://accounts.google.com/o/oauth2/v2/auth'};
// ujian dalam komputer pembangun sahaja
if(location.hostname==='127.0.0.1'){const p=new URLSearchParams(location.search).get('ak');if(/^\d+$/.test(p||'')){PELAYAN.url='http://127.0.0.1:'+p;PELAYAN.google='ujian';PELAYAN.gmasuk=PELAYAN.url+'/google'}}
// salinan di Claude tak dibenarkan menghubungi pelayan luar, jadi carta dunia hanya ada di website
const SEKAT=/claude/i.test(location.hostname);
export const adaAwan=()=>!SEKAT&&!!(PELAYAN.url&&PELAYAN.kunci);
// hantar JSON. Ralat membawa .kod (status HTTP, 0 bila tiada internet) dan .teks
export async function hantarJ(laluan,b,o={}){const c=new AbortController(),t=setTimeout(()=>c.abort(),o.ms||9000);try{const r=await fetch(PELAYAN.url+laluan,{method:'POST',headers:{apikey:PELAYAN.kunci,'Content-Type':'application/json',...o.tok&&{Authorization:'Bearer '+o.tok}},body:JSON.stringify(b),signal:c.signal,keepalive:!!o.kekal});const s=await r.text();if(!r.ok)throw Object.assign(new Error(laluan+' '+r.status),{kod:r.status,teks:s.slice(0,300)});return s?JSON.parse(s):null}catch(e){if(e.kod==null)e.kod=0;throw e}finally{clearTimeout(t)}}
export const panggil=(f,b,o)=>hantarJ('/rest/v1/rpc/'+f,b,o);
