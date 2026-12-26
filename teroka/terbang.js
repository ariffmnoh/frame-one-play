// Lepaskan kumbang: dia berjalan di atas dahan, membuka sayap keras, membentang sayap nipis, kemudian terbang masuk hutan.
// Rujukan: Truong dkk. 2014 (kumbang badak naik terbang tanpa melompat, hanya dengan daya kepak), sayap keras terbuka dulu dan
// berkepak kecil serentak dengan sayap nipis (Truong dkk. 2012), kira-kira 38 kepakan sesaat dengan sapuan lebih 160 darjah.
import * as T from 'three';
import {clamp,lerp,sm} from './world.js';
import {Serangga} from './serangga.js';
import {Dahan} from './laga.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),TAU=Math.PI*2,BY=7,HZ=38;
let SY=null;
// sayap nipis: pangkal sempit, urat tebal di tepi depan, hujung bulat, lekuk di tepi belakang
const sayap=()=>{if(SY)return SY;const c=document.createElement('canvas');c.width=512;c.height=224;const x=c.getContext('2d'),bt=()=>{x.beginPath();x.moveTo(4,56);x.bezierCurveTo(90,30,250,18,380,26);x.bezierCurveTo(470,34,508,70,500,104);x.bezierCurveTo(486,150,390,170,300,166);x.bezierCurveTo(262,162,250,150,232,164);x.bezierCurveTo(180,206,96,202,56,150);x.bezierCurveTo(34,118,20,84,4,56);x.closePath()};bt();const g=x.createLinearGradient(0,0,512,0);g.addColorStop(0,'rgba(150,92,40,.62)');g.addColorStop(.35,'rgba(178,120,62,.36)');g.addColorStop(1,'rgba(150,100,54,.46)');x.fillStyle=g;x.fill();x.save();bt();x.clip();x.lineCap='round';const u=(w,a,P)=>{x.strokeStyle=`rgba(62,32,12,${a})`;x.lineWidth=w;x.beginPath();x.moveTo(P[0],P[1]);x.bezierCurveTo(...P.slice(2));x.stroke()};
  u(11,.92,[4,54,110,30,220,24,330,30]);u(7,.85,[6,60,120,52,210,44,318,40]);u(5,.75,[330,30,400,36,440,60,452,92]);u(4.5,.75,[8,66,130,78,250,78,372,60]);u(3.5,.62,[10,72,120,104,240,116,352,112]);u(3,.55,[352,112,410,108,450,104,490,112]);u(3,.55,[16,80,90,130,160,140,232,160]);u(2.6,.5,[20,90,70,150,110,176,150,188]);u(2.4,.45,[372,60,410,80,430,110,432,150]);u(2.2,.42,[250,117,270,130,290,150,300,166]);x.fillStyle='rgba(84,44,16,.38)';x.beginPath();x.ellipse(338,52,26,14,.2,0,TAU);x.fill();x.restore();const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
  const q=new T.PlaneGeometry(1.16,.507,12,5),p=q.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i)/1.16+.5,Y=p.getY(i);p.setXYZ(i,X*1.16,Y+.11-.05*X,.030*Math.sin(X*Math.PI)-.22*(Y-.02)*(Y-.02))}q.computeVertexNormals();return SY={t,q}};
