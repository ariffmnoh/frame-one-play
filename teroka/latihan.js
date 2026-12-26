// Latihan tanding: lima langkah dengan lawan yang tak melawan. Rentak perlahan, dan setiap silap diberitahu kenapa.
import {$L} from './bahasa.js';
import {JENIS} from './gelut.js';
export class Latihan{
  // u: UrusSerangga. nama(k): nama dan huraian kuasa
  constructor(u,nama){this.u=u;this.nm=nama;this.n=0;this.t=0;this.k=0;this.pesan='';this.G=u.lg.G;this.G.lmb=1.55;this.G.tunggu=1;this.ks=JENIS[u.lg.A.k].ks}
  // butang yang boleh digunakan pada langkah ini
  ada(b){return b===['tekan','angkat','tekan','tekan','kuasa','tekan'][this.n]}
  ke(n){this.n=n;this.t=0;this.k=0;this.sl='';this.u.snd.tone(700+n*60,.10,.04)}
  // sebelum G.langkah: hadkan input dan keadaan
  sebelum(dt,I){const G=this.G,[a,b]=G.s;this.t+=dt;if(!this.ada('tekan'))I.tekan=false;if(!this.ada('angkat')&&!(this.n===2))I.angkat=false;if(!this.ada('kuasa'))I.kuasa=false;if(G.fasa==='jumpa')return;G.t=1;
    if(this.n===0){a.g=Math.max(a.g,.66);a.sm=0;G.x=Math.max(-.2,Math.min(.55,G.x));if(a.ps>.2)a.ps=.2;if(this.k>=3)this.ke(1)}
    else if(this.n===1){b.g=.14;a.guna=1;a.ps=0;a.g=Math.max(a.g,.6);a.sm=0;G.v=0;if(G.fasa==='angkat'){this.ke(2);G.mudah=1.4;G.laju=.60}}
    else if(this.n===2){if(G.fasa==='angkat'&&G.A){G.A.sl=0;G.A.pr=1;G.A.id=0;G.A.t=0}else if(G.fasa==='jatuh'&&G.tm>2){G.mt=[0,0];G.semula();this.u.D.semula();this.u.pip();this.ke(3)}}
    else if(this.n===3){if(this.k&&G.A){G.fasa='gelut';G.A=null;for(const s of G.s){s.guna=0;s.P=G.tempo(s);s.tt=s.P}}if(G.fasa==='gelut'){if(this.k>0){if((this.jd=(this.jd||0)+dt)>1){this.ke(4)}}else if(this.t>.5&&!G.A){G.lmb=1.55;G.mulaAngkat(1,0,1,()=>{})}}else if(G.A){G.A.sl=0;G.A.id=0;G.A.t=0;G.A.pr=1;G.A.th=.30+.10*Math.sin(this.t*2.2);G.A.m=.45}}
    else if(this.n===4){if(!this.k){a.sm=1;a.ps=0;a.guna=1;b.g=Math.max(b.g,.5);G.v=0;G.x*=.98}else if(this.t>3.6)this.ke(5)}}
  // peristiwa daripada G
  acara(e,a){const G=this.G;if(e==='rentak'&&a.i===0){if(a.h==='gelincir')this.sl=G.s[0].er>0?'awal':'lewat';else{this.sl='';if(this.n===0)this.k++}}
    else if(e==='sasar'&&a.i===0)this.sl=a.c;else if(e==='kaki')this.sl='';
    else if(e==='paut'&&this.n===3){this.k=1}
    else if(e==='kuasa'&&this.n===4){this.k=1;this.t=0}}
  // ayat pada papan arahan
  ayat(){const G=this.G,A=G.A,n=this.n;if(G.fasa==='jumpa')return n?$L('Sekarang giliran kau bertahan.'):$L('Latihan sekejap. Lawan ni tak akan melawan.');
    if(n===0)return this.sl==='awal'?$L('Awal sangat. Tunggu gelang rapat dulu.'):this.sl==='lewat'?$L('Lewat sikit. Tekan sebaik gelang rapat.'):this.k?$L`Bagus. Lagi ${3-this.k} kali, ikut gelang.`:$L('Tengok gelang yang mengecil. Ketuk {tolak} bila gelang rapat pada butang.');
    if(n===1)return $L('Bar dia merah: dia dah letih. Tekan {angkat} untuk mengungkit.');
    if(n===2){if(!A||G.fasa==='jatuh')return $L('Itu dia. Tiga pasang kaki tercabut, dia terpelanting.');if(A.siap)return $L('Semua kaki dah tercabut. Tekan {baling}');if(A.dl)return $L('Lepas sekarang!');if(A.hd)return $L('Terus tahan sampai jarum masuk hijau...');return this.sl==='awal'?$L('Awal sangat. Tahan lama sikit, sampai jarum masuk hijau.'):this.sl==='lewat'?$L('Terlewat. Lepas sebaik jarum masuk hijau.'):A.st?$L`Sepasang kaki tercabut. Lagi ${3-A.st} kali.`:$L('Tahan {tekan} dan jarum naik. Lepas bila jarum dalam zon hijau.')}
    if(n===3)return this.k?$L('Bagus, kau berpaut balik.'):this.sl==='awal'?$L('Awal sangat. Tunggu gelang rapat dulu.'):this.sl==='lewat'?$L('Lewat sikit. Tekan sebaik gelang rapat.'):$L('Sekarang kau yang diangkat. Ketuk {paut} bila gelang rapat, tiga kali.');
    if(n===4)return this.k?this.nm(this.ks)[1]:$L`Setiap ketukan tepat mengisi kuasa. Dah penuh, tekan ${'{'+this.ks+'}'}`;
    return''}
  get hijau(){return this.n===2&&this.G.fasa==='angkat'&&!!this.G.A?.dl}
  get siap(){return this.n>4}
}
