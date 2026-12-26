// Lawan orang secara langsung: menunggu giliran, kad padanan, dan perlawanan serentak antara dua peranti.
import {$L} from './bahasa.js';
import {ik,teks} from './ikon.js';
import {Arena,adaArena} from './arena.js';
import {Serentak,Cermin,cerminE,KADAR} from './serentak.js';
import {Gelut} from './gelut.js';
import {kenyang} from './urusbekas.js';
export {adaArena};
const kini=()=>performance.now(),clamp=(x,a,b)=>x<a?a:x>b?b:x,PUTUS=9000,MASA=14;
export const HADIAH=15,HARIAN=5;
export class UrusArena{
  // u: UrusSerangga
  constructor(u){this.u=u;this.st='';this.bil=null;const{$}=u;$('lcr').onclick=()=>u.buka('tanding');setInterval(()=>this.detik(),500)}
  get a(){return this.A_||(this.A_=new Arena({bil:n=>{this.bil=n;this.lukisBil()},jumpa:m=>this.jumpa(m),mula:m=>this.mula(m),mesej:m=>this.mesej(m),batal:(k,s)=>this.batal(k,s),putus:k=>this.putus(k),sedia:()=>{if(this.st==='jumpa'){this.ls=1;this.lukisKad()}}},...(this.u.pelayanRt||[])))}
  // skrin tanding dibuka: sambung ke ruang menunggu supaya bilangan orang nampak
  intai(){if(!adaArena()||!this.u.juara())return;clearTimeout(this.tl);this.ralat=0;this.a.lobi().catch(()=>{this.ralat=1;this.a.lepas();this.lukisBil()})}
  // skrin ditutup dan tak mencari: lepaskan sambungan selepas sekejap
  senyap(){clearTimeout(this.tl);this.tl=setTimeout(()=>{if(!this.st&&this.A_&&this.u.v!=='laga')this.A_.lepas(),this.bil=null},20000)}
  ayatBil(){return this.ralat?$L('Tak dapat sambung ke pelayan. Semak internet.'):this.bil==null?$L('Menyambung...'):this.bil===0?$L('Belum ada orang mencari. Kau boleh jadi yang pertama.'):this.bil===1?$L('Seorang sedang cari lawan sekarang.'):$L`${this.bil} orang sedang cari lawan sekarang.`}
  lukisBil(){const e=document.getElementById('lbil');if(e)e.textContent=this.ayatBil()}
  // ---- mencari
  async cari(){const u=this.u,J=u.juara();if(!J)return;if(!u.S.nm){this.nanti=1;u.md='nama';return u.lukisB()}this.st='cari';this.t0=kini();this.J=J;u.md='cari';u.lukisB();this.cip();try{await this.a.cari({kod:u.kod(J),sm:kenyang(J)>.4?.30:0})}catch{if(this.st!=='cari')return;this.st='';this.ralat=1;this.cip();u.notis($L('Tak dapat sambung ke pelayan. Semak internet.'));if(u.md==='cari'){u.md=null;u.lukisB()}}}
  henti(){const s=this.st;this.st='';this.A_?.henti();this.cip();this.$k(false);const u=this.u;if(u.md==='cari'){u.md=null;if(!u.$('srg').hidden)u.lukisB()}return s}
  // masuk hutan atau tutup game: berhenti mencari
  keluar(){if(this.st||this.A_)this.henti(),this.A_?.lepas(),this.bil=null}
  cip(){const e=this.u.$('lcr'),on=this.st==='cari'&&this.u.$('srg').hidden;if(e.hidden===on)e.hidden=!on;if(on)this.masa(e)}
  masa(e){const s=Math.floor((kini()-this.t0)/1000),t=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');let b=e.querySelector('b');if(!b){ik(e,'tanding',$L('Mencari lawan'));b=document.createElement('b');e.append(b)}if(b.textContent!==t)b.textContent=t}
  detik(){if(this.st==='cari'){this.cip();const e=document.getElementById('lmas');if(e){const s=Math.floor((kini()-this.t0)/1000);e.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}}if(this.st==='jumpa'){const s=this.had-kini();if(s<=0)return this.ku?this.batal('masa','jumpa'):this.tolak();this.lukisMasa(s)}}
  // panel menunggu di sebelah kad kumbang
  panel(r){const{el}=this.u,w=el('div','lpn'),g=el('div','lpg'),k=el('div');for(let i=0;i<3;i++)g.append(el('i'));g.append(ik(el('span'),'tanding'));k.append(el('b','',$L('Mencari lawan')),el('span','lpm','0:00'),el('p','',''));k.querySelector('.lpm').id='lmas';k.lastChild.id='lbil';k.lastChild.textContent=this.ayatBil();w.append(g,k);const z=el('div','btn2'),l=ik(el('button'),'bot',$L('Lawan bot sementara tunggu')),x=ik(el('button'),'tutup',$L('Berhenti'));l.append(el('span','',$L('Lawan bot sementara tunggu')));l.onclick=()=>{this.u.md=null;this.u.lukisB()};x.onclick=()=>this.henti();z.append(l,x);r.append(w,z,el('p','lpk',$L('Kau boleh tutup skrin ni dan tengok-tengok rumah. Bila lawan jumpa, kad dia terus muncul.')))}
  // ---- padanan
  jumpa(m){const u=this.u,B=u.baca(m.d.kod);if(!B){this.a.henti();return this.cari()}this.st='jumpa';this.had=kini()+MASA*1000;this.hos=m.hos;this.B=B;this.sm=[this.smA(),clamp(+m.d.sm||0,0,.3)];this.ku=0;this.ls=0;const tunggu=u.md==='cari'&&!u.$('srg').hidden;this.cip();this.lukisKad();u.snd.win();u.vib([30,60,30,60,60]);if(tunggu)setTimeout(()=>this.setuju(),2200)}
  smA(){return this.J&&kenyang(this.J)>.4?.30:0}
  $k(on){this.u.$('ljp').hidden=!on}
  lukisKad(){const{$,el}=this.u,P=$('ljp'),J=this.J,B=this.B,k=(b,o)=>{const d=el('div','jpk'),p=el('div','jpg');p.style.backgroundImage=`url(${this.u.gam(b.k,b.mm)})`;d.append(p,el('b','',b.n),el('span','',o));return d},vs=el('div','jpv');vs.append(ik(el('span'),'tanding'),el('b','',''));const z=el('div','btn2'),y=el('button','ut'),n=ik(el('button'),'tutup',$L('Nanti'));ik(y,'tanding',$L('Lawan'));y.append(el('span','',this.ku?this.ls?$L('Mula...'):$L`Tunggu ${B.o}`:$L('Lawan')));y.disabled=!!this.ku;y.onclick=()=>this.setuju();n.onclick=()=>this.tolak();z.append(n,y);P.replaceChildren(el('h3','',$L('Lawan jumpa!')),k(J,$L('Kau')),vs,k(B,B.o),z);this.$k(true);this.lukisMasa(this.had-kini())}
  lukisMasa(s){const e=this.u.$('ljp').querySelector('.jpv b');if(e)e.textContent=Math.max(0,Math.ceil(s/1000))}
  setuju(){if(this.st!=='jumpa'||this.ku)return;this.ku=1;this.u.snd.start?.();this.a.sedia();this.lukisKad()}
  tolak(){this.henti();this.u.notis($L('Padanan dibatalkan.'))}
  batal(k,s){const u=this.u;if(s==='laga'||this.st==='laga')return this.lawanKeluar();if(this.st!=='jumpa')return;this.$k(false);if(this.ku){u.notis($L('Lawan tu tak jadi. Mencari semula.'));this.a.henti();this.cari0()}else{this.st='';this.a.henti();u.notis($L('Lawan tu dah pergi.'))}}
  // sambung mencari tanpa menukar skrin yang sedang dibuka
  cari0(){const u=this.u,h=u.$('srg').hidden,md=u.md;this.st='cari';this.t0=kini();this.a.cari({kod:u.kod(this.J),sm:this.smA()}).catch(()=>{this.st=''});if(!h){u.md='cari';u.lukisB()}else u.md=md;this.cip()}
  putus(k){if(this.st==='laga'&&k==='bilik')this.sendiri=kini();else if(this.st==='jumpa'&&k==='bilik'){this.$k(false);this.st='';this.a.henti();this.u.notis($L('Sambungan terputus.'))}}
  // ---- mula: kedua-dua pihak guna kumbang yang dibundarkan sama
  async mula(m){const u=this.u;if(this.st!=='jumpa')return;this.st='laga';while(u.sb)await new Promise(r=>setTimeout(r,40));if(u.v==='malam')u.keluarMalam();this.t1=kini()+m.dalam;this.$k(false);const A=u.baca(u.kod(this.J)),B=this.B,k=m.hos?[A,B]:[B,A],G=new Gelut(k[0],k[1],m.benih);G.sg=m.hos?this.sm:[this.sm[1],this.sm[0]];G.s.forEach((s,i)=>s.sm=G.sg[i]);const V=m.hos?G:new Cermin(G),S=new Serentak(G,m.hos?0:1,(e,a)=>u.acaraL(e,m.hos?a:cerminE(e,a)));this.L={S,V,hos:m.hos,luar:[],hb:0,ls:0,terima:kini(),tg:0};this.sendiri=0;u.v=null;await u.mulaLaga({...A,n:this.J.n},{...B},{jenis:'talian',G:V,asal:this.J})}
  mesej(m){const L=this.L;if(!L||this.st!=='laga'||!Array.isArray(m.i)||!(m.n>=0))return;L.terima=kini();if(m.i.length>40||m.n>L.S.n+KADAR*20)return;L.S.terima(m.i.filter(q=>Array.isArray(q)&&q[0]>=0&&q[0]<=m.n+1&&/^[taku]$/.test(q[1])),m.n);if(m.s&&!L.hos&&typeof m.s.j==='string'){try{JSON.parse(m.s.j);L.S.betulkan(m.s)}catch{}}}
  tekan(k){const L=this.L;if(L&&L.S.n>0&&!L.tamat)L.luar.push(L.S.tekan(k))}
  // setiap bingkai: bawa kiraan ke masa sekarang, hantar ketukan, dan semak sambungan. Pulangkan true bila keputusan dah pasti
  tik(dt){const L=this.L,S=L.S,u=this.u,t=kini(),n=Math.floor((t-this.t1)/1000*KADAR);if(n<0)return false;const jln=S.maju(n);L.hb+=dt;if(L.luar.length||L.hb>1){const m={j:'i',n:S.n,i:L.luar};if(L.hos){const s=S.keadaan();if(s&&s.n>=L.ls+KADAR*2){L.ls=s.n;m.s=s}}this.a.kirim(m);L.luar=[];L.hb=0}
    if(!jln){L.tg+=dt;if(L.tg>.7&&!L.pg){L.pg=1;u.isyarat($L('Menunggu lawan...'),'',0)}}else{if(L.pg){L.pg=0;u.isyarat('')}L.tg=0}
    if(t-L.terima>PUTUS){this.lawanKeluar(this.sendiri||navigator.onLine===false);return false}
    return L.V.tamat&&L.V.fasa==='jatuh'&&L.V.tm>2.4&&S.nl>=S.n-KADAR}
  lawanKeluar(aku){const L=this.L;if(!L||L.tamat)return;L.tamat=1;this.u.tamatL(aku?'aku':'dia')}
  // perlawanan tamat atau ditinggalkan
  siap(tinggal){const L=this.L;if(!L)return;L.tamat=1;this.L=null;this.st='';tinggal?this.a.henti():(this.a.keluarBilik(),this.a.henti())}
}
