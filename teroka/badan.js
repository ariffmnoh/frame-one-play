// Badan pemain bila dia tunduk memandang diri sendiri: baju, seluar, kasut, dan tangan yang berayun. Jejaring daripada MakeHuman (CC0).
// Kaki dikira dengan IK dua tulang: tapak yang berpijak bergerak ke belakang tepat ikut laju badan, jadi kasut tak meluncur atas tanah.
import * as T from 'three';
import D from './badan_data.js';
import {langkahP} from './langkah.js';
import {Lengan,bahanKain,WARNA_BAJU,sikuDari,genggam} from './tangan.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t)};
const buka=(s,A)=>new A(Uint8Array.from(atob(s),x=>x.charCodeAt(0)).buffer),J=D.J,MATA=1.6249;
export const BAHU=V(J.b[0],J.b[1]-MATA,-J.m[2]+J.b[2]); // bahu kanan dari mata, dalam rangka yaw
const rk=(o,d,f)=>{const y=d.clone().normalize().negate(),z=f.clone().addScaledVector(y,-f.dot(y)).normalize().negate(),x=V().crossVectors(y,z);return new T.Matrix4().makeBasis(x,y,z).setPosition(o)};
const M4=()=>new T.Matrix4();
export class Badan{
  constructor(dunia,mat,tanah){this.tanah=tanah;const G=this.G=new T.Group();G.userData.noMask=1;G.visible=false;dunia.add(G);this.mat=mat;this.ph=0;this.v=V();this.am=0;this.lr=0}
  bina(){const P=[],N=[],U=[],C=[],SI=[],SW=[],I=[],g=new T.BufferGeometry();let a=0,k=0;['baju','seluar','kasut'].forEach((n,q)=>{const d=D[n],p=buka(d.p,Int16Array),m=buka(d.n,Int8Array),u=buka(d.u,Uint16Array),j=buka(d.j,Uint8Array),w=buka(d.w,Uint8Array),i=buka(d.i,Uint16Array),c=p.length/3;for(let e=0;e<c;e++){const y=p[e*3+1]/1.6e4;P.push(p[e*3]/1.6e4,y,p[e*3+2]/1.6e4);N.push(m[e*3]/127,m[e*3+1]/127,m[e*3+2]/127);const ku=q?30:34;U.push(u[e*2]/65535*ku,u[e*2+1]/65535*ku);const o=q===1?.35+.65*sm(.93,.82,y):q===2?.5+.5*sm(0,.05,y):1;C.push(o,o,o);for(let z=0;z<4;z++){SI.push(j[e*4+z]);SW.push(w[e*4+z]/255)}}for(const e of i)I.push(e+a);g.addGroup(k,i.length,q);a+=c;k+=i.length});
    for(const[n,A,s]of[['position',P,3],['normal',N,3],['uv',U,2],['color',C,3]])g.setAttribute(n,new T.Float32BufferAttribute(A,s));g.setAttribute('skinIndex',new T.Uint8BufferAttribute(SI,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(SW,4));g.setIndex(I);
    const bj=bahanKain(this.mat,WARNA_BAJU,'baju',1),sl=bahanKain(this.mat,0x5b523f,'baju'),ks=this.mat({color:0x17181a,roughness:.42,vertexColors:true},'kasut');bj.side=sl.side=T.DoubleSide;this.B=Array.from({length:7},()=>{const b=new T.Bone();b.matrixAutoUpdate=false;return b});const h=this.h=new T.SkinnedMesh(g,[bj,sl,ks]);h.frustumCulled=false;this.r=new T.Group();this.r.matrixAutoUpdate=false;this.G.add(this.r);this.r.add(h);this.B.forEach(b=>h.add(b));h.bind(new T.Skeleton(this.B,this.B.map(()=>M4())),M4());
    this.al=new Lengan(this.G,1,this.mat);this.ar=new Lengan(this.G,0,this.mat,{gelang:1});this.gl=genggam(()=>1,{had:[.42,.62,.34],ibuTetap:1});for(const l of[this.al,this.ar])l.pose(this.gl);
    const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),q=x.createRadialGradient(32,32,4,32,32,32);q.addColorStop(0,'rgba(0,0,0,.75)');q.addColorStop(.45,'rgba(0,0,0,.42)');q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(0,0,64,64);const t=new T.CanvasTexture(c);this.by=[0,1].map(()=>{const m=new T.Mesh(new T.PlaneGeometry(.30,.46).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));m.renderOrder=1;this.G.add(m);return m});
    // tulang asal
    this.R={};for(const s of[1,-1]){const f=q=>V(q[0]*s,q[1],q[2]),p=f(J.p),l=f(J.l),k=f(J.k),F=V(0,0,-1);this.R[s]={p,l,k,L1:p.distanceTo(l),L2:l.distanceTo(k),a:rk(p,l.clone().sub(p),F).invert(),b:rk(l,k.clone().sub(l),F).invert(),c:M4().makeTranslation(-k.x,-k.y,-k.z)}}
    this.G.traverse(o=>o.layers.set(1));this.siap=1}
  // on: boleh dilukis; tangan: lengan sendiri yang ditunjuk, 1 kiri + 2 kanan (tangan yang memegang alat dilukis oleh alat itu)
  tik(dt,pl,cam,on,tangan){const u=-pl.pitch;if(dt>0){const k=1-Math.exp(-10*dt);if(this.lp){const x=(pl.pos.x-this.lp.x)/dt,z=(pl.pos.z-this.lp.z)/dt;if(Math.hypot(x,z)<9)this.v.lerp(V(x,0,z),k)}this.lp=pl.pos.clone();const s=this.v.length();this.lj=s;this.lr+=(sm(2.6,4.2,s)-this.lr)*k;this.am+=(sm(.05,.7,s)-this.am)*(1-Math.exp(-(s>.2?9:6)*dt));this.st=langkahP(s);this.ph=(pl.bob/(Math.PI*2))%1}
    this.G.visible=on&&u>.46;if(!this.G.visible)return;if(!this.siap)this.bina();
    const yw=pl.yaw,c=Math.cos(yw),s=Math.sin(yw),ln=.05+.07*sm(.5,1.25,u),dh=1.62-pl.h,dp=Math.min(dh,.70),W=this.r.matrix.makeRotationY(yw).setPosition(pl.pos.x+s*(ln-J.m[2]),pl.gy-(1.62-MATA)*0,pl.pos.z+c*(ln-J.m[2]));this.r.matrixWorldNeedsUpdate=true;
    const vx=this.v.x*c-this.v.z*s,vz=this.v.x*s+this.v.z*c,l=Math.hypot(vx,vz)||1,dx=vx/l,dz=vz/l,B=this.B,dy=MATA-1.62;
    // badan condong sikit ke depan bila mencangkung
    const bk=.55*sm(0,.6,dp);B[0].matrix.makeRotationX(-bk*.6).setPosition(0,0,0);{const H=V(0,J.p[1],0),q=H.clone().applyMatrix4(B[0].matrix);B[0].matrix.setPosition(0,H.y-q.y-dp-dy,H.z-q.z+.10*sm(0,.6,dp))}
    const df=lerp(.60,.36,this.lr),X0=this.st*df/2;let i=0;for(const sd of[1,-1]){const R=this.R[sd],H=R.p.clone().applyMatrix4(B[0].matrix),f=(this.ph+(sd>0?0:.5))%1;let o,lf=0,pt=0;if(f<df)o=lerp(1,-1,f/df);else{const q=(f-df)/(1-df),e=q*q*(3-2*q);o=lerp(-1,1,e);lf=Math.sin(q*Math.PI)*lerp(.10,.22,this.lr);pt=-.65*Math.sin(q*Math.PI)*(1-q)+.28*Math.sin(q*Math.PI)*q}o*=X0*this.am;lf*=this.am;pt*=this.am;
      const A=V(sd*lerp(.125,.105,this.am)+dx*o,R.k.y+lf,.015+(sd>0?-.03:.03)*(1-this.am)+dz*o-.06*sm(0,.6,dp)),w=A.clone().applyMatrix4(W),g=cl(this.tanah(w.x,w.z)-pl.gy,-.30,.32);A.y+=g;
      // lutut
      const d=A.clone().sub(H);let q=d.length();const mx=R.L1+R.L2-.004;if(q>mx){A.copy(H).addScaledVector(d,mx/q);q=mx}d.normalize();const k=(R.L1*R.L1+q*q-R.L2*R.L2)/(2*R.L1*q),n=V(sd*(.10+.35*sm(0,.6,dp)),0,-1);n.addScaledVector(d,-n.dot(d)).normalize();const K=H.clone().addScaledVector(d,R.L1*k).addScaledVector(n,R.L1*Math.sqrt(Math.max(0,1-k*k)));
      B[1+i*3].matrix.multiplyMatrices(rk(H,K.clone().sub(H),n),R.a);B[2+i*3].matrix.multiplyMatrices(rk(K,A.clone().sub(K),n),R.b);B[3+i*3].matrix.makeRotationFromEuler(new T.Euler(pt,sd*-.04,0,'YXZ')).setPosition(A).multiply(R.c);
      const by=this.by[i],bw=V(A.x,0,A.z-.055).applyMatrix4(W);by.position.set(bw.x,this.tanah(bw.x,bw.z)+.012,bw.z);by.rotation.y=yw;by.material.opacity=cl(1-lf*5,.15);i++}
    // tangan di sisi badan, berayun berlawanan dengan kaki
    const L=[this.al,this.ar];L.forEach((o,q)=>o.visible=!!(tangan&1<<q));for(const o of L){if(!o.visible)continue;const sd=o.kiri?-1:1,S=V(BAHU.x*sd,MATA+BAHU.y-dp*1.0-dy,J.b[2]-.20*sm(0,.6,dp)),a=(Math.sin((this.ph+(sd>0?.5:0)+.12)*Math.PI*2)*lerp(.34,.62,this.lr))*this.am+.10,rl=lerp(.12,1.35,this.lr*this.am),up=V(0,-Math.cos(a),-Math.sin(a)),E=S.clone().addScaledVector(up,.27).add(V(sd*.035,0,0)),b=a+rl,fw=V(-sd*.10*this.lr,-Math.cos(b),-Math.sin(b)).normalize(),P=E.clone().addScaledVector(fw,.249),y=fw.clone().negate(),x=V(sd,0,-.25*sd*0-.18).addScaledVector(y,0);x.addScaledVector(y,-x.dot(y)).normalize();const M=M4().makeBasis(x,y,V().crossVectors(x,y)).setPosition(P).premultiply(W);o.letak(M,E.applyMatrix4(W),S.applyMatrix4(W))}}
}
