// Kira-kira tanding tolak dahan: tulen, tanpa grafik. Input yang sama sentiasa memberi hasil yang sama.
// Angkat: satu gerak sahaja, tahan kemudian lepas, supaya jelas bila betul dan bila salah.
// Rentak: serangga berjalan tiga kaki berselang. Tolakan paling kuat bila tiga kaki baru menapak, jadi ketepatan dikira dari saat itu.
// Angkat: tanduk masuk bawah badan lawan dan mengungkit. Tiga pasang kaki berpaut pada dahan, dan setiap pasang mesti dilepaskan satu demi satu.
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t;
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// kekuatan asas setiap jenis: tolak, cengkam, angkat, dan kuasa sendiri
export const JENIS={badak:{t:1.0,c:1.06,a:.99,ks:'tanam'},sepit:{t:.99,c:1.0,a:1.04,ks:'kepit'},tanduk3:{t:1.0,c:.98,a:1.01,ks:'cungkil'}};
// siapa mematahkan siapa: kaki yang tertanam tak boleh dicungkil, badan yang diam mudah dikepit, dan yang mengepit terbuka dari bawah
export const PATAH={tanam:'cungkil',cungkil:'kepit',kepit:'tanam'};
// otot berkadar luas keratan (panjang kuasa dua), tapi berat berkadar kuasa tiga: jadi besar kuat, cuma kelebihan dia mengecil
export const skala=mm=>Math.pow(clamp(mm,30,115)/62,.10);
export const kuasa=b=>{const j=JENIS[b.k],s=b.rata?1:skala(b.mm),x=1+.01*Math.min(10,b.lt||0),m=k=>1+.01*(Math.min(8,b['m'+k]||0)+Math.min(4,b.dk?.[k]||0));return{t:j.t*s*b.t*x*m('t'),c:j.c*Math.pow(s,.8)*b.c*x*m('c'),a:j.a*s*b.a*x*m('a')}};
export const nilai=b=>{const q=kuasa(b);return Math.round((q.t+q.c+q.a)/3*100)};
export const TEPAT=.072,NGAM=.145,RENTAK=4,LETIH=.36; // tetingkap masa (saat), tepat berturut untuk semangat, paras cengkaman yang boleh diangkat
const TL=52;                                          // had masa satu pusingan
export class Gelut{
  constructor(A,B,seed=1){this.b=[A,B];this.q=[kuasa(A),kuasa(B)];this.R=rng(seed);this.mt=[0,0];this.rek=[0,1].map(()=>({n:0,bt:0,tp:0,tt:0,ng:0,l:0,ks:0,aw:0,lw:0,sa:0,sl:0,ltih:0}));this.semula()}
  semula(){this.x=0;this.v=0;this.t=0;this.fasa='jumpa';this.tm=0;this.A=null;this.s=[0,1].map(i=>({g:1,a:'cengkam',ps:0,tt:1+i*.13,P:1,bn:0,guna:0,km:0,rh:0,sm:this.sg?.[i]||0,bo:0,ks:'',kt:0,tk:0,hs:'',ht:9,pt:0}))}
  // boleh diangkat sekarang?
  boleh(i){const s=this.s[i],o=this.s[1-i];return this.fasa==='gelut'&&s.ps<=0&&s.g>.14&&o.ks!=='tanam'&&(o.g<LETIH||o.ps>0)}
  siapKuasa(i){const s=this.s[i];return this.fasa==='gelut'&&s.sm>=1&&s.ps<=0&&!s.ks}
  tempo(s){return(this.lmb||1)*(this.fasa==='angkat'?.86:lerp(1.02,.84,Math.min(1,s.km/RENTAK)))*(s.bo>0?.90:1)*(.93+.14*this.R())}
  // inp: [{tekan, tahan, angkat, kuasa}, ...]; tekan, angkat dan kuasa ialah saat jari turun, tahan selagi jari di bawah
  langkah(dt,inp,ev=()=>{}){this.tm+=dt;if(this.fasa==='jumpa'){if(this.tm>1.5){this.fasa='gelut';this.tm=0;ev('mula')}return}if(this.fasa==='jatuh')return;this.t+=dt;const S=this.s,Q=this.q;
    for(let i=0;i<2;i++){const s=S[i],r=this.rek[i];r.n+=dt;s.ht+=dt;if(s.ps>0)s.ps-=dt;if(s.tk>0)s.tk-=dt;if(s.bo>0&&(s.bo-=dt)<=0)ev('reda',i);if(s.ks&&(s.kt-=dt)<=0){s.ks='';ev('kuasaTamat',i)}s.tt-=dt;
      if(s.tt<=(s.guna?0:-NGAM-.01)){if(!s.guna&&this.fasa==='gelut')this.rehat(i);s.bn++;s.guna=0;s.P=this.tempo(s);s.tt+=s.P;if(this.fasa==='gelut')r.bt++}}
    if(this.fasa==='gelut')for(let i=0;i<2&&this.fasa==='gelut';i++){const I=inp[i]||{};if(I.kuasa&&this.siapKuasa(i))this.pakai(i,ev);else if(I.angkat)this.cubaAngkat(i,ev);else if(I.tekan)this.tolak(i,ev)}
    else if(this.fasa==='angkat')this.langkahAngkat(dt,inp,ev);
    if(this.fasa==='gelut'){for(let i=0;i<2;i++){const s=S[i],o=S[1-i];if(o.ks==='kepit')s.g=Math.max(0,s.g-.125*dt/Q[i].c);s.a=s.ps>0?'terhuyung':s.tk>0?'tolak':'cengkam'}
      this.v*=Math.exp(-dt*5.2);this.x+=this.v*dt;for(let i=0;i<2;i++)if(S[i].ks==='tanam'&&(i?-1:1)*this.v<0)this.v=0;
      if(this.x>1)this.menang(0,'tolak',ev);else if(this.x<-1)this.menang(1,'tolak',ev);else if(this.t>TL)this.menang(Math.abs(this.x)>.02?(this.x>0?0:1):(S[0].g>=S[1].g?0:1),'tolak',ev)}}
  rehat(i){const s=this.s[i],o=this.s[1-i];s.g=clamp(s.g+(.20-.06*(o.tk>0))*this.q[i].c*(o.ks==='kepit'?.35:1));if(++s.rh>1)s.km=0}
  // nilai satu tekanan terhadap rentak
  ukur(i){const s=this.s[i],e=Math.abs(s.tt),r=this.rek[i];if(s.guna)return'gelincir';s.guna=1;r.tp++;const h=e<=TEPAT?'tepat':e<=NGAM?'ngam':'gelincir';if(h==='tepat')r.tt++;else if(h==='ngam')r.ng++;else s.tt>0?r.aw++:r.lw++;s.er=s.tt;return h}
  tolak(i,ev){const s=this.s[i],o=this.s[1-i],Q=this.q;if(s.ps>0)return;const h=this.ukur(i);s.hs=h;s.ht=0;s.rh=0;const bo=s.bo>0,mh=o.ks==='tanam'?1.9:1;
    if(h==='gelincir'){s.km=0;s.ps=.34;s.g=clamp(s.g-.085);ev('rentak',{i,h});return}
    const k=h==='tepat'?1:.56;s.g=clamp(s.g-(h==='tepat'?.080:.088)*(bo?.45:1)*mh/Q[i].c);s.tk=.30;s.sm=clamp(s.sm+(h==='tepat'?.125:.06));if(h==='tepat'&&!bo&&++s.km>=RENTAK){s.km=0;s.bo=4;ev('semangat',i)}
    let J=Q[i].t*(.36+.64*s.g)*k*(bo?1.42:1)*(s.ks==='tanam'?1.35:1)*(o.ks==='kepit'?.25:1);const jaga=o.ps>0?-.22:o.tk>0?.05:.27*Q[1-i].c*(.35+.65*o.g);J=Math.max(.04,J*(1-(jaga<0?jaga:0))-Math.max(0,jaga));if(o.ks==='tanam')J=0;
    o.g=clamp(o.g-.050*J/Q[1-i].c);o.sm=clamp(o.sm+.035*k);this.v+=(i?-1:1)*J*1.02;ev('rentak',{i,h})}
  // ---- kuasa setiap jenis
  pakai(i,ev){const s=this.s[i],o=this.s[1-i],k=JENIS[this.b[i].k].ks;s.sm=0;this.rek[i].ks++;ev('kuasa',{i,k});
    if(k==='tanam'){s.ks=k;s.kt=4.4;s.g=clamp(s.g+.30);return}
    if(k==='kepit'){const p=o.ks==='tanam';if(p){o.ks='';ev('patah',{i,k:'tanam'})}s.ks=k;s.kt=p?4.0:3.1;o.g=clamp(o.g-(p?.26:.10));o.km=0;return}
    if(o.ks==='tanam'){s.ps=1.1;s.g=clamp(s.g-.30);ev('patah',{i:1-i,k:'cungkil'});return}
    const p=o.ks==='kepit';if(p){o.ks='';ev('patah',{i,k:'kepit'})}this.mulaAngkat(i,p?1:0,p?.92:o.g<LETIH?1.0:.70,ev);if(!p&&o.g>LETIH)o.pt=1}
  cubaAngkat(i,ev){const s=this.s[i];if(s.ps>0)return;this.rek[i].l++;if(this.boleh(i))return this.mulaAngkat(i,s.ks==='kepit'?1:0,1,ev);s.ps=.55;s.g=clamp(s.g-.12);s.km=0;ev('gagal',i)}
  // ---- mengangkat: tahan supaya tanduk mengungkit naik, lepas dalam zon hijau. Sepasang kaki tercabut setiap kali kena, tiga pasang semuanya.
  // Lepas terlalu awal, kaki dia masih berpaut. Terlalu lewat, tanduk tergelincir. Tiga kali tersasar, dia terlepas.
  mulaAngkat(i,st,lb,ev){const o=this.s[1-i];this.fasa='angkat';this.v=0;for(const s of this.s){s.ks='';s.pt=0;s.ps=0;s.tk=0}o.guna=0;o.P=this.tempo(o);o.tt=o.P;this.s[i].a='angkat';o.a='terangkat';this.A={i,st,th:0,c:.7,w:.15,pr:1,m:0,sl:0,lp:0,id:0,t:0,lb,dl:0,kc:0,hd:0,rh:0,siap:0};this.zon();ev('ungkit',{i,st})}
  zon(){const A=this.A;A.c=.54+.28*this.R();A.pr=1;A.w=this.lebar()}
  lebar(){const A=this.A,Q=this.q,s=this.s[A.i];return clamp(.138*A.lb*Math.pow(Q[A.i].a/Q[1-A.i].c,.8)*(1-.13*A.st)*(s.bo>0?1.2:1)*A.pr*(this.mudah||1),.060,.22)}
  langkahAngkat(dt,inp,ev){const A=this.A,i=A.i,j=1-i,s=this.s[i],o=this.s[j],I=inp[i]||{},O=inp[j]||{};A.t+=dt;
    if(A.siap){A.siap+=dt;if(A.siap>.35&&(I.tekan||I.angkat)||A.siap>1.9&&!this.tunggu)this.menang(i,'angkat',ev);return}
    // lawan berpaut balik ikut rentak dia sendiri: zon mengecil, dan tiga kali tepat merampas balik satu kaki
    if(O.tekan&&!o.guna){const h=this.ukur(j);o.hs=h;o.ht=0;if(h==='gelincir')A.pr=Math.min(1.15,A.pr+.10);else{const k=h==='tepat'?1:.5;A.pr=Math.max(.55,A.pr-.11*k);o.pt+=k;if(o.pt>=3){o.pt=0;A.pr=1;if(A.st>0){A.st--;ev('paut',{i:j,st:A.st})}else{A.sl++;ev('paut',{i:j,st:-1})}}}ev('rentak',{i:j,h})}
    A.w=this.lebar();const luput=c=>{A.sl++;A.hb=c;A.hd=0;A.rh=.30;const r=this.rek[i];c==='awal'?r.sa++:r.sl++;ev('sasar',{i,c,sl:A.sl});};
    if(A.rh>0){A.rh-=dt;A.th=Math.max(0,A.th-dt*3.4);A.kc=A.kc||I.tahan?1:0}
    if(!I.tahan)A.kc=0;
    if(A.rh<=0&&!A.kc){if(I.tahan){A.hd=1;A.id=0;A.th+=(.60+.06*A.st)*(this.laju||1)*dt;if(A.th>=1){A.th=1;luput('lewat');A.kc=1}}
      else if(A.hd){A.hd=0;const e=A.th-A.c;if(Math.abs(e)<=A.w){A.st++;A.ht=Math.abs(e)<A.w*.38;if(A.ht)s.sm=clamp(s.sm+.10);o.pt=0;A.rh=.26;ev('kaki',{i,st:A.st,tepat:A.ht});if(A.st>=3){A.siap=.0001;A.th=0;A.m=1;return}this.zon()}else luput(e<0?'awal':'lewat')}
      else{A.th=Math.max(0,A.th-dt*2.4);A.id+=dt}}
    A.dl=A.hd&&Math.abs(A.th-A.c)<=A.w?1:0;A.m+=(clamp(A.th/A.c)*.92-A.m)*(1-Math.exp(-dt*14));
    if(!this.tunggu&&(A.sl>=3||A.id>2.6||A.t>17)){this.fasa='gelut';this.A=null;s.ps=.7;s.g=clamp(s.g-.20,.12);o.g=clamp(Math.max(o.g,.40)+.08);for(const q of this.s){q.guna=0;q.P=this.tempo(q);q.tt=q.P}ev('terlepas',i)}}
  menang(i,c,ev){this.mt[i]++;this.fasa='jatuh';this.tm=0;this.pm=i;this.cr=c;ev('jatuh',{i,c})}
  get tamat(){return this.mt[0]>1||this.mt[1]>1}
}
// ---- otak lawan. g: {a: suka menolak 0..1, l: suka mengangkat 0..1, b: ketepatan 0..1, r: masa tindak balas s}
export class OtakK{
  constructor(g,i,seed){this.g=g;this.i=i;this.R=rng(seed);this.bn=-1;this.o={};this.ta=0;this.tk=0;this.sa=null;this.dl=0}
  norma(){const R=this.R;return Math.sqrt(-2*Math.log(R()+1e-9))*Math.cos(6.2832*R())}
  fikir(dt,G){const i=this.i,s=G.s[i],l=G.s[1-i],g=this.g,R=this.R,o=this.o={tekan:false,angkat:false,kuasa:false,tahan:this.o.tahan&&G.fasa==='angkat'},A=G.A;if(G.fasa!=='gelut'&&G.fasa!=='angkat'){this.bn=-1;this.rs=0;this.ta=this.tk=0;return o}
    if(G.fasa==='angkat'&&A.i===i){if(A.siap){if(A.siap>.7)o.tekan=true;return o}
      // tahan sampai jarum hampir ke sasaran yang dia agak, silap sedikit ikut kemahiran
      if(A.rh>0||A.kc){this.sa=null;o.tahan=false;return o}if(this.sa==null){this.sa=clamp(A.c+this.norma()*lerp(.200,.055,g.b),.1,1.05);this.dl=g.r*(.5+R()*.8)}if((this.dl-=dt)>0){o.tahan=false;return o}o.tahan=A.th<this.sa;return o}
    this.sa=null;
    if(this.bn!==s.bn){this.bn=s.bn;const ang=G.fasa==='angkat';if(this.rs)this.rs=s.g<.50+.24*g.b;else this.rs=s.g<.16+.16*g.b;if(l.ks==='tanam'&&R()<.25+.7*g.b)this.rs=1;this.tp=ang?R()<.92:!this.rs&&R()<.50+.48*g.a;this.er=this.norma()*lerp(.150,.040,g.b)}
    if(!s.guna&&this.tp&&s.tt<=this.er&&s.ps<=0){o.tekan=true;this.tp=false}
    if(G.fasa!=='gelut')return o;
    if(G.boleh(i)){this.ta+=dt;if(this.ta>g.r+.22&&!this.tl){this.tl=1;if(R()<.18+.80*g.l)o.angkat=true}}else{this.ta=0;this.tl=0}
    if(G.siapKuasa(i)){this.tk+=dt;const k=JENIS[G.b[i].k].ks,lw=l.ks,pg=(i?1:-1)*G.x>.45;if(lw&&PATAH[k]===lw&&this.tk>g.r&&R()<.02+.12*g.b)o.kuasa=true;else if(lw==='tanam'&&k==='cungkil'){if(R()<.004*(1-g.b))o.kuasa=true}else if(this.tk>lerp(.7,1.4,R())&&(R()<.25*dt*(1+3*g.a)+(k==='tanam'&&(pg||l.bo>0||l.sm>=.82||s.g<.42)?.05:0)+(k==='kepit'&&l.g<.62?.03:0)+(k==='cungkil'&&l.g<.7?.02:0)))o.kuasa=true}else this.tk=0;
    return o}
}
// gaya pemilik daripada cara dia bermain, untuk dibawa dalam cabaran
export const gayaDari=r=>{const p=r.bt>0?r.tp/r.bt:.6,l=r.n>0?r.l/r.n*10:.5,k=r.tp>0?(r.tt+.45*r.ng)/r.tp:.4;return{a:clamp((p-.40)/.55),l:clamp(l/1.1),b:clamp((k-.30)/.62),r:.26}};
