// Tangan berangka tulang. Jaringan asal: WebXR Input Profiles "generic-hand" (MIT, (c) 2019 Amazon), dilicinkan, ditebalkan dan disambung lengan bawah.
// Rangka tangan (kanan): jari ke -Y, belakang tangan +X, ibu jari -Z. Kiri = cermin pada Z.
import * as T from 'three';
import DATA from './tangan_data.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const buka=(s,A)=>new A(Uint8Array.from(atob(s),x=>x.charCodeAt(0)).buffer);
const NJ=26,LB=25,J0=DATA.J.map(a=>{const p=V(a[0],a[1],a[2]),x=V(a[3],a[4],a[5]).normalize(),y=V(a[6],a[7],a[8]);y.addScaledVector(x,-x.dot(y)).normalize();return new T.Matrix4().makeBasis(x,y,V().crossVectors(x,y)).setPosition(p)});
J0[LB]=J0[0].clone();const INV=J0.map(m=>m.clone().invert());
// jari: [tapak, pangkal, tengah, hujung, titik hujung, jejari kapsul]
const FG=[[1,2,3,3,4,[.0122,.0106,.0092]],[5,6,7,8,9,[.0092,.0084,.0076]],[10,11,12,13,14,[.0094,.0086,.0078]],[15,16,17,18,19,[.0090,.0082,.0074]],[20,21,22,23,24,[.0080,.0072,.0066]]];
const GEO={};
function geo(kiri){const k=kiri?1:0;if(GEO[k])return GEO[k];const g=new T.BufferGeometry(),p=buka(DATA.p,Int16Array),q=new Float32Array(p.length),n=Int8Array.from(buka(DATA.n,Int8Array)),ix=Uint16Array.from(buka(DATA.i,Uint16Array));for(let i=0;i<q.length;i++)q[i]=p[i]/9e4;g.setAttribute('position',new T.BufferAttribute(q,3));g.setAttribute('normal',new T.BufferAttribute(n,3,true));g.setAttribute('uv',new T.BufferAttribute(buka(DATA.u,Uint16Array),2,true));g.setIndex(new T.BufferAttribute(ix,1));
  g.setAttribute('skinIndex',new T.BufferAttribute(buka(DATA.j,Uint8Array),4));g.setAttribute('skinWeight',new T.BufferAttribute(buka(DATA.w,Uint8Array),4,true));return GEO[k]=g}
