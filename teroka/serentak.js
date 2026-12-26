// Perlawanan serentak antara dua peranti. Kedua-dua pihak mengira perlawanan yang sama, langkah demi langkah, daripada input yang sama.
// Ketukan kau dinilai serta-merta di peranti kau. Ketukan lawan tiba lewat sedikit, jadi kiraan diundur ke saat dia menekan dan dikira semula,
// supaya internet yang lambat tak menjejaskan ketepatan sesiapa.
export const KADAR=120,SIMPAN=12,MAKS=2.4*KADAR; // langkah sesaat, jarak antara simpanan keadaan, had mendahului lawan
const KOD={tekan:'t',angkat:'a',kuasa:'k',lepas:'u'};
export class Serentak{
  // G: Gelut dengan benih yang sama. aku: 0 tuan rumah, 1 tetamu. ev(e,a): peristiwa untuk bunyi dan paparan
  constructor(G,aku,ev=()=>{}){this.G=G;this.aku=aku;this.ev=ev;this.n=0;this.hd=[0,0];this.Q=[new Map(),new Map()];this.S=[];this.ub=-1;this.nl=0;this.ke=[];this.silap=0;this.undur=0;this.tp=[];this.simpan()}
  simpan(){this.S.push({n:this.n,j:this.G.salin(),h:[...this.hd]});if(this.S.length>60)this.S.shift()}
  // input aku pada langkah semasa. Pulangkan [langkah, kod] untuk dihantar
  tekan(k){const c=KOD[k],n=this.n;this.catat(this.aku,n,c);return[n,c]}
  catat(p,n,c){const Q=this.Q[p];if(!Q.has(n))Q.set(n,[]);Q.get(n).push(c)}
  // input lawan: L = [[langkah, kod]], n = langkah lawan masa menghantar
  terima(L,n){for(const[k,c]of L||[]){this.catat(1-this.aku,k,c);if(k<this.n)this.ub=this.ub<0?k:Math.min(this.ub,k)}if(n>this.nl)this.nl=n}
  langkah(sunyi){const n=this.n,I=[0,1].map(p=>{const i={tekan:false,angkat:false,kuasa:false},q=this.Q[p].get(n);if(q)for(const c of q){if(c==='u')this.hd[p]=0;else{if(c==='t')i.tekan=true;else if(c==='a')i.angkat=true;else if(c==='k')i.kuasa=true;if(c!=='k')this.hd[p]=1}}i.tahan=!!this.hd[p];return i});
    this.G.maju(1/KADAR,I,(e,a)=>this.siar(n,e,a,sunyi));this.n++;if(this.n%SIMPAN===0)this.simpan()}
  // peristiwa besar (jatuh, bergantung, lontaran) hanya diumumkan bila input lawan sampai ke saat itu dah diterima.
  // peristiwa yang dah dibunyikan tak diulang masa kiraan semula
  siar(n,e,a,ulang){if(/^(jatuh|pusingan|gantung|naik|lontar|darat)$/.test(e)){this.tp.push([n,e,a]);return}const id=e+(a&&typeof a==='object'?a.i+(a.h||a.k||a.st||''):a);for(const q of this.ke)if(q.id===id&&Math.abs(q.n-n)<30)return;this.ke.push({n,id});if(this.ke.length>80)this.ke.shift();if(!ulang||n>this.akhir-50)this.ev(e,a)}
  kira(){if(this.ub<0)return;const r=this.ub,t=this.n;this.ub=-1;let i=this.S.length-1;while(i>0&&this.S[i].n>r)i--;const s=this.S[i];this.S.length=i+1;this.tp=this.tp.filter(q=>q[0]<s.n);this.G.pulih(s.j);this.hd=[...s.h];this.n=s.n;this.akhir=t;this.undur++;while(this.n<t)this.langkah(true)}
  // bawa kiraan ke langkah sasaran. Pulangkan false bila terpaksa menunggu lawan
  maju(t){this.kira();const h=Math.min(t,this.nl+MAKS);while(this.n<h)this.langkah(false);const p=this.pasti;while(this.tp.length&&this.tp[0][0]<=p){const[,e,a]=this.tp.shift();this.ev(e,a)}for(const Q of this.Q)if(Q.size>400)for(const k of Q.keys())if(k<this.n-900)Q.delete(k);return t<=h+1}
  // langkah terakhir yang pasti: semua input kedua-dua pihak sampai ke situ dah diterima
  get pasti(){return Math.min(this.n,this.nl)}
  // tuan rumah menghantar keadaan yang pasti, tetamu membetulkan diri kalau kiraan peranti berbeza sedikit
  keadaan(){const p=this.pasti;for(let i=this.S.length-1;i>=0;i--)if(this.S[i].n<=p)return this.S[i];return null}
  betulkan(s){const i=this.S.findIndex(q=>q.n===s.n);if(i<0||s.n>this.n)return;const q=this.S[i];if(q.j===s.j)return;this.silap++;q.j=s.j;q.h=s.h;this.ub=this.ub<0?s.n:Math.min(this.ub,s.n)}
}
// tetamu melihat dari sisi dia sendiri: kumbang dia di kiri
export class Cermin{
  constructor(G){this.a=G}
  tuk(o){return o&&{...o,i:1-o.i}}
  get b(){return[this.a.b[1],this.a.b[0]]}get q(){return[this.a.q[1],this.a.q[0]]}get s(){return[this.a.s[1],this.a.s[0]]}get mt(){return[this.a.mt[1],this.a.mt[0]]}get rek(){return[this.a.rek[1],this.a.rek[0]]}
  get x(){return-this.a.x}get v(){return-this.a.v}get t(){return this.a.t}get tm(){return this.a.tm}set tm(v){}get fasa(){return this.a.fasa}get cr(){return this.a.cr}get pm(){return 1-this.a.pm}get kl(){return this.a.kl==null?null:1-this.a.kl}
  get A(){return this.tuk(this.a.A)}get H(){return this.tuk(this.a.H)}get L(){const L=this.tuk(this.a.L);if(L){L.a=-L.a;L.b=-L.b}return L}
  get tamat(){return this.a.tamat}boleh(i){return this.a.boleh(1-i)}siapKuasa(i){return this.a.siapKuasa(1-i)}
}
// peristiwa dari sisi tetamu
export const cerminE=(e,a)=>e==='pusingan'||e==='mula'||a==null?a:typeof a==='number'?1-a:a.i==null?a:{...a,i:1-a.i};
