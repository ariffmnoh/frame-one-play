// Dulang deko: pilih, letak, alih dan pusing perhiasan akuarium; isi kotak kumbang yang menambah kekuatan penghuninya.
import {$L,BI} from './bahasa.js';
import {ik} from './ikon.js';
import {DEKO,HADDK,tempatK} from './deko.js';
import {kenyang} from './urusbekas.js';
const ST={t:['tolak',BI?'Push':'Tolak'],c:['kepit',$L('Cengkam')],a:['angkat',$L('Angkat')],ky:['makan',$L('Lambat lapar')]},HADA=[3,4,5],HADK=2;
export const tambahan=k=>{const s=DEKO[k].s;return s?Object.entries(s).map(([q,n])=>[ST[q][0],q==='ky'?ST[q][1]:`+${n}% ${ST[q][1]}`]):[]};
export class UrusDeko{
  // S, save, $, el, snd, vib, notis, rumah, gam(k), kedai(), segar(), lukisBk()
  constructor(o){Object.assign(this,o);const S=this.S,d=S.dk=S.dk||{ada:{tempurung:1,batu:1}};d.aq=d.aq||{};d.kt=[0,1,2,3].map(i=>d.kt?.[i]||[]);for(const L of[...Object.values(d.aq),...d.kt])for(let i=L.length;i--;)if(!DEKO[L[i].k||L[i]])L.splice(i,1);this.bk=false;this.srt=null;this.terap();this.rumah.dkS=d;this.$('aqd').onclick=this.$('kbd').onclick=()=>{this.bk=!this.bk;this.bk&&this.dibuka?.();this.lukis()}}
  get d(){return this.S.dk}
  get jn(){const v=this.rumah.v;return v==='akuarium'?'a':v==='bekas'?'k':null}
  // baki yang belum dipasang di mana-mana
  bebas(k){let n=this.d.ada[k]||0;for(const L of Object.values(this.d.aq))for(const q of L)if(q.k===k)n--;for(const L of this.d.kt)for(const q of L)if(q===k)n--;return n}
  // jumlah tambahan setiap kotak, had 4% setiap kekuatan. Hanya untuk penghuni kotak itu
  terap(){const m=this.S.mlm;if(!m)return;tempatK(m).forEach((b,i)=>{if(!b)return;const r={};for(const k of this.d.kt[i])for(const[q,n]of Object.entries(DEKO[k].s||{}))r[q]=Math.min(q==='ky'?1:HADDK,(r[q]||0)+n);if(!!r.ky!==!!b.dk?.ky){b.ky=kenyang(b);b.mk=Date.now()}if(Object.keys(r).length)b.dk=r;else delete b.dk})}
  tutup(){this.bk=false;this.srt=null;this.lukis()}
  lukis(){const{$,el}=this,j=this.jn,U=$('dku');$('aqd').setAttribute('aria-expanded',this.bk&&j==='a');$('kbd').setAttribute('aria-expanded',this.bk&&j==='k');U.hidden=!this.bk||!j;$('hub').classList.toggle('dekor',!U.hidden);this.rumah.lbr=!U.hidden&&j==='k';if(U.hidden)return;const L=this.senarai(),A=Object.keys(DEKO).filter(k=>DEKO[k].j===j&&(this.d.ada[k]||0)>0);
    const y=U.scrollLeft;U.replaceChildren(...A.map(k=>{const b=el('button'),i=el('img'),s=el('span'),on=L.some(q=>(q.k||q)===k),f=this.bebas(k);i.src=this.gam('d'+k);i.alt='';if(j==='k'){for(const[q]of tambahan(k))s.append(ik(el('i'),q));const n=Math.max(0,...Object.entries(DEKO[k].s).filter(q=>q[0]!=='ky').map(q=>q[1]));if(n)s.append(el('b','',`+${n}%`));if(s.children.length>2)s.className='rpt'}else if((this.d.ada[k]||0)>1)s.append(el('b','',f));b.append(i,s);b.setAttribute('aria-pressed',on);b.classList.toggle('kosong',!on&&f<1);b.setAttribute('aria-label',DEKO[k].n+(j==='k'?'. '+tambahan(k).map(q=>q[1]).join(', '):''));if(matchMedia('(pointer:fine)').matches)b.title=DEKO[k].n+'. '+DEKO[k].d;b.onclick=()=>this.tekanDulang(k,on,f);return b}),(()=>{const b=ik(el('button','kd_'),'kedai',$L('Deko di kedai'));b.onclick=()=>this.kedai();return b})());U.scrollLeft=y}
  senarai(){const R=this.rumah;return this.jn==='a'?this.d.aq[R.cur]=this.d.aq[R.cur]||[]:this.jn==='k'?this.d.kt[R.kb]:[]}
  tekanDulang(k,on,f){const L=this.senarai(),R=this.rumah,aq=this.jn==='a';if(on){L.splice(L.findIndex(q=>(q.k||q)===k),1);this.snd.burst(.06,340,1,.09,0);return this.siap()}
    if(f<1)return this.notis($L`${DEKO[k].n} dah dipasang di tempat lain. Alihkan dari situ, atau beli lagi.`);if(L.length>=(aq?HADA[R.cur]:HADK))return this.notis($L('Dah penuh. Tekan satu yang dipasang untuk keluarkan.'));
    if(!aq)L.push(k);else{const A=R.aqs[R.cur],p=A.cariTempat(k,null);if(!p)return this.notis($L('Tiada ruang untuk deko ni di sini.'));const q={k,...p};if(!A.sesuai([...L,q]))return this.notis($L('Terlalu sempit. Ikan besar kau perlukan ruang untuk berpusing.'));L.push(q);if(!this.S.st.dk1){this.S.st.dk1=1;setTimeout(()=>this.notis($L('Seret deko untuk alih, ketuk untuk pusing.')),700)}}
    this.snd.burst(.07,aq?420:560,1.1,.12,0);this.vib(12);this.siap()}
  siap(){this.terap();this.save();const R=this.rumah;if(this.jn==='a')R.aqs[R.cur].deko(this.senarai());else R.kotakD(this.d.kt);this.lukis();if(this.jn==='k')this.lukisBk()}
  // ---- seret di dalam akuarium
  tekan(x,y){if(!this.bk||this.jn!=='a')return false;const R=this.rumah,A=R.aqs[R.cur],i=A.kenaDeko(R.sinar(x,y));if(i<0)return false;this.srt={i,A,x,y,g:0,q:{...this.senarai()[i]}};A.angkatDeko(i,1);return true}
  gerak(x,y,j){const s=this.srt;if(!s)return;s.g+=j;if(s.g<8)return;s.A.seretDeko(s.i,this.rumah.sinar(x,y))}
  lepas(){const s=this.srt;if(!s)return;this.srt=null;const L=this.senarai(),q=L[s.i],A=s.A;if(!q)return;if(s.g<8)q.r=((q.r||0)+Math.PI/4)%(Math.PI*2);else Object.assign(q,A.tempatSeret(s.i));const p=A.cariTempat(q.k,s.i,q);const baru=p?{...q,...p}:null;if(baru&&A.sesuai(L.map((o,i)=>i===s.i?baru:o))){Object.assign(q,baru);this.snd.burst(.06,380,1,.10,0)}else{Object.assign(q,s.q);this.notis($L('Tempat tu terlalu sempit untuk ikan kau.'))}this.siap()}
  beli(k){const S=this.S,o=DEKO[k];if(S.rm<o.rm)return false;S.rm-=o.rm;S.dk.ada[k]=(S.dk.ada[k]||0)+1;this.save();return true}
}
