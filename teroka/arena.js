// Arena: cari orang lain yang sedang mencari lawan, padankan, kemudian sambungkan kedua-dua peranti dalam satu bilik.
// Pelayan hanya menyampaikan mesej. Tiada apa-apa tentang pemain disimpan: nama dan kumbang hanya dihantar kepada lawan.
import {PELAYAN,adaAwan} from './awan.js';
const PV='1',rawak=()=>Math.random().toString(36).slice(2,10),kini=()=>performance.now();
export const adaArena=()=>adaAwan();
export class Arena{
  // cb: {bil(n), jumpa({d,hos}), mula({benih,hos,dalam}), mesej(m), batal(kenapa), putus()}
  constructor(cb,url=PELAYAN.url,kunci=PELAYAN.kunci){this.cb=cb;this.url=url.replace(/^http/,'ws')+'/realtime/v1';this.kunci=kunci;this.id=rawak();this.st='mati';this.jauh=new Map();this.bilN=null}
  async klien(){if(this.C)return this.C;const M=await import('./rt.js');return this.C=this.C||new M.RealtimeClient(this.url,{params:{apikey:this.kunci},accessToken:async()=>this.kunci,timeout:9000})}
  // masuk ruang menunggu tanpa mencari, supaya bilangan orang yang mencari boleh ditunjuk
  async lobi(){if(this.L)return this.siapL;const C=await this.klien(),L=this.L=C.channel('arena-'+PV,{config:{presence:{key:this.id},broadcast:{self:false,ack:false}}});if(this.st==='mati')this.st='lobi';
    L.on('presence',{event:'sync'},()=>this.segar());L.on('broadcast',{event:'a'},({payload:m})=>this.dariLobi(m));
    return this.siapL=new Promise((ok,x)=>{L.subscribe(s=>{if(s==='SUBSCRIBED'){if(!ok){if(this.st==='cari')this.jejak();return}ok(true);ok=null}else if(s==='CHANNEL_ERROR'||s==='TIMED_OUT'){this.bilN=null;x?.(new Error(s));x=null;if(this.st==='cari')this.cb.putus?.('lobi')}})})}
  jejak(){this.L?.track({c:1,t:this.t0})}
  orang(){const o=[];if(this.L)for(const[id,A]of Object.entries(this.L.presenceState())){const p=A.at(-1);if(id!==this.id&&p?.c)o.push({id,t:+p.t||0})}return o}
  segar(){const O=this.orang();if(O.length!==this.bilN){this.bilN=O.length;this.cb.bil?.(O.length)}this.cuba()}
  // mula mencari. d: maklumat yang dihantar kepada lawan, {kod, sm}
  async cari(d){this.d=d;this.t0=Date.now();this.st='cari';this.jauh.clear();try{await this.lobi()}catch(e){this.lepas();this.st='mati';throw e}if(this.st!=='cari')return;this.jejak();this.cuba();clearInterval(this.jm);this.jm=setInterval(()=>this.cuba(),2500)}
  // yang paling lama menunggu mengajak yang seterusnya. Ikut giliran, orang pertama mengajak orang kedua, ketiga mengajak keempat
  cuba(){if(this.st!=='cari'||this.aj&&kini()<this.aj.had)return;this.aj=null;const n=kini(),O=[...this.orang().filter(o=>(this.jauh.get(o.id)||0)<n),{id:this.id,t:this.t0}].sort((a,b)=>a.t-b.t||(a.id<b.id?-1:1)),i=O.findIndex(o=>o.id===this.id);if(i%2||!O[i+1])return;const o=O[i+1];this.aj={ke:o.id,bilik:rawak()+rawak(),had:n+4000};this.jauh.set(o.id,n+9000);this.kirimL({j:'ajak',ke:o.id,bilik:this.aj.bilik,d:this.d})}
  kirimL(m){this.L?.send({type:'broadcast',event:'a',payload:{...m,dari:this.id}})}
  dariLobi(m){if(!m||m.ke!==this.id)return;if(m.j==='ajak'){if(this.st!=='cari'||this.aj&&kini()<this.aj.had&&this.aj.ke!==m.dari)return this.kirimL({j:'sibuk',ke:m.dari,bilik:m.bilik});this.kirimL({j:'setuju',ke:m.dari,bilik:m.bilik,d:this.d});this.masuk(m,false)}
    else if(m.j==='setuju'&&this.st==='cari'&&this.aj?.bilik===m.bilik)this.masuk(m,true);else if(m.j==='sibuk'&&this.aj?.bilik===m.bilik)this.aj=null}
  // bilik berdua
  masuk(m,hos){this.st='jumpa';this.aj=null;clearInterval(this.jm);this.L?.untrack();this.hos=hos;this.sd=[0,0];this.rtt=[];const B=this.B=this.C.channel('laga-'+PV+'-'+m.bilik,{config:{broadcast:{self:false,ack:false}}});B.on('broadcast',{event:'m'},({payload:q})=>this.dariBilik(q));B.subscribe(s=>{if(this.B!==B)return;if(s==='SUBSCRIBED'){this.dlm=1;this.kirim({j:'hai'});if(this.sd[0])this.kirim({j:'sedia'})}else if((s==='CHANNEL_ERROR'||s==='TIMED_OUT'||s==='CLOSED')&&this.st!=='lobi')this.cb.putus?.('bilik')});this.cb.jumpa({d:m.d||{},hos})}
  kirim(m){if(this.B&&this.dlm)this.B.send({type:'broadcast',event:'m',payload:m})}
  sedia(){if(this.st!=='jumpa'||this.sd[0])return;this.sd[0]=1;this.kirim({j:'sedia'});this.cubaMula()}
  dariBilik(m){this.akhir=kini();if(m.j==='hai'){if(this.sd[0])this.kirim({j:'sedia'});this.gema()}else if(m.j==='g')this.kirim({j:'h',t:m.t});else if(m.j==='h'){this.rtt.push(kini()-m.t);this.rtt.length<5?this.gema():this.cubaMula()}
    else if(m.j==='sedia'){this.sd[1]=1;if(!this.rtt.length)this.gema();this.cubaMula();this.cb.sedia?.()}else if(m.j==='mula'&&!this.hos&&this.st==='jumpa'){this.st='laga';const r=this.tengah();this.cb.mula({benih:m.benih,hos:false,dalam:Math.max(0,m.dl-r/2)})}
    else if(m.j==='batal'||m.j==='keluar'){const s=this.st;this.keluarBilik();this.cb.batal?.(m.j,s)}else if(m.j==='i')this.cb.mesej(m)}
  gema(){if(this.rtt.length<5)this.kirim({j:'g',t:kini()})}
  tengah(){const a=[...this.rtt].sort((x,y)=>x-y);return a.length?a[a.length>>1]:160}
  cubaMula(){if(!this.hos||this.st!=='jumpa'||!this.sd[0]||!this.sd[1]||this.rtt.length<3)return;this.st='laga';const benih=1+Math.floor(Math.random()*1e6),dl=1700;this.kirim({j:'mula',benih,dl});this.cb.mula({benih,hos:true,dalam:dl})}
  // berhenti mencari atau menolak padanan
  henti(){if(this.st==='jumpa'||this.st==='laga')this.kirim({j:this.st==='laga'?'keluar':'batal'});clearInterval(this.jm);this.aj=null;if(this.L&&this.st==='cari')this.L.untrack();const b=this.B;if(b)setTimeout(()=>this.tutupB(b),250);this.B=null;this.dlm=0;this.st=this.L?'lobi':'mati'}
  keluarBilik(){const b=this.B;this.B=null;this.dlm=0;if(b)this.tutupB(b);this.st=this.L?'lobi':'mati'}
  tutupB(b){try{this.C?.removeChannel(b)}catch{}}
  // tutup semua sambungan
  lepas(){this.henti();const C=this.C,L=this.L;this.L=null;this.siapL=null;this.bilN=null;this.C=null;this.st='mati';if(C)setTimeout(()=>{try{if(L)C.removeChannel(L);C.disconnect()}catch{}},300)}
}
