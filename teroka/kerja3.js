// Kerja dalam pandangan orang ketiga: badan memegang alat yang sama seperti dalam pandangan mata sendiri, dan kamera cari sudut yang nampak kedua-dua tangan.
// Pancing, bola dan kamera guna tangan alat itu sendiri. Cangkul, penyepit dan jaring dipegang oleh tangan badan.
import * as T from 'three';
import {pegang,silinder,dudukkan,pusingSelesa} from './tangan.js';
import {tanahY} from './world.js';
import {PL} from './alat.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},UP=V(0,1,0);
const G={},gen=r=>G[r]||(G[r]=pegang(silinder(r),{r,sepanjang:1})),BALIK=new T.Matrix4().makeRotationX(Math.PI);
// genggam batang alat: W rangka alat (z sepanjang batang), d jarak dari pangkal, b = ibu jari ke hujung z negatif
const batang=(W,d,r,kiri,siku,b=1)=>{const g=gen(r),X=W.clone().multiply(new T.Matrix4().makeTranslation(0,0,d));const s=X.getMaxScaleOnAxis();if(Math.abs(s-1)>.01){const p=V().setFromMatrixPosition(X),q=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().extractRotation(X));X.compose(p,q,V(1,1,1))}if(b)X.multiply(BALIK);const M=dudukkan(g,X,kiri,0,pusingSelesa(g,X,kiri,siku));return{M,h:g.h,w:V().setFromMatrixPosition(M)}};
const alat=L=>L?.visible&&L.Mk?{alat:L,w:V().setFromMatrixPosition(L.Mk)}:null;
export class Kerja3{
  constructor(o){Object.assign(this,o)}
  // tempat berdiri untuk kerja di tanah
  tempat(k){const c=k.c,F=k.F,R=k.Rt,j=k.f==='sampah'?'sampah':k.j==='cacing'?'gali':'jaring';if(j==='sampah'&&k.b.apung)return null;const[a,b]=j==='gali'?[-1.10,-.05]:j==='sampah'?[-.98,-.02]:[-1.42,-.02];return V(c.x+F.x*a+R.x*b,0,c.z+F.z*a+R.z*b)}
  // kerja sekarang, atau null bila berjalan biasa
  kini(){const{FP,BT,KT,CU,O3,pl}=this;
    if(FP.on&&FP.st!=='tunjuk'){const st=FP.st,lw=st==='lawan',T_=cl((FP.T||0)/22),u=cl((FP.ct||0)/.35);return{j:'pancing',h:FP.az+Math.PI,kam:{D:3.05,bh:.86,ty:.16},tg:()=>({L:alat(FP.al),R:alat(FP.ar)}),bd:{cd:lw?-.05-.17*T_:st==='cas'?-.07*u:st==='lontar'?.12:.02,pt:st==='cas'?-.22*u:st==='lontar'?.10:lw?-FP.steer*.28:-.04,rd:lw?.03+.07*T_:st==='lontar'?.03:0,sg:lw?.15:.09,lb:lw?.05:.02,kc:st==='lontar'?16:0},pol:{L:[.55,-.95,-.2],R:[-.65,-.95,-.35]},lihat:st==='sedia'?null:lw?FP.p:st==='cas'?FP.ret.position:FP.bait}}
    if(BT.on)return{j:'bola',h:pl.yaw+Math.PI,kam:{D:2.95,bh:.62,ty:.10},tg:()=>({R:BT.g.visible?alat(BT.L):null}),bd:{cd:BT.st==='baling'?.16:BT.st==='cas'?-.10:.30*BT.dip,pt:BT.st==='cas'?-.50:BT.st==='baling'?.34:0,rd:.42*BT.dip,sg:BT.st==='cas'||BT.st==='baling'?.17:.02+.12*BT.dip,lb:.02,kc:BT.st==='baling'?20:0},pol:BT.st==='cas'||BT.st==='baling'?{R:[-1,-.25,-.35]}:null,lihat:BT.dip>.2?BT.bola?.p:null};
    if(KT.st&&KT.g.visible)return{j:'kamera',h:pl.yaw+Math.PI,tg:()=>({L:alat(KT.L),R:alat(KT.R)}),bd:{cd:.03,sg:.05,lb:.02},pol:{L:[.45,-1,-.1],R:[-.6,-1,-.1]}};
    const k=CU.k;if(k&&O3.u>.02&&k.tp){const c=k.c,F=k.F,R=k.Rt,h=Math.atan2(F.x,F.z);
      if(k.f==='gali'||k.f==='nampak'){const s=k.sg||0,naik=sm(0,.30,s)*(1-sm(.36,.47,s));return{j:'gali',h,ku:1,lihat:c,bd:{cd:lerp(.50,.04,naik),pt:.10-.16*naik,rd:lerp(.13,.02,naik),sg:.17,lb:.075,kc:s>.34&&s<.55?18:9},pol:{L:[.75,-.6,-.45],R:[-.75,-.6,-.45]},tg:e=>{const W=CU.ck.matrix,g=lerp(.94,.74,naik);return CU.ck.visible?{R:batang(W,1.21,.0175,0,e.R),L:batang(W,g,.0175,1,e.L)}:{}},kam:this.sudut(k)}}
      if(k.f==='sampah'){const a=k.a;return{j:'sampah',h,ku:1,lihat:a<1.05?k.b.p:k.S,bd:{cd:.22,pt:0,rd:.09,sg:.12,lb:.05},pol:{L:[.8,-.5,-.4],R:[-.8,-.45,-.5]},tg:e=>{const o={};if(CU.py.visible)o.R=batang(CU.py.matrix,k.hd??PL-.10,.016,0,e.R);if(CU.gn.visible&&k.S){const H=CU.gn.userData.H*CU.gn.scale.y,p=CU.gn.position,q=V(p.x,p.y+H*.93,p.z).addScaledVector(F,-.105).addScaledVector(R,-.05);const f=V(0,-1,.25).applyAxisAngle(UP,h).normalize(),x=V().crossVectors(UP,F);o.L={w:q.clone().add(V(0,.115,0)).addScaledVector(F,-.03),turun:1}}return o},kam:this.sudut(k)}}
      if(k.f==='jaring'){const a=k.a,ay=sm(.20,.84,a),W=CU.jg[CU.jr?1:0];return{j:'jaring',h,ku:1,lihat:k.Wc||c,bd:{cd:.30+.12*ay*(1-sm(1.5,2.1,a)),pt:lerp(-.62,.42,ay)*(1-sm(1.0,1.6,a))+.05,rd:.20*(1-sm(1.6,2.2,a)),sg:.24,lb:.06,kc:14},pol:{L:[.8,-.5,-.3],R:[-.85,-.55,-.4]},tg:e=>{if(!W.g.visible||!W.Wk)return{};const r=CU.jr?.0095:.0135,z=W.r+1.35;return{R:batang(W.Wk,1.44,r,0,e.R),L:batang(W.Wk,1.15,r,1,e.L)}},kam:this.sudut(k)}}}
    return null}
  // sudut kamera kerja: serong dari belakang, cuba kanan dan kiri, pilih yang tak terhalang
  sudut(k){if(k.sd!==undefined)return k.sd;const S=this.tempat(k)||k.pg,c=k.c,O=V(lerp(S.x,c.x,.45),0,lerp(S.z,c.z,.45)),D=k.f==='jaring'?3.1:3.0;O.y=tanahY(O.x,O.z)+.88;const y0=Math.atan2(-k.F.x,-k.F.z);let B=null;for(const a of[.95,-.95,.60,-.60,1.35,-1.35,.25]){const y=y0+a,el=.30,P=V(O.x+Math.sin(y)*Math.cos(el)*D,O.y+Math.sin(el)*D,O.z+Math.cos(y)*Math.cos(el)*D);let d=0;for(let i=1;i<=12;i++){const u=i/12;if(this.O3.halang(lerp(O.x,P.x,u),lerp(O.y,P.y,u),lerp(O.z,P.z,u)))break;d=u}if(!B||d>B.d+.12)B={d,O,P,y};if(d>=1)break}if(B.d<.62)return k.sd=null;B.P=B.O.clone().lerp(B.P,B.d*.97);return k.sd={O:B.O,P:B.P}}
}
