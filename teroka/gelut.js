// Kira-kira tanding tolak dahan: tulen, tanpa grafik. Input yang sama sentiasa memberi hasil yang sama.
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// kekuatan asas setiap jenis: tolak, cengkam, angkat, dan masa ancang-ancang mengangkat
export const JENIS={badak:{t:1.0,c:1.07,a:.95,w:.44},sepit:{t:.97,c:.97,a:1.04,w:.34},tanduk3:{t:1.03,c:.99,a:1.05,w:.50}};
// otot berkadar luas keratan (panjang kuasa dua), tapi berat berkadar kuasa tiga: jadi besar kuat, cuma kelebihan dia mengecil
export const skala=mm=>Math.pow(clamp(mm,30,115)/62,.13);
export const kuasa=b=>{const j=JENIS[b.k],s=b.rata?1:skala(b.mm),x=1+.01*Math.min(10,b.lt||0);return{t:j.t*s*b.t*x,c:j.c*Math.pow(s,.8)*b.c*x,a:j.a*s*b.a*x,w:j.w*(1+.12*(s-1))}};
export const nilai=b=>{const q=kuasa(b);return Math.round((q.t+q.c+q.a)/3*100)};
export class Gelut{
  constructor(A,B){this.b=[A,B];this.q=[kuasa(A),kuasa(B)];this.mt=[0,0];this.pusingan=0;this.rek=[{t:0,n:0,l:0,g:0,gn:0},{t:0,n:0,l:0,g:0,gn:0}];this.semula()}
  semula(){this.x=0;this.v=0;this.t=0;this.fasa='jumpa';this.tm=0;this.s=[0,1].map(()=>({g:1,a:'cengkam',l:0,lt:0,ps:0,cw:0}))}
  // inp: [{tolak:bool,angkat:bool}, ...]
  langkah(dt,inp,ev=()=>{}){this.tm+=dt;if(this.fasa==='jumpa'){if(this.tm>1.5){this.fasa='gelut';this.tm=0;ev('mula')}return}if(this.fasa!=='gelut')return;this.t+=dt;const lama=1+1.6*sm(16,34,this.t),letih=1-.55*sm(16,34,this.t),S=this.s,Q=this.q;
    for(let i=0;i<2;i++){const s=S[i],q=Q[i],o=S[1-i],I=inp[i]||{};if(s.ps>0){s.ps-=dt;s.a='terhuyung'}
      else if(s.lt>0){s.l+=dt;if(s.l>=q.w){s.lt=0;const kena=q.a*(.58+.44*s.g),d=letih*Q[1-i].c*(o.a==='cengkam'?.70+.70*o.g:o.a==='tolak'?.46+.72*o.g:.34);ev('cuba',i);if(kena>d){this.menang(i,'angkat',ev);return}s.g=Math.max(0,s.g-.20);s.ps=.42;ev('gagal',i)}}
      else if(I.angkat&&s.g>.12){s.lt=1;s.l=0;s.a='angkat';s.g-=.06;this.rek[i].l++;ev('ancang',i)}else s.a=I.tolak?'tolak':'cengkam';
      const r=this.rek[i];r.n+=dt;if(s.a==='tolak'){r.t+=dt;r.p=1}else if(r.p){r.p=0;r.g+=s.g;r.gn++}}
    const F=S.map((s,i)=>s.a==='tolak'?Q[i].t*(.32+.68*s.g):0),R=S.map((s,i)=>letih*Q[i].c*(s.a==='cengkam'?.56+.58*s.g:s.a==='tolak'?0:s.a==='angkat'?.10:.16));let f=F[0]-F[1];if(f>0)f=Math.max(0,f-R[1]*.82);else f=Math.min(0,f+R[0]*.82);this.v+=(f*1.15-this.v)*(1-Math.exp(-dt*6));this.x+=this.v*dt;
    for(let i=0;i<2;i++){const s=S[i],o=S[1-i],u=(i?-1:1)*this.v,k=1/Q[i].c;s.g+=dt*(s.a==='tolak'?-(.140+(o.a==='cengkam'?.075:0)+.12*Math.max(0,-u))*k*lama:s.a==='cengkam'?((.30-.20*Math.max(0,-u))*(1-1.35*sm(1.8,4.6,s.cw))-(s.cw>4.6?.02:0))*Q[i].c/lama:s.a==='angkat'?-.05:.04);s.g=clamp(s.g);s.cw=s.a==='cengkam'?s.cw+dt:Math.max(0,s.cw-dt*4)}
    if(this.t>45)this.menang(Math.abs(this.x)>.02?(this.x>0?0:1):(S[0].g>=S[1].g?0:1),'tolak',ev);else if(this.x>1)this.menang(0,'tolak',ev);else if(this.x<-1)this.menang(1,'tolak',ev)}
  menang(i,c,ev){this.mt[i]++;this.fasa='jatuh';this.tm=0;this.pm=i;this.cr=c;ev('jatuh',{i,c})}
  get tamat(){return this.mt[0]>1||this.mt[1]>1}
}
// ---- otak lawan. g: {a: suka menolak 0..1, l: suka mengangkat 0..1, b: baca gerak 0..1, r: masa tindak balas s}
export class OtakK{
  constructor(g,i,seed){this.g=g;this.i=i;this.R=rng(seed);this.t=0;this.o={tolak:false,angkat:false};this.h=[];this.hd=0}
  fikir(dt,G){const s=G.s[this.i],l=G.s[1-this.i],g=this.g,R=this.R,o=this.o;o.angkat=false;if(G.fasa!=='gelut'){this.h.length=0;this.hd=0;return o}
    // dia hanya nampak keadaan lawan r saat yang lalu
    this.h.push([dt,l.a,l.g,l.lt?l.l:0,l.ps]);this.hd+=dt;while(this.hd-this.h[0][0]>g.r){this.hd-=this.h[0][0];this.h.shift()}const[,la,lg,ll,lp]=this.h[0];
    this.t-=dt;if(this.t>0)return o;this.t=.10+R()*(.34-.22*g.b);const pinggir=(this.i?1:-1)*G.x>.6,baca=R()<.22+.74*g.b;
    if(lp>.1&&s.g>.15){o.tolak=true;return o}
    if(ll>0){o.tolak=baca?ll>.16:R()<g.a*.5;return o}
    if(la==='tolak'){if(lg<.30+.14*g.b&&s.g>.42&&R()<.012+.85*g.l*(.35+.65*g.b)){o.angkat=true;return o}
      o.tolak=baca?(s.g>lg+.22&&!pinggir):R()<.45+.5*g.a;return o}
    if(this.pl){this.pl=s.g<.52+.30*g.b;o.tolak=false;if(this.pl)return o}
    if(s.g<.16+.26*g.b){this.pl=true;o.tolak=false;return o}
    if(la==='cengkam'&&lg<.28&&s.g>.6&&R()<.30*g.l){o.angkat=true;return o}
    if(R()<.030*g.l*(1-g.b)*2){o.angkat=true;return o}
    o.tolak=R()<.30+.65*g.a;return o}
}
// gaya pemilik daripada cara dia bermain, untuk dibawa dalam cabaran
export const gayaDari=r=>{const p=r.n>0?r.t/r.n:.5,l=r.n>0?r.l/r.n*10:1,g=r.gn?r.g/r.gn:.4;return{a:clamp((p-.25)/.5),l:clamp(l/3.2),b:clamp(.35+(g-.2)*1.1),r:.24}};