// ---- pose: sudut (rad) -> matriks setiap sendi dalam rangka tangan kanan. h: {ibu:[cmc, silang, mcp, ip], jari:[[mcp,pip,dip,renggang]x4], tapak: cawan}
const CERMIN=new T.Matrix4().makeScale(1,1,-1),Y=V(0,1,0),A=new T.Matrix4(),R1=new T.Matrix4(),R2=new T.Matrix4();
const putar=(M,j,ind,rx,ry=0,rz=0)=>{A.multiplyMatrices(INV[ind],J0[j]);R1.makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ'));return M[j].multiplyMatrices(M[ind],A).multiply(R1)};
export function rangka(h,M=Array.from({length:NJ},()=>new T.Matrix4())){M[0].copy(J0[0]);const c=h.tapak||0,[a,b,m,i]=h.ibu;
  // ibu jari: rx = lentur, ry = silang ke tapak, rz = pusing (oposisi)
  putar(M,1,0,-a,-b,h.pusing??b*.9);putar(M,2,1,-m);putar(M,3,2,-i);putar(M,4,3,0);
  h.jari.forEach(([f,p,d,s=0],k)=>{const[t,j1,j2,,]=FG[k+1],j3=FG[k+1][3],j4=FG[k+1][4];putar(M,t,0,-c*[0,.05,.35,.7][k]);putar(M,j1,t,-f,s);putar(M,j2,j1,-p);putar(M,j3,j2,-d);putar(M,j4,j3,0)});M[LB].copy(M[0]);return M}
const E3=(M,o=V())=>o.setFromMatrixPosition(M);
// kapsul jari dalam rangka tangan (untuk sentuhan dan bayang celah)
const ruas=(M,k)=>{const[t,a,b,c,e,r]=FG[k];if(k===0){const p=E3(M[1]),q=E3(M[2]),s=E3(M[3]),u=E3(M[4]);return[[p,q,r[0]],[q,s,r[1]],[s,u,r[2]]]}return[[E3(M[a]),E3(M[b]),r[0]],[E3(M[b]),E3(M[c]),r[1]],[E3(M[c]),E3(M[e]),r[2]]]};
const jarak=(f,[a,b,r])=>{let m=9;for(let i=0;i<=4;i++)m=Math.min(m,f(V().lerpVectors(a,b,i/4))-r);return m};
const tapakJ=p=>{let m=9;for(const[a,b,r]of TAPAK){const d=V().subVectors(b,a),t=cl(V().subVectors(p,a).dot(d)/d.lengthSq());m=Math.min(m,p.distanceTo(d.multiplyScalar(t).add(a))-r+.0035)}return m};
// ---- menggenggam: setiap sendi ditutup sampai ruasnya menyentuh objek, kemudian ruas seterusnya terus menutup. f(p) = jarak ke objek dalam rangka tangan
export function genggam(f,o={}){const h={ibu:[...(o.ibu||[.05,-.25,.05,.05])],pusing:o.pusing,jari:(o.jari||[[0,.12,.08,.03],[0,.12,.08,0],[0,.12,.08,-.02],[0,.12,.08,-.05]]).map(a=>[...a]),tapak:o.tapak??.25},M=rangka(h),mx=o.had||[1.45,1.75,1.15],rap=o.rap??.0004,D=.035;
  for(let k=1;k<5;k++){const q=h.jari[k-1],cuba=(i,mx)=>{for(let n=0;n<60&&q[i]<mx;n++){const s=q[i];q[i]+=D;if(i===1)q[2]+=D*.35;rangka(h,M);const R=ruas(M,k);let bad=false;for(let r=i;r<3;r++)if(jarak(f,R[r])<-rap||r>0&&jarak(tapakJ,R[r])<-.0015){bad=true;break}if(bad){q[i]=s;if(i===1)q[2]-=D*.35;break}}};if(o.kunci?.[k-1])continue;cuba(0,(o.mcp?.[k-1])??mx[0]);cuba(1,mx[1]);cuba(2,mx[2])}
  if(!o.ibuTetap){const t=h.ibu,cuba=(i,mx,d=D)=>{for(let n=0;n<90&&t[i]<mx;n++){const s=t[i];t[i]+=d;rangka(h,M);const R=ruas(M,0);let bad=false;for(let r=i===0?0:i-1;r<3;r++)if(jarak(f,R[r])<-rap){bad=true;break}if(bad){t[i]=s;break}}};const JR=[];if(!o.tembus){rangka(h,M);for(let k=1;k<5;k++)JR.push(...ruas(M,k))}const f0=f;f=p=>{let m=f0(p);for(const[a,b,r]of JR){const d=V().subVectors(b,a),t=cl(V().subVectors(p,a).dot(d)/d.lengthSq());m=Math.min(m,p.distanceTo(d.multiplyScalar(t).add(a))-r)}return m};const I=o.ibuHad||[1.1,.9,1.1];cuba(0,I[0]);cuba(2,I[1]);cuba(3,I[2])}
  rangka(h,M);h.M=M;h.sentuh=[0,1,2,3,4].map(k=>+Math.min(...ruas(M,k).map(r=>jarak(f,r))).toFixed(4));return h}
// paksi objek dalam genggaman: menyerong dari pangkal telunjuk ke tumit tapak tangan, supaya buku lima boleh lentur 50-75 darjah. serong 0 = melintang tepat
const paksi=(r,b,sr)=>{const y1=(r+.0092-.50*(.0156+r))/.866-.0328,y2=(.741*r+.0044)/.966-.0181,p=V(.0210-b,y1,-.014),q=V(.0114-b,y2,.044),C=p.clone().lerp(q,.42);p.y=C.y+(p.y-C.y)*sr;q.y=C.y+(q.y-C.y)*sr;return{C,d:q.sub(p).normalize()}};
const TAPAK=(()=>{const r=[],m=rangka({ibu:[0,0,0,0],jari:[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],tapak:.25});for(let k=1;k<5;k++)r.push([E3(m[FG[k][0]]).add(V(-.006,0,0)),E3(m[FG[k][1]]).add(V(-.0035,.004,0)),.0128]);return r})();
const RUASJARI=(()=>{const m=rangka({ibu:[0,0,0,0],jari:[[.12,0,0],[.12,0,0],[.12,0,0],[.12,0,0]],tapak:.25}),r=[];for(let k=1;k<5;k++)r.push(ruas(m,k)[0]);return r})();
// objek: fo(p) = jarak dalam rangka objek; z = paksi (telunjuk di sebelah +z), y = menjauhi tapak tangan. Pulang {H: objek->tangan, h: bentuk jari, f}
export function pegang(fo,o={}){const r=o.r??.0135,b=o.b??r,{C,d}=paksi(r,b,o.serong??1),z=d.clone().negate(),y=V(-1,0,0).addScaledVector(d,d.x).normalize();if(o.phi)y.applyAxisAngle(z,o.phi);if(o.geser)C.add(o.geser);const x=V().crossVectors(y,z),H=new T.Matrix4().makeBasis(x,y,z).setPosition(C),I=H.clone().invert(),f=p=>fo(V().copy(p).applyMatrix4(I));
  if(!o.tetap)for(let n=0;n<40;n++){let m=9;for(const t of o.atasJari?[...TAPAK,...RUASJARI]:TAPAK)m=Math.min(m,jarak(f,t));if(Math.abs(m)<.0002)break;C.x+=cl(m,-.02,.02)*.8;H.setPosition(C);I.copy(H).invert()}
  if(o.tapakSaja)return{H,HI:I,f};  const h=genggam(f,o);h.f=f;return{H,HI:I,h,f}}
// matriks tangan supaya objek (dunia W) duduk dalam genggaman. balik: 1 = tangan sebelah lain (telunjuk ke -z)
export const dudukkan=(g,W,kiri,balik=0,putar=0)=>{const M=W.clone();if(putar)M.multiply(new T.Matrix4().makeRotationZ(putar));if(balik)M.multiply(new T.Matrix4().makeScale(-1,1,-1));if(kiri)M.multiply(new T.Matrix4().makeScale(-1,1,1));M.multiply(g.HI);return kiri?M.multiply(CERMIN):M};
// pusingan mengelilingi batang yang paling selesa untuk siku
export const pusingSelesa=(g,W,kiri,siku)=>{const v=V(0,1,0).transformDirection(g.HI),e=siku.clone().applyMatrix4(new T.Matrix4().copy(W).invert());if(kiri)v.x*=-1;return Math.atan2(e.y,e.x)-Math.atan2(v.y,v.x)};
export const silinder=r=>p=>Math.hypot(p.x,p.y)-r;
export const keratan=(a,atas,bawah)=>p=>{const l=a(p.z),h=p.y>0?atas(p.z):bawah(p.z),x=p.x/l,y=p.y/h,u=Math.hypot(x,y);return u<1e-6?-Math.min(l,h):(u-1)*u/Math.hypot(x/l,y/h)};
// ---- bayang celah: gelap di mana jari bertemu jari atau objek. Dikira sekali bila genggaman berubah
function celah(g,M,f,kiri){const P=g.attributes.position,N=g.attributes.normal,SI=g.attributes.skinIndex,SW=g.attributes.skinWeight,n=P.count,C=new Uint8Array(n*3),B=M.map((m,i)=>new T.Matrix4().multiplyMatrices(m,INV[i]).elements),K=[];for(let k=0;k<5;k++)K.push(...ruas(M,k));
  for(let k=1;k<5;k++)K.push([E3(M[FG[k][0]]).add(V(-.004,0,0)),E3(M[FG[k][1]]).add(V(-.003,0,0)),.0125]);const L=K.map(([a,b,r])=>{const d=V().subVectors(b,a);return[a.x,a.y,a.z,d.x,d.y,d.z,1/Math.max(1e-9,d.lengthSq()),r]});
  const sd=(x,y,z)=>{let m=9;for(const c of L){const px=x-c[0],py=y-c[1],pz=z-c[2],t=cl((px*c[3]+py*c[4]+pz*c[5])*c[6]),q=Math.hypot(px-c[3]*t,py-c[4]*t,pz-c[5]*t)-c[7];if(q<m)m=q}return m},v=V();
  for(let i=0;i<n;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i);if(y>.10){C[i*3]=C[i*3+1]=C[i*3+2]=255;continue}const a=N.getX(i),b=N.getY(i),c=N.getZ(i);let X=0,Y=0,Z=0,U=0,W=0,Q=0;for(let k=0;k<4;k++){const w=SW.getComponent(i,k);if(!w)continue;const e=B[SI.getComponent(i,k)];X+=w*(e[0]*x+e[4]*y+e[8]*z+e[12]);Y+=w*(e[1]*x+e[5]*y+e[9]*z+e[13]);Z+=w*(e[2]*x+e[6]*y+e[10]*z+e[14]);U+=w*(e[0]*a+e[4]*b+e[8]*c);W+=w*(e[1]*a+e[5]*b+e[9]*c);Q+=w*(e[2]*a+e[6]*b+e[10]*c)}
    let o=0;for(const[s,w]of[[.003,.5],[.008,.32],[.018,.22]]){let q=sd(X+U*s,Y+W*s,Z+Q*s);if(f)q=Math.min(q,f(v.set(X+U*s,Y+W*s,Z+Q*s)));o+=w*cl(1-(q+.0012)/s)}const k=Math.max(.16,1-o*.92);C[i*3]=255*Math.pow(k,.78);C[i*3+1]=255*k;C[i*3+2]=255*Math.pow(k,1.08)}return new T.BufferAttribute(C,3,true)}
