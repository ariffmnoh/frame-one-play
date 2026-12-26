// Akaun pemain: log masuk Google, dan progress yang sama di semua peranti.
// Progress dalam phone sentiasa yang utama masa main. Pelayan simpan salinan bernombor (v), dan menolak tulisan daripada peranti yang belum ada nombor terkini,
// jadi satu peranti tak boleh padam kemajuan peranti lain tanpa pemain memilih sendiri.
// Gambar tak dihantar: ia besar dan kekal dalam phone yang mengambilnya.
import {PELAYAN,adaAwan,hantarJ,panggil} from './awan.js';
const KS='frameone-rimba',K={sesi:'teroka-sesi',sg:'teroka-segerak',masuk:'teroka-masuk',sal:'teroka-salinan'};
const baca=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}},tulis=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,typeof v==='string'?v:JSON.stringify(v));return true}catch{return false}};
const rawak=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),v=>v.toString(16).padStart(2,'0')).join('');
const sha=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),v=>v.toString(16).padStart(2,'0')).join('');
const cap=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}return(a>>>0).toString(36)+(b>>>0).toString(36)+s.length};
export const peranti=()=>matchMedia('(pointer:coarse)').matches?'phone':'laptop';
// browser dalam app lain: Google menolak log masuk di sini, dan simpanannya terpisah dari Chrome
export const dalamApp=(u=navigator.userAgent)=>/; wv\)|FBAN|FBAV|Instagram|Barcelona|Line\/|TikTok|musical_ly|BytedanceWebview|Twitter|Telegram/i.test(u);
export const adaLogin=()=>adaAwan()&&!!PELAYAN.google&&!!globalThis.crypto?.subtle;
// gambar kosong untuk rekod yang gambarnya ada dalam phone lain
export const TIADA='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="160"><rect width="240" height="160" fill="#39422f"/><path d="M78 108l26-30 18 19 13-13 27 24M78 50h84v62H78z" fill="none" stroke="#8d9778" stroke-width="5" stroke-linejoin="round"/><circle cx="143" cy="69" r="7" fill="#8d9778"/></svg>');
// tetapan yang ikut peranti, bukan pemain
const SENDIRI=['hias','gq','fp','sv','iy','gy'];
// buang gambar dan nombor gambar. Yang tinggal hanya angka dan nama
export function kurus(o,at=true){if(Array.isArray(o))return o.map(v=>kurus(v,false));if(!o||typeof o!=='object')return o;const g=typeof o.th==='string',r={};for(const k in o){if(k==='th'&&g||at&&SENDIRI.includes(k))continue;const v=o[k];if(typeof v==='string'&&v.startsWith('data:'))continue;r[k]=g&&k==='p'&&typeof v==='number'?0:v&&typeof v==='object'?kurus(v,false):v}return r}
// pasang semula gambar yang memang ada dalam peranti ni pada progress dari pelayan
export function pasangTh(b,l){l=l||{};for(const k of SENDIRI)if(l[k]!==undefined)b[k]=l[k];
  for(const k in b.best||{}){const q=b.best[k],o=l.best?.[k];if(q&&typeof q==='object')q.th=o?.th&&o.s===q.s?o.th:TIADA}
  for(const k in b.ik||{}){const q=b.ik[k],o=l.ik?.[k];if(q&&typeof q==='object')q.th=o?.th&&o.kg===q.kg?o.th:TIADA}
  const H=new Map((l.tp?.hs||[]).map(e=>[e.t,e]));if(l.tp?.be)H.set(l.tp.be.t,l.tp.be);for(const e of[...(b.tp?.hs||[]),...(b.tp?.be&&typeof b.tp.be==='object'?[b.tp.be]:[])]){const o=H.get(e.t);e.p=o?.p||0;e.th=o?.th||TIADA}
  if(b.iklan)b.iklan=b.iklan.filter(a=>a.jenis==='ikan'||(l.iklan||[]).some(q=>q.id===a.id&&q.ref===a.ref)).map(a=>({...a,th:(l.iklan||[]).find(q=>q.id===a.id)?.th||''}));return b}
