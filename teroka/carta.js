// Carta ikan paling besar: rekod sendiri, rekod kawan yang masuk melalui link, dan carta dunia bila pelayan ada
import {$L} from './bahasa.js';
import {ik} from './ikon.js';
import {IKAN,panjang} from './ikan.js';
import {LAMAN,b64} from './urusserangga.js';
import {adaAwan,panggil} from './awan.js';
const JNS=Object.keys(IKAN),HAD=60,HADP=50;
const acak=n=>{const a='abcdefghijklmnopqrstuvwxyz0123456789',u=crypto.getRandomValues(new Uint8Array(n));return Array.from(u,v=>a[v%36]).join('')};
const nama=x=>String(x??'').replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e<>]/g,'').trim().slice(0,14);
const gram=(k,g)=>{g=Math.round(+g);return IKAN[k]&&g>0&&g<=IKAN[k].w[1]*1000?g:0};
const cmI=(k,g)=>Math.round(panjang(k,g/1000)*100);
export const berat=g=>{const v=g/1000;return(v<10?+v.toFixed(2):+v.toFixed(1))+' kg'};
export const kodRekod=(id,n,r)=>b64.e(JSON.stringify([1,id,n,Object.entries(r)]));
export const bacaRekod=s=>{try{const q=JSON.parse(b64.d(String(s).slice(0,900)));if(q[0]!==1||!/^[a-z0-9]{10}$/.test(q[1])||!nama(q[2])||!Array.isArray(q[3]))return null;const r={};for(const[k,g]of q[3].slice(0,JNS.length))if(gram(k,g))r[k]=gram(k,g);return Object.keys(r).length?{id:q[1],n:nama(q[2]),r}:null}catch{return null}};
export class UrusCarta{
  // S, save, $, el, snd, vib, notis, sheet, rumah, gik(k), kongsi(teks,url,tempat)
  constructor(o){Object.assign(this,o);const S=this.S;S.crt={id:acak(10),kn:acak(32),m:0,kw:{},sg:'',...S.crt};this.k='';this.md='';this.w={};this.$('crx').onclick=()=>{if(this.md){this.md='';this.lukis()}else this.sheet(null)}}
  get c(){return this.S.crt}
  rekod(){const r={};for(const k of JNS){const b=this.S.ik[k],g=b&&gram(k,Math.min(b.kg,IKAN[k].w[1])*1000);if(g)r[k]=g}return r}
  // satu baris seorang: ikan paling berat dia, semua spesies atau satu spesies sahaja
  baris(k=''){const P=new Map(),c=this.c,isi=(id,n,j,g,o)=>{const q=P.get(id);if(!q||g>q.g)P.set(id,{id,n,k:j,g,...q&&{ak:q.ak,kw:q.kw},...o})},orang=(id,n,r,o)=>{for(const j in r)if(!k||j===k)isi(id,n,j,r[j],o)};
    for(const id in c.kw)orang(id,c.kw[id].n,c.kw[id].r,{kw:1});for(const b of this.w[k]?.L||[])if(b.id!==c.id)isi(b.id,b.n,b.k,b.g,{});orang(c.id,this.S.nm||$L('Kau'),this.rekod(),{ak:1});
    const L=[...P.values()].sort((a,b)=>b.g-a.g),w=this.w[k];L.forEach((b,i)=>b.no=i+1);
    // kau di luar senarai teratas: nombor sebenar datang dari pelayan
    const J=L.at(-1);if(J?.ak&&w?.L?.length>=HADP)J.no=Math.max(J.no,w.no||0);return L}
  // 0 = belum tahu: carta dunia belum sampai, atau kau di luar senarai teratas
  tempat(k){if(adaAwan()&&(!this.c.m||!this.w[k]?.L))return 0;const L=this.baris(k),i=L.findIndex(b=>b.ak);return i<0||L.length<2||i===L.length-1&&this.w[k]?.L?.length>=HADP?0:L[i].no}
  // ---- pelayan
  async ambil(k){const w=this.w[k]=this.w[k]||{};if(!adaAwan()||w.jln||Date.now()-(w.t||0)<45e3)return;w.jln=1;try{const L=await panggil('carta',{p_jenis:k||null,p_id:this.c.m?this.c.id:null,p_had:HADP});w.L=(L||[]).map(b=>({id:String(b.id),n:nama(b.nama)||'?',k:b.jenis,g:gram(b.jenis,b.gram),no:+b.no})).filter(b=>b.g);w.no=w.L.find(b=>b.id===this.c.id)?.no||0;w.t=Date.now();w.x=0}catch{w.x=1;w.t=Date.now()-3e4}w.jln=0;if(this.bk&&this.k===k&&!this.md)this.lukis();if(!k)this.papan()}
  // pulangkan false hanya bila memang gagal. Pelayan terima sekali setiap dua saat, jadi cuba sekali lagi selepas itu
  async hantar(){const c=this.c,r=this.rekod(),sg=JSON.stringify([this.S.nm,r]);if(!adaAwan()||!c.m||this.hj||c.sg===sg||!Object.keys(r).length)return true;this.hj=1;let ok=false;for(let i=0;i<2&&!ok&&c.m;i++){if(i)await new Promise(q=>setTimeout(q,2600));try{await panggil('hantar_rekod',{p_id:c.id,p_kunci:c.kn,p_nama:this.S.nm,p_rekod:r});ok=true}catch{}}this.hj=0;if(ok){c.sg=sg;this.save();for(const k in this.w)this.w[k].t=0;this.ambil(this.bk?this.k:'')}return ok}
  async padam(){await panggil('buang_rekod',{p_id:this.c.id,p_kunci:this.c.kn});this.c.m=0;this.c.sg='';this.w={};this.save()}
  // ---- skrin
  buka(k=''){this.k=k;this.md='';this.sheet('crt');this.bk=true;this.lukis();this.ambil(k);this.hantar()}
  tutup(){this.bk=false}
  lukis(){const{$,el}=this,B=$('crb');$('crt').classList.toggle('nm',!!this.md);if(this.md)return this.lukisNama();
    const L=this.baris(this.k),a=el('div','crk'),r=el('div','crl'),T=L[0],w=this.w[this.k]||{};
    const kd=el('div','kdw crw');if(T){const g=el('div','crg');g.style.backgroundImage=`url(${this.gik(T.k)})`;const m=ik(el('span','crm'),'mahkota');kd.append(m,g,el('b','',T.ak?this.S.nm||$L('Kau'):T.n),el('strong','',berat(T.g)),el('span','',`${IKAN[T.k].n}, ${cmI(T.k,T.g)} cm`))}else kd.append(el('p','',this.k?$L`Belum ada yang dapat ${IKAN[this.k].n}.`:$L('Belum ada ikan. Pancing seekor dulu.')));a.append(kd);
    const z=el('div','crz'),h=ik(el('button'),'hantar',$L('Hantar rekod pada kawan'));h.disabled=!Object.keys(this.rekod()).length;h.onclick=()=>{this.md='kawan';this.lukis()};
    if(adaAwan()){const j=this.c.m?ik(el('button'),'pensel',$L('Tukar nama')):el('button','ut',$L('Masuk carta'));j.onclick=()=>{this.md='dunia';this.lukis()};z.append(j)}z.append(h);a.append(z);
    // pilih spesies
    const s=el('div','crs'),mk=(k,l)=>{const b=el('button');b.setAttribute('aria-label',l);b.setAttribute('aria-pressed',this.k===k);b.onclick=()=>{this.sx=s.scrollLeft;this.k=k;this.snd.burst(.04,560,1,.05,0);this.lukis();this.ambil(k)};return b};s.append(ik(mk('',$L('Semua ikan')),'mahkota',$L('Semua ikan')));const tg=[];for(const k of JNS){const b=mk(k,IKAN[k].n),g=el('i');b.append(g);if(!this.baris(k).length)b.classList.add('ks');tg.push([g,k]);s.append(b)}
    const isi=()=>{const q=tg.shift();if(!q||!q[0].isConnected)return;q[0].style.backgroundImage=`url(${this.gik(q[1])})`;tg.length&&(this.gd?.has(q[1])?isi():setTimeout(isi,0));(this.gd=this.gd||new Set).add(q[1])};
    const u=el('div','cru');u.append(...L.slice(0,HAD).map(b=>{const c=el('div','crb'+(b.ak?' ak':'')),g=el('i'),t=el('span','crn');g.style.backgroundImage=`url(${this.gik(b.k)})`;t.append(el('b','',b.ak?this.S.nm||$L('Kau'):b.n));if(!this.k)t.append(el('span','',IKAN[b.k].n));c.append(el('em','',b.no),g,t,el('span','crc',cmI(b.k,b.g)+' cm'),el('strong','',berat(b.g)));if(b.kw){const x=ik(el('button','crp'),'padam',$L`Buang ${b.n}`);x.onclick=e=>{e.stopPropagation();delete this.c.kw[b.id];this.save();this.papan();this.lukis()};c.append(x);c.onclick=()=>c.classList.toggle('bk')}return c}));
    if(adaAwan()&&!this.c.m&&L.length)u.append(el('p','crh',$L('Tekan Masuk carta kalau nak orang lain nampak rekod kau.')));else if(L.length===1&&L[0].ak)u.append(el('p','crh',$L('Baru kau seorang. Hantar link pada kawan, rekod dia masuk sini bila dia balas.')));
    if(this.k&&T){const I=IKAN[this.k];r.append(s,el('h3','',I.n))}else r.append(s);r.append(u);if(w.x)r.append(el('p','crh',$L('Carta dunia tak dapat dibuka sekarang. Ini rekod dalam phone kau.')));B.replaceChildren(a,r);s.scrollLeft=this.sx||0;isi()}
  lukisNama(){const{$,el}=this,d=this.md==='dunia',B=$('crb'),r=el('div','crq'),i=el('input');i.value=this.S.nm||'';i.maxLength=14;i.placeholder=$L('Nama panggilan');i.setAttribute('aria-label',$L('Nama panggilan'));i.spellcheck=false;i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')i.blur()};i.onkeyup=e=>e.stopPropagation();
    const y=d?el('button','ut',this.c.m?$L('Simpan nama'):$L('Masuk carta')):ik(el('button','ut'),'hantar',$L('Hantar link')),z=el('div','btn2');y.onclick=()=>{const n=nama(i.value);if(!n){i.focus();return this.notis($L('Tulis nama kau dulu.'))}this.S.nm=n;if(d){this.c.m=1;this.save();this.md='';this.lukis();this.hantar().then(ok=>{if(!ok)this.notis($L('Tak dapat sambung. Rekod kau dihantar sendiri bila ada internet.'))});return}this.save();const R=this.rekod(),k=Object.keys(R).sort((a,b)=>R[b]-R[a])[0];this.kongsi($L`${n} dapat ${IKAN[k].n.toLowerCase()} ${berat(R[k])}. Ikan kau berapa kilo?`,LAMAN+'?r='+kodRekod(this.c.id,n,R),r)};
    z.append(y);if(d&&this.c.m){const x=el('button','',$L('Keluar dari carta'));x.onclick=async()=>{x.disabled=true;try{await panggil('buang_rekod',{p_id:this.c.id,p_kunci:this.c.kn});this.c.m=0;this.c.sg='';for(const k in this.w)this.w[k]={};this.save();this.md='';this.lukis();this.ambil(this.k)}catch{x.disabled=false;this.notis($L('Tak dapat sambung. Cuba sekejap lagi.'))}};z.append(x)}
    r.append(el('h3','',d?$L('Nama kau dalam carta'):$L('Hantar rekod pada kawan')),el('p','',d?$L('Semua orang yang main boleh nampak nama dan berat ikan kau. Guna nama panggilan, bukan nama penuh.'):$L('Kawan buka link, rekod kau terus masuk carta dia. Bila dia hantar balik, rekod dia masuk carta kau.')),i,z);B.replaceChildren(r)}
  // ---- rekod kawan dari link
  terima(q){const c=this.c;if(q.id===c.id)return this.buka();const l=c.kw[q.id],r={...l?.r};for(const k in q.r)r[k]=Math.max(r[k]||0,q.r[k]);c.kw[q.id]={n:q.n,r,t:Date.now()};const I=Object.keys(c.kw).sort((a,b)=>c.kw[b].t-c.kw[a].t);for(const id of I.slice(HAD))delete c.kw[id];this.save();this.papan();this.buka();this.notis($L`Rekod ${q.n} dah masuk carta kau.`)}
  // papan kapur di dinding: tiga teratas
  papan(){const L=this.baris().slice(0,3);this.rumah.papanIkan($L('Paling berat'),L.map(b=>[b.ak?this.S.nm||$L('Kau'):b.n,berat(b.g),IKAN[b.k].n]),$L('Belum ada ikan'))}
}