let TX=null;const tx=()=>{if(TX)return TX;const l=new T.TextureLoader(),q=(n,s)=>{const t=l.load('tex/'+n+'.jpg');t.flipY=false;t.anisotropy=4;if(s)t.colorSpace=T.SRGBColorSpace;return t};return TX={map:q('tangan',1),normalMap:q('tangan_n',0)}};
// ---- satu lengan: tapak tangan + lengan bawah, satu kulit
export class Lengan{
  constructor(G,kiri,mat,o={}){this.kiri=!!kiri;const m=this.m=mat({...(o.sarung?{color:o.sarung,roughness:.42}:{...tx(),roughness:.56}),vertexColors:true},o.sarung?'sarung':'kulit');if(m.normalScale&&!o.sarung)m.normalScale.set(1,1);const src=geo(0),g=this.g=new T.BufferGeometry();for(const k in src.attributes)g.setAttribute(k,src.attributes[k]);g.setIndex(src.index);if(o.sarung){const p=src.attributes.position,i=src.index.array;g.setIndex([...i].filter((_,k)=>{const t=k-k%3;return Math.max(p.getY(i[t]),p.getY(i[t+1]),p.getY(i[t+2]))<.135}))}
    this.bones=J0.map(()=>{const b=new T.Bone();b.matrixAutoUpdate=false;return b});this.h=new T.SkinnedMesh(g,m);this.h.frustumCulled=false;this.r=new T.Group();this.r.matrixAutoUpdate=false;G.add(this.r);this.r.add(this.h);this.bones.forEach(b=>this.h.add(b));this.h.bind(new T.Skeleton(this.bones,INV),new T.Matrix4());this.h.castShadow=false;
    if(o.gelang){this.b=new T.Group();for(const[u,c]of[[-.0036,0x9c1f14],[0,0x14110e],[.0036,0x9c1f14]]){const t=new T.Mesh(new T.TorusGeometry(1,.075,7,40).rotateX(Math.PI/2).scale(.0268,.0268,.0328),mat({color:c,roughness:.9},'gelang'));t.position.y=u;this.b.add(t)}this.b.matrixAutoUpdate=false;this.r.add(this.b)}
    this.pose(genggam(()=>1,{had:[.25,.35,.2],ibuTetap:1}))}
  set visible(v){this.r.visible=v}get visible(){return this.r.visible}
  // tetapkan bentuk genggaman (h dari genggam) dan bayang celah terhadap objek f
  pose(h,f){if(this.p===h)return;this.p=h;h.ao=h.ao||celah(geo(0),h.M,f||h.f);this.g.setAttribute('color',h.ao);for(let i=0;i<LB;i++)this.bones[i].matrix.copy(h.M[i])}
  // letak: matriks rangka tangan -> dunia, dan kedudukan siku. Lengan bawah berpusing di pergelangan
  letak(M,siku){const r=this.r;r.matrix.copy(M);if(this.kiri)r.matrix.multiply(CERMIN);r.matrixWorldNeedsUpdate=true;const e=siku.clone().applyMatrix4(A.copy(r.matrix).invert()),w=E3(J0[0]);e.sub(w);const L=e.length();e.divideScalar(L);const q=new T.Quaternion().setFromUnitVectors(Y,e);R2.makeRotationFromQuaternion(q);R1.makeScale(1,Math.max(.7,L/.26),1);const B=this.bones[LB].matrix;B.makeTranslation(w.x,w.y,w.z).multiply(R2).multiply(R1).multiply(A.makeTranslation(-w.x,-w.y,-w.z)).multiply(J0[LB]);this.bengkok=Math.acos(cl(e.y,-1,1));
    if(this.b)this.b.matrix.makeTranslation(w.x,w.y,w.z).multiply(R2).multiply(A.makeTranslation(.0004,.052,.0022))}
}
export const pergelangan=M=>E3(J0[0]).applyMatrix4(M);
export const kapsulZ=(r,l)=>p=>Math.hypot(p.x,p.y,Math.max(0,Math.abs(p.z)-l))-r;
export const kotakS=(a,b,c,r=.004)=>p=>{const x=Math.abs(p.x)-a+r,y=Math.abs(p.y)-b+r,z=Math.abs(p.z)-c+r;return Math.hypot(Math.max(x,0),Math.max(y,0),Math.max(z,0))+Math.min(0,Math.max(x,y,z))-r};
export const bujurS=(a,b,c)=>p=>{const x=p.x/a,y=p.y/b,z=p.z/c,u=Math.hypot(x,y,z);return u<1e-6?-Math.min(a,b,c):(u-1)*u/Math.hypot(x/a,y/b,z/c)};
const pA=V(),pB=V(),qA=new T.Quaternion(),qB=new T.Quaternion(),s1=V();
export const campurM=(A,B,t)=>{if(t<=0)return A;if(t>=1)return B;A.decompose(pA,qA,s1);B.decompose(pB,qB,s1);return new T.Matrix4().compose(pA.lerp(pB,t),qA.slerp(qB,t),V(1,1,1))};
// siku dari bahu: lengan atas 30 cm, lengan bawah 26 cm
export const sikuDari=(S,w,arah)=>{const v=w.clone().sub(S),l=v.length(),A=.30,B=.262,d=Math.min(l,A+B-.004);v.divideScalar(l);const k=(A*A+d*d-B*B)/(2*A*d),h=arah.clone();h.addScaledVector(v,-h.dot(v)).normalize();return S.clone().addScaledVector(v,A*k+(l-d)).addScaledVector(h,A*Math.sqrt(Math.max(0,1-k*k)))};