// ringkasan untuk skrin pilih
export const ringkas=S=>({rm:Math.round(S?.rm||0),ikan:Object.values(S?.ik||{}).reduce((a,b)=>a+(b?.n||0),0),gambar:S?.st?.n||0,lencana:Object.keys(S?.ach||{}).length,kumbang:(S?.mlm?.kb||[]).length});
export const kosong=S=>{const r=ringkas(S);return!r.ikan&&!r.gambar&&!r.lencana&&!r.kumbang&&!Object.keys(S?.mlm?.b||{}).length};
// jsonb di pelayan menyusun semula medan, jadi susun sebelum membandingkan
function susun(o){if(Array.isArray(o))return o.map(susun);if(!o||typeof o!=='object')return o;return Object.fromEntries(Object.keys(o).sort().map(k=>[k,susun(o[k])]))}
// inti: hanya benda yang berubah sebab pemain buat sesuatu. Ikan membesar, tawaran pasar dan pertukaran hari berlaku sendiri,
// jadi laptop yang ditinggalkan terbuka tak dikira ada kemajuan dan tak bergaduh dengan phone yang sedang dimainkan
const INTI=['rm','pts','joran','kam','tank','tanks','um','bg','beg','gn','sm','ach','zone','round','st','kolam','up','dk','srt','nm','pu'];
export function inti(S){const o={};for(const k of INTI)if(S[k]!==undefined)o[k]=S[k];o.best=Object.entries(S.best||{}).map(([k,b])=>[k,b?.s]);o.ik=Object.entries(S.ik||{}).map(([k,b])=>[k,b?.n,b?.kg]);o.ikan=(S.ikan||[]).map(f=>[f.id,f.k,f.loc,f.tg,f.nm,f.fv,f.mk]);const m=S.mlm;if(m){const{h,...l}=m;o.mlm=l}const t=S.tp;if(t)o.tp=[t.n,t.hs?.[0]?.t,t.bj];if(S.adik)o.adik=[S.adik.j,S.adik.n,S.adik.b];return JSON.parse(JSON.stringify(o))}
const capI=S=>cap(JSON.stringify(susun(inti(S))));
export class Akaun{
  // S, kunci() (hentikan simpanan tempatan sebelum muat semula), sedia() (selamat untuk muat semula atau tanya?), muat() (muat semula halaman), cb: {ubah(), konflik(), kata(jenis)}
  constructor(o){Object.assign(this,o);this.s=baca(K.sesi);this.st='';this.kf=null;this.kotor=1;this.tl=0;this.cuba=0;if(!adaLogin()){this.s=null;return}this.terima=this.balikGoogle();
    document.addEventListener('visibilitychange',()=>{if(document.hidden)this.sorok();else this.segerak()});addEventListener('pagehide',()=>this.sorok());addEventListener('online',()=>{this.cuba=0;this.segerak()});setInterval(()=>this.detik(),5000)}
  get masuk(){return!!this.s}
  get meta(){const m=baca(K.sg);return m&&m.uid===this.s?.uid?m:null}
  get salinan(){const q=baca(K.sal);return q?.d?q:null}
  tanda(st){if(this.st!==st){this.st=st;this.cb.ubah?.()}}
  isi(){return{d:kurus(this.S),h:capI(this.S)}}
  // ---- log masuk: pergi ke Google, kemudian balik ke sini dengan token dalam #
  alamat(){return location.origin+location.pathname.replace(/index\.html$/,'')}
  async pergi(){const n=rawak(20),st=rawak(16);if(!tulis(K.masuk,{n,st,t:Date.now()}))throw new Error('simpanan');this.simpan?.();const q=new URLSearchParams({client_id:PELAYAN.google,response_type:'id_token',scope:'openid email',redirect_uri:this.alamat(),nonce:await sha(n),state:st,prompt:'select_account'});location.assign(PELAYAN.gmasuk+'?'+q)}
  async balikGoogle(){const h=new URLSearchParams(location.hash.slice(1));if(!h.has('state')||!(h.has('id_token')||h.has('error')))return;const m=baca(K.masuk);tulis(K.masuk,null);try{history.replaceState(null,'',location.pathname+location.search)}catch{}
    if(!m||m.st!==h.get('state')||Date.now()-m.t>18e5){this.kata='gagal';return}if(!h.get('id_token')){this.kata=h.get('error')==='access_denied'?'':'gagal';return}
    this.st='masuk';for(let i=0;i<3;i++)try{this.simpanSesi(await hantarJ('/auth/v1/token?grant_type=id_token',{provider:'google',id_token:h.get('id_token'),nonce:m.n},{ms:15000}));this.kata='masuk';this.st='';return}catch(e){if(e.kod>=400&&e.kod<500&&e.kod!==429||i===2){this.kata=e.kod?'gagal':'tiada';this.st='';return}await new Promise(q=>setTimeout(q,1500))}}
  simpanSesi(r){if(!r?.access_token||!r.refresh_token||!r.user?.id)throw Object.assign(new Error('sesi'),{kod:400});this.s={at:r.access_token,rt:r.refresh_token,tm:Date.now()+(r.expires_in||3600)*1000,uid:r.user.id,em:r.user.email||''};tulis(K.sesi,this.s)}
  // token yang masih hidup. Tab lain mungkin dah memperbaharui, jadi baca semula dulu
  async tok(){if(!this.s)throw Object.assign(new Error('sesi'),{kod:401});const l=baca(K.sesi);if(l?.uid===this.s.uid&&l.tm>this.s.tm)this.s=l;if(this.s.tm-Date.now()>6e4)return this.s.at;
    return this.bh=this.bh||(async()=>{try{this.simpanSesi(await hantarJ('/auth/v1/token?grant_type=refresh_token',{refresh_token:this.s.rt}));return this.s.at}catch(e){if(e.kod===400||e.kod===401||e.kod===403){this.s=null;tulis(K.sesi,null);this.tanda('tamat')}throw e}finally{this.bh=null}})()}
  async rpc(f,b){try{return await panggil(f,b,{tok:await this.tok(),ms:12000})}catch(e){if(e.kod===401&&this.s){this.s.tm=0;return panggil(f,b,{tok:await this.tok(),ms:12000})}throw e}}
  // ---- penyegerakan
  ubahS(){this.kotor=1}
  async segerak(){if(!this.s||this.kf||this.tg||this.jl)return;this.jl=1;try{const m=this.meta;await this.nilai(await this.rpc('awan_ambil',{p_v:m?.v||0}),this.isi(),m)}catch(e){this.gagal(e)}finally{this.jl=0}this.detik()}
  // r: jawapan pelayan, q: keadaan peranti ni, m: keadaan masa kali terakhir kedua-duanya sama
  async nilai(r,q,m){if(!r.v){const l=baca(K.sg);if(l&&l.uid!==this.s.uid&&!kosong(this.S))return this.tanya({v:0,data:null});return this.tolak(0,q)}
    if(m&&r.v===m.v)return q.h!==m.h?this.tolak(m.v,q):this.siap();
    const h=capI(r.data);if(h===q.h){this.catat(r.v,h);return this.siap()}
    // tulisan kita sendiri yang jawapannya tak sempat sampai, contohnya skrin ditutup
    if(m?.hh&&h===m.hh){this.catat(r.v,h);return this.tolak(r.v,q)}
    if(m?q.h===m.h:kosong(this.S))this.tg=r;else this.tanya(r)}
  async tolak(v,q){this.tanda('hantar');this.kotor=0;this.tl=Date.now();const m=this.meta;if(m)tulis(K.sg,{...m,hh:q.h});const r=await this.rpc('awan_simpan',{p_v:v,p_data:q.d,p_peranti:peranti()});if(r.ok){this.catat(r.v,q.h);this.siap()}else await this.nilai(r,q,this.meta)}
  catat(v,h){tulis(K.sg,{uid:this.s.uid,v,h,t:Date.now()})}
  siap(){this.cuba=0;this.nt=0;this.tanda('siap');this.cb.ubah?.()}
  gagal(e){this.kotor=1;if(!this.s)return;if(e.teks?.includes('terlalu kerap')){this.nt=0;clearTimeout(this.ul);this.ul=setTimeout(()=>this.segerak(),2300);return}this.cuba++;this.nt=Date.now()+Math.min(3e5,8000*2**Math.min(6,this.cuba));this.tanda(e.kod?'ralat':'tiada')}
  // setiap lima saat: muatkan progress baru, tanya, atau hantar bila ada perubahan
  detik(){if(!this.s||this.jl)return;if(this.tg){const m=this.meta;if(m?capI(this.S)!==m.h:!kosong(this.S)){const r=this.tg;this.tg=null;this.tanya(r)}else{if(this.sedia())this.guna(this.tg);return}}if(this.kf){if(!this.kf.tj&&this.sedia()){this.kf.tj=1;this.cb.konflik?.(this.kf)}return}
    if(document.hidden||this.nt&&Date.now()<this.nt)return;if(this.cuba)return void this.segerak();if(this.kotor&&Date.now()-this.tl>6e4)this.hantar()}
  async hantar(){if(!this.s||this.kf||this.tg||this.jl)return;const m=this.meta;if(!m)return this.segerak();const q=this.isi();this.kotor=0;if(q.h===m.h)return;this.jl=1;try{await this.tolak(m.v,q)}catch(e){this.gagal(e)}finally{this.jl=0}}
  // skrin ditutup: hantar sekali lagi tanpa menunggu jawapan
  sorok(){if(!this.s||this.kf||this.tg||this.jl||this.s.tm-Date.now()<1e4||Date.now()-this.tl<2500)return;const m=this.meta;if(!m)return;const q=this.isi();if(q.h===m.h)return;const b={p_v:m.v,p_data:q.d,p_peranti:peranti()};tulis(K.sg,{...m,hh:q.h});if(JSON.stringify(b).length>6e4)return;this.jl=1;this.tl=Date.now();panggil('awan_simpan',b,{tok:this.s.at,kekal:true}).then(r=>{if(r.ok){this.catat(r.v,q.h);this.siap()}}).catch(()=>{}).finally(()=>this.jl=0)}
  tanya(r){this.kf={...r,tj:0};this.tanda('pilih')}
  // pilih: 'sini' = progress dalam peranti ni, 'akaun' = progress di pelayan. Yang tak dipilih disimpan sebagai salinan dalam peranti ni
  async pilih(k){const r=this.kf;if(!r)return true;if(k==='akaun'){this.kf=null;this.guna(r);return true}
    this.jl=1;try{const q=this.isi(),b=await this.rpc('awan_simpan',{p_v:r.v,p_data:q.d,p_peranti:peranti()});if(!b.ok){this.kf={...b,tj:1};return false}if(r.data)tulis(K.sal,{t:Date.now(),d:r.data});this.kf=null;this.catat(b.v,q.h);this.siap();return true}catch(e){this.gagal(e);return false}finally{this.jl=0}}
  salin(){const t=Date.now();let d=null;try{d=JSON.parse(JSON.stringify(this.S))}catch{}return d&&!kosong(d)?tulis(K.sal,{t,d})||tulis(K.sal,{t,d:kurus(d,false)}):false}
  // ganti progress dalam peranti ni, kemudian muat semula halaman supaya semuanya bermula dari yang baru
  guna(r,catat=true){this.tg=null;const m=this.meta;if(!(m&&m.h===this.isi().h))this.salin();this.kunci();const b=r.data?pasangTh(JSON.parse(JSON.stringify(r.data)),this.S):null;if(b?!tulis(KS,b):!tulis(KS,null)){tulis(KS,kurus(this.S,false));return this.muat()}if(catat&&this.s){if(b)tulis(K.sg,{uid:this.s.uid,v:r.v,h:'',t:Date.now(),br:1});else tulis(K.sg,{uid:this.s.uid,v:0,h:'',t:Date.now()})}this.muat()}
  // selepas muat semula, permainan menambah medan yang belum ada. Kira semula cap supaya ia tak dianggap perubahan pemain
  async mula(){await this.terima;const m=this.meta;if(m?.br)tulis(K.sg,{...m,br:undefined,h:this.isi().h});if(this.s)this.segerak()}
  pulih(){const q=this.salinan;if(!q)return;const k=this.S;let d=null;try{d=JSON.parse(JSON.stringify(k))}catch{}this.kunci();const m=this.meta;tulis(KS,pasangTh(q.d,k));tulis(K.sal,{t:Date.now(),d})||tulis(K.sal,{t:Date.now(),d:kurus(d,false)});if(m)tulis(K.sg,{...m,h:'pulih'});this.muat()}
  async keluar(){const t=this.s?.at;await this.hantar().catch(()=>{});this.s=null;this.kf=this.tg=null;tulis(K.sesi,null);this.tanda('');if(t)hantarJ('/auth/v1/logout?scope=local',{},{tok:t}).catch(()=>{})}
  async padam(){await this.rpc('awan_padam',{});this.s=null;this.kf=this.tg=null;tulis(K.sesi,null);tulis(K.sg,null);this.tanda('')}
}
