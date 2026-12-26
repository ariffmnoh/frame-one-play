// Bola sebagai alat di tangan: dipegang, dibidik ikut pandangan, dibaling dengan ayunan lengan, kemudian Koko bawa balik.
// Kedudukan tangan ditulis dalam rangka kamera: f = arah jari, b = arah belakang tangan. x kanan, y atas, -z depan.
import * as T from 'three';
import {Lengan,pegang,bolaS,sikuDari,pergelangan,campurM,genggam} from './tangan.js';
import {Bola} from './tingkah.js';
import {tanahY} from './world.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const K=(p,f,b)=>{const F=V(...f).normalize(),X=V(...b).addScaledVector(F,-V(...b).dot(F)).normalize(),Y=F.clone().negate();return new T.Matrix4().makeBasis(X,Y,V().crossVectors(X,Y)).setPosition(V(...p))};
// pegang: tapak ke atas, bola di hujung tapak. tarik: tangan di sebelah telinga. lepas: lengan lurus ke depan. ikut: tangan jatuh menyilang badan
const PS={pegang:K([.165,-.215,-.365],[-.26,.52,-.82],[.42,-.72,-.55]),tarik:K([.255,-.090,-.300],[-.06,.95,.30],[.42,.24,.87]),lepas:K([.135,-.085,-.505],[-.12,.36,-.93],[.12,.92,.36]),ikut:K([-.03,-.235,-.46],[-.46,-.66,-.60],[.20,.62,-.76]),turun:K([.27,-.62,-.20],[-.10,-.35,-.93],[.75,.5,-.25])};
// dilihat dari luar: bola dibawa di pinggang, ditarik ke belakang telinga, dilepaskan di depan bahu
const PS3={pegang:K([.235,-.560,-.300],[-.20,.10,-.97],[.30,-.93,-.16]),tarik:K([.335,-.030,.110],[-.10,.70,.70],[.30,-.60,.72]),lepas:K([.205,.060,-.430],[-.10,.62,-.77],[.12,.77,.62]),ikut:K([-.02,-.42,-.42],[-.42,-.72,-.54],[.30,.52,-.79]),turun:K([.245,-.765,-.040],[-.03,-.98,-.18],[.97,.0,-.20])};
export class BolaTangan{
  // scene, cam, pl, UH, snd, vib, mat, cb(e)
  constructor(o){Object.assign(this,o);this.on=0;this.st='';this.t=0;this.k=0;this.dip=0;this.g=new T.Group();this.g.userData.noMask=1;this.g.visible=false;o.scene.add(this.g);const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.lineWidth=9;x.strokeStyle='#15170fd0';x.lineWidth=20;x.beginPath();x.arc(64,64,52,0,7);x.stroke();x.lineWidth=9;x.strokeStyle='#ff8a3c';x.beginPath();x.arc(64,64,52,0,7);x.stroke();x.fillStyle='#ff8a3c';x.beginPath();x.arc(64,64,7,0,7);x.fill();
    this.gl=new T.Mesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:Object.assign(new T.CanvasTexture(c),{colorSpace:T.SRGBColorSpace,anisotropy:8}),toneMapped:false,transparent:true,depthWrite:false,depthTest:false,opacity:0}));this.gl.renderOrder=2;this.gl.visible=false;this.gl.userData.noMask=1;o.scene.add(this.gl)}
  siap(){if(this.L)return;this.L=new Lengan(this.g,0,this.mat,{gelang:1});const r=.027;this.gB=pegang(bolaS(r),{r,serong:0,tetap:1,tapak:.7,naik:-.012,geser:V(-.006,-.006,.012),jari:[[0,.10,.05,.10],[0,.10,.05,.02],[0,.10,.05,-.06],[0,.12,.06,-.14]],had:[1.2,1.3,.8]});this.pusat=V().setFromMatrixPosition(this.gB.H);this.buka=genggam(()=>1,{had:[.10,.22,.12],ibuTetap:1})}
  get UH(){return this.uh()}
  get bola(){return this.UH.koko?.bola}
  togol(v){v=v??!this.on;if(!!v===!!this.on)return false;if(v){if(!this.UH.adaKoko)return false;this.siap();this.on=1;this.UH.koko.mulaMain();this.L.pose(this.gB.h);this.set('naik')}else{this.on=0;this.st='';this.k=0;this.dip=0;this.gl.visible=false;this.g.visible=false;this.UH.koko?.lepaskan()}this.cb(v?'mula':'tamat');return true}
  set(s){this.st=s;this.t=0;this.M0=this.M?this.M.clone():(this.tp>.5?PS3:PS).turun.clone();this.cb('st')}
  down(){if(this.st==='pegang')this.set('cas')}
  up(){if(this.st==='cas'){this.kv=this.k;this.set('baling')}}
  batal(){if(this.st==='cas')this.set('naik')}
  laju(k){const s=lerp(4.6,11.6,Math.pow(k,.9)),el=clamp(this.pl.pitch+lerp(.44,.30,k),-.35,1.05),y=this.pl.yaw;return V(-Math.sin(y)*Math.cos(el),Math.sin(el),-Math.cos(y)*Math.cos(el)).multiplyScalar(s)}
  // kamera menunduk sekejap masa mengambil bola dari tanah
  kamera(dt,cam){const d=this.on&&this.st==='ambil'?sm(0,.50,this.t)*(1-sm(.66,1.15,this.t)):0;this.dip+=(d-this.dip)*(1-Math.exp(-22*dt));if(this.dip<.002)return;const y=this.pl.yaw,k=this.dip,b=this.bola.p;if(this.st==='ambil'&&this.t<.58){const c=cam.position,dx=b.x-c.x+Math.sin(y)*.4,dz=b.z-c.z+Math.cos(y)*.4,d=Math.max(.25,Math.hypot(dx,dz));let e=Math.atan2(-dx,-dz)-y;e=Math.atan2(Math.sin(e),Math.cos(e));this.ly=clamp(e,-.9,.9);this.lp=clamp(-Math.atan2(c.y-.95-b.y,d)+.0-this.pl.pitch,-1.1,.3)}
    cam.position.y-=.95*k;cam.position.x-=Math.sin(y)*.40*k;cam.position.z-=Math.cos(y)*.40*k;cam.rotation.x+=(this.lp||0)*k;cam.rotation.y+=(this.ly||0)*k}
  tik(dt,cam){this.C=cam;if(!this.on)return;const q=this.UH.koko,b=this.bola,pl=this.pl;if(!this.UH.adaKoko||!b)return this.togol(false);this.t+=dt;this.w=(this.w||0)+pl.speed*dt*2.9;const st=this.st,t=this.t,P_=this.tp>.5?PS3:PS;let M,op=0;
    // ayunan berjalan dan lambat sikit ikut pusingan kepala
    const j=clamp(pl.speed/2.2),gy=V(Math.sin(this.w)*.010*j-clamp((pl.vy||0)*.010,-.03,.03),Math.abs(Math.cos(this.w))*.012*j+.0025*Math.sin(t*1.7)-clamp((pl.vp||0)*.008,-.025,.025),0);
    if(st==='naik'){const u=sm(0,.34,t);M=campurM(this.M0,P_.pegang,u);if(t>=.34)this.set('pegang')}
    else if(st==='pegang')M=P_.pegang.clone();
    else if(st==='cas'){this.k=clamp(t/.85);const u=sm(0,.30,t);M=campurM(this.M0,P_.tarik,u);const g=.0016*sm(.7,1,this.k);M.elements[12]+=g*Math.sin(t*61);M.elements[13]+=g*Math.sin(t*53)}
    else if(st==='baling'){const T1=.115;if(t<T1){const u=t/T1;M=campurM(this.M0,P_.lepas,u*u);op=sm(.6,1,u)}else{if(!this.lps){this.lps=1;const v=this.laju(this.kv),c=V(.10,.06,-.62).applyMatrix4(cam.matrixWorld);b.p.copy(c);b.v.copy(v);b.w.set(Math.cos(pl.yaw),0,-Math.sin(pl.yaw)).multiplyScalar(-14*(.4+this.kv));b.diTangan=0;b.dipegang=0;b.diam=false;q.dibaling=1;this.snd.baling?.();this.vib(12);this.cb('baling')}op=1;M=t<.30?campurM(P_.lepas,P_.ikut,1-(1-(t-T1)/.185)**2):campurM(P_.ikut,P_.turun,sm(.30,.62,t));if(t>.64){this.lps=0;this.k=0;this.set('tunggu')}}}
    else if(st==='tunggu'){M=P_.turun.clone();op=1;const d=Math.hypot(b.p.x-pl.pos.x,b.p.z-pl.pos.z),kk=q.sk&&q.dibaling;
      if(b.diTangan)this.set('naik'); // bola hanyut: bola lain dikeluarkan
      else if(!b.dipegang&&!q.dibaling&&this.sampai){if(d<1.55&&pl.speed<1.2&&Math.abs(b.p.y-tanahY(b.p.x,b.p.z))<.12)this.set('ambil');else if(d>7){this.sampai=0;q.dibaling=1}}}
    else if(st==='ambil'){op=1;const u=sm(.16,.56,t),w=V(b.p.x,b.p.y,b.p.z);if(t<.58){// tangan mencapai bola di tanah
        const a=w.applyMatrix4(cam.matrixWorldInverse),R=K([0,0,0],[-.05,-.72,-.69],[.15,.68,-.72]),p=a.sub(this.pusat.clone().applyMatrix4(R)),S=V(.19,-.24,.02),v=p.clone().sub(S),l=v.length();if(l>.51)p.copy(S).addScaledVector(v,.51/l);R.setPosition(p);M=campurM(this.M0,R,u);op=1-sm(.46,.57,t)}
      else{op=0;if(!this.amb){this.amb=1;this.M0=this.M.clone();b.diTangan=1;b.diam=true;b.v.set(0,0,0);this.vib(8);this.snd.usap?.(.3)}M=campurM(this.M0,P_.pegang,sm(.62,1.10,t));if(t>1.15){this.amb=0;this.sampai=0;this.set('pegang')}}}
    if(!M)return;this.M=M.clone();const W=M.clone();W.elements[12]+=gy.x;W.elements[13]+=gy.y;
    // siku kekal di bawah kanan kamera; bahu bergerak sikit bila membaling
    const S=V(.185,-.235,.05),ek=sikuDari(S,V().setFromMatrixPosition(W),V(.55,-.80,.25)),C=cam.matrixWorld,D=C.clone().multiply(W);this.g.visible=st!=='tunggu'||t<.2;this.L.campur(this.gB.h,this.buka,op);this.L.bahu=S.clone().applyMatrix4(C);this.L.letak(D,ek.applyMatrix4(C),this.L.bahu);
    if(b.diTangan){b.p.copy(this.pusat).applyMatrix4(D);b.m.position.copy(b.p);b.m.quaternion.setFromRotationMatrix(D);b.m.visible=true}
    this.tuju(dt)}
  // gelang di tanah: tempat bola akan jatuh kalau dilepaskan sekarang
  tuju(dt){const on=this.st==='cas',m=this.gl;m.material.opacity+=((on?.95:0)-m.material.opacity)*(1-Math.exp(-(on?9:14)*dt));m.visible=m.material.opacity>.02;if(!on||(this.tr=(this.tr||0)-dt)>0)return;this.tr=.08;const b=this.bola,s=b.salin();s.p=V(.10,.06,-.62).applyMatrix4((this.C||this.cam).matrixWorld);s.v=this.laju(this.k);let h=null;for(let i=0;i<70;i++){const y0=s.v.y;Bola.langkah(s,.04);if(s.p.y<=s.tanah(s.p.x,s.p.z)+s.r+.012){h=s.p;break}}if(!h)return;const y=Math.max(s.tanah(h.x,h.z),0),e=.25,n=V(tanahY(h.x-e,h.z)-tanahY(h.x+e,h.z),2*e,tanahY(h.x,h.z-e)-tanahY(h.x,h.z+e)).normalize(),d=h.distanceTo(this.cam.position);m.position.set(h.x,y+.02,h.z);if(y<=.001)n.set(0,1,0);m.quaternion.setFromUnitVectors(V(0,1,0),n);m.scale.setScalar(clamp(.55+d*.085,.7,1.9))}
}