export class Lepas extends Dahan{
  // malam: dari serambi waktu malam, cahaya bulan
  siap(b,malam){this.k.forEach(s=>s?.buang());this.k=[null,null];const s=this.s=new Serangga(b.k,b.mm,this.lo);s.w=new T.Group();this.S.add(s.w);s.w.add(s.g);for(const q of s.sp)if(q.tipis)q.h.removeFromParent();s.sp=s.sp.filter(q=>!q.tipis);const{t,q}=sayap(),lb=s.zb/.62;
    // kabur gerak: beberapa bayang sayap sepanjang masa satu bingkai terbuka
    this.sy=[1,-1].map(k=>{const h=new T.Group();h.scale.x=k;h.position.set(k*lb*.30,.075,lb*.34);s.b.add(h);return{k,h,L:Array.from({length:BY},()=>{const o=new T.Group(),m=new T.Mesh(q,new T.MeshStandardMaterial({map:t,transparent:true,side:T.DoubleSide,depthWrite:false,roughness:.32,envMapIntensity:.8}));m.renderOrder=5;o.add(m);h.add(o);return o})}});
    const x=malam?.42:1,K=this.key;K.color.setRGB(...(malam?[.62,.74,1]:[1,.86,.62]));K.intensity=malam?1.5:4.2;for(const o of this.S.children){if(o.isHemisphereLight)o.intensity=malam?.34:.95;if(o.isMesh&&o.position.z<-3){o.material.color.setScalar(malam?.16:1);o.scale.setScalar(2.1);o.position.set(.6,1.0,-4)}if(o.isMesh&&o.material.transparent&&o.material.roughness<.2)o.visible=false}this.S.environmentIntensity=x;
    this.T=0;this.jl=0;this.x=-.045;this.fp=0;this.e=0;this.b_=0;this.A=0;this.pt=0;this.ps=V(this.x,0,.004);this.vl=V();this.hd=0;this.rl=0;this.nk=0;this.gl=0;const L=s.L;this.C0=V(this.x+L*1.2,L*1.35+.008,L*2.9+.050);this.pos.copy(this.C0).add(V(.05,.03,.05));this.look.set(this.x+L*.3,L*.35,0);this.r0=.60;this.G0=0}
  // pulangkan {hum: kekuatan dengung, jauh, habis}
  gerak(dt,asp){this.t+=dt;const T0=this.T+=dt,s=this.s,L=s.L,ke=(a,b,l)=>a+(b-a)*(1-Math.exp(-dt*l));
    // 0-1.5 jalan, 1.5-2.2 berhenti dan meninjau, 2.2-2.9 sayap keras, 2.75-3.3 sayap nipis, 3.2 mula kepak, 3.75 naik
    const jln=sm(0,.25,T0)*(1-sm(1.25,1.6,T0)),v=jln*L*.62,naik=3.75,ap=T0>naik;if(!ap){this.x+=v*dt;this.jl+=v*dt/(L*.34);this.ps.x=this.x}
    this.e=ke(this.e,sm(2.2,2.85,T0),16);this.b_=ke(this.b_,sm(2.72,3.30,T0),14);this.A=ke(this.A,sm(3.15,3.7,T0),12);
    if(ap){const u=T0-naik,f=sm(0,.35,u),hd=sm(.30,1.25,u)*2.02;this.nk=f;this.hd=hd;
      // daya angkat melebihi berat sedikit demi sedikit, kemudian badan condong dan meluncur ke depan
      const lj=lerp(.10,1.75,sm(.15,1.6,u)),nk=lerp(.55,.24,sm(.5,1.5,u))*sm(0,.30,u)+.05*Math.sin(u*5.1)*sm(.6,1.2,u),d=V(Math.cos(hd),0,-Math.sin(hd));this.vl.lerp(d.multiplyScalar(lj*sm(.10,.55,u)).setY(nk*.86),1-Math.exp(-dt*6));this.ps.addScaledVector(this.vl,dt);this.rl=ke(this.rl,.42*sm(.3,.7,u)*(1-sm(1.1,1.6,u))+.08*Math.sin(u*4.3),5)}
    // tegak badan: lebih kurang 60 darjah masa naik, turun ke 38 darjah bila meluncur
    const tj=ap?lerp(1.02,.66,sm(.5,1.5,T0-naik)):.10*sm(1.5,1.9,T0)+.16*sm(2.9,3.6,T0)+.03*Math.sin(T0*2.1)*sm(1.5,1.8,T0)*(1-this.A);this.pt=ke(this.pt,tj,ap?4.6:7);
    s.pose(dt,T0>1.6&&T0<2.7?'siaga':'rehat');s.kb=0;s.langkah(this.jl,jln>.02?1:.12);
    this.fp+=dt*HZ*lerp(.55,1,this.A);const sr=Math.sin(this.fp*TAU),A=this.A,e=this.e;s.el.forEach((h,i)=>{const q=i?-1:1;h.rotation.set(-.30*e,-q*(.36*e+.13*A*sr),q*(1.12*e+.05*A*sr))});
    // satu bingkai skrin merangkumi lebih separuh kepakan
    const bk=this.b_,sp=Math.min(1,HZ/60)*clamp(A*1.4);for(const S of this.sy){S.h.visible=bk>.02;S.L.forEach((o,i)=>{const f=(this.fp-sp*i/BY)*TAU,a=lerp(.10,1.22,A)*Math.sin(f)+lerp(-.10,.22,A),pk=Math.cos(f)*A;o.visible=i===0||A>.04;o.rotation.set(-.55*pk,-(a),lerp(-1.30,.10,bk),'ZYX');const m=o.children[0];m.scale.set(lerp(.42,1,bk),lerp(.35,1,bk),1);m.material.opacity=lerp(1,.34,clamp(A*1.6))*(1-.35*Math.abs(Math.cos(f))*A)})}
    // kaki: melipat ke belakang masa terbang, terlepas dari dahan satu pasang demi satu pasang
    if(s.kk&&ap){const u=T0-naik;for(const l of s.kk){const g=sm(.02+l.i*.05,.30+l.i*.06,u);l.h.rotation.set(-.55*g+.05*Math.sin(T0*9+l.i*2),l.q*.20*g,-l.q*.30*g)}}
    // getar badan ikut kepak
    const gg=A*.0010*Math.sin(this.fp*TAU+1),el=s.L*.5;s.w.position.set(this.ps.x,this.ps.y+s.zb*L+.0028+gg,this.ps.z);s.w.rotation.set(0,this.hd,0);s.g.quaternion.setFromRotationMatrix(this.M4.makeBasis(V(0,0,1),V(1,0,0),V(0,1,0)));const pv=lerp(1,0,this.nk);s.g.position.set(-el*(1-Math.cos(this.pt))*pv,el*Math.sin(Math.max(0,this.pt))*.9*pv,0);s.b.rotation.set(this.pt,this.rl*-1,0);
    if(ap&&!this.G0){this.G0=1;this.serpih(this.x,6,-1)}for(let i=0;i<40;i++){const q=this.sp[i];q.v.y-=3*dt;q.p.addScaledVector(q.v,dt);this.M4.makeRotationFromEuler(new T.Euler(q.r+this.t*9,q.r*2+this.t*7,0)).setPosition(q.p);this.sr.setMatrixAt(i,this.M4)}this.sr.instanceMatrix.needsUpdate=true;
    // kamera: dekat masa di dahan, kemudian mengikut dengan mata sahaja
    const c=V().copy(s.w.position).add(V(L*.12,L*.10,0)),u=T0-naik,ft=ap?sm(0,.9,u):0,P=this.C0.clone().add(V((this.x-this.C0.x+L*1.25)*.9+.012*Math.sin(this.t*.6),ft*.075,ft*.15+.050*sm(2.7,3.7,T0)-L*.35*sm(1.4,2.6,T0)*(1-ft)));this.pos.lerp(P,1-Math.exp(-dt*2.6));this.look.lerp(c,1-Math.exp(-dt*(ap?lerp(16,9,ft):4)));const C=this.C,fv=lerp(30,24,ap?sm(.8,2.4,u):0);C.position.copy(this.pos);C.lookAt(this.look);if(C.aspect!==asp||C.fov!==fv){C.aspect=asp;C.fov=fv;C.updateProjectionMatrix()}C.updateMatrixWorld();C.matrixWorldInverse.copy(C.matrixWorld).invert();
    const jr=s.w.position.distanceTo(this.pos),kc=ap?1-sm(1.9,2.7,u):1;s.g.scale.setScalar(L*Math.max(.001,kc));return{hum:A*clamp(.35/jr,0,1)*kc,x:s.w.position.x,habis:u>2.9}}
}
