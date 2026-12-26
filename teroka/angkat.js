// Kamera dari paras dada naik ke mata: tangan kanan di grip (telunjuk atas shutter), tangan kiri menampung lens dari bawah.
// Rangka pemegang: x kanan, y atas, -z ke depan. Kamera model menghadap +z, jadi ia diputar 180 darjah.
import * as T from 'three';
import {Lengan,pegang,dudukkan,pusingSelesa,sikuDari,pergelangan,silinder,kotakS} from './tangan.js';
import {kameraMesh} from './rumah.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
// badan [lebar,tinggi,dalam], grip [x tengah,y,ke depan,lebar,tinggi,dalam], lens [jejari,jarak pegangan], kotak mata y, ibu jari
const SZ=[{b:[.118,.068,.034],g:[.042,0,0,.034,.068,.034],l:null,m:.024},{b:[.112,.070,.036],g:[.046,-.001,.004,.026,.066,.052],l:[.0262,.050],m:.024},{b:[.134,.086,.050],g:[.054,-.002,.010,.034,.088,.072],l:[.0375,.078],m:.052},{b:[.134,.086,.050],g:[.054,-.002,.010,.034,.088,.072],l:[.0462,.122],m:.052}];
const PUTAR=new T.Matrix4().makeRotationY(Math.PI);
// kedudukan sepanjang laluan: bawah pandangan, depan dada, depan mata. [x,y,z, dongak, senget]
const LL=[[.060,-.50,-.20,-1.00,.10],[.022,-.150,-.365,-.36,.05],[.004,-.045,-.290,-.08,.012],[0,0,-.150,0,0]],TT=[0,.42,.74,1];
const laluan=u=>{let i=0;while(i<2&&u>TT[i+1])i++;const h=TT[i+1]-TT[i],s=(u-TT[i])/h,P=k=>LL[cl(k,0,3)],Q=k=>TT[cl(k,0,3)],o=[];for(let j=0;j<5;j++){const m0=i?(P(i+1)[j]-P(i-1)[j])/(Q(i+1)-Q(i-1)):(P(1)[j]-P(0)[j])/(Q(1)-Q(0)),m1=i<2?(P(i+2)[j]-P(i)[j])/(Q(i+2)-Q(i)):(P(3)[j]-P(2)[j])/(Q(3)-Q(2)),a=s*s*s,b=s*s;o.push((2*a-3*b+1)*P(i)[j]+(a-2*b+s)*h*m0+(-2*a+3*b)*P(i+1)[j]+(a-b)*h*m1)}return o};
export class KameraNaik{
  // scene, mat, jenis() -> model kamera, snd, cb('mata'|'simpan'), gelap(k) penutup skrin 0..1
  constructor(o){Object.assign(this,o);this.st='';this.u=0;this.g=new T.Group();this.g.userData.noMask=1;this.g.visible=false;this.scene.add(this.g)}
  get mau(){return this.st==='naik'||this.st==='mata'}
  get sibuk(){return this.st==='naik'||this.st==='turun'}
  siap(){const t=this.jenis();if(this.t===t)return;this.t=t;const s=SZ[t];if(!this.R){this.R=new Lengan(this.g,0,this.mat,{gelang:1});this.L=new Lengan(this.g,1,this.mat)}this.k?.removeFromParent();const K=this.k=new T.Group();K.matrixAutoUpdate=false;const m=kameraMesh(t);m.rotation.y=Math.PI;K.add(m);this.g.add(K);
    // belakang kamera: skrin, getah mata, dail dan butang
    const M=(o)=>new T.MeshStandardMaterial(o),kt=(w,h,d,x,y,z,o)=>{const q=new T.Mesh(new T.BoxGeometry(w,h,d),M(o));q.position.set(x,y,z);K.add(q);return q},bt=(r,d,x,y,z,o,ry=0)=>{const q=new T.Mesh(new T.CylinderGeometry(r,r,d,22).rotateX(Math.PI/2),M(o));q.position.set(x,y,z);K.add(q);return q},zb=s.b[2]/2,hi={color:0x0b0c0e,roughness:.8},ab={color:0x2b2d31,roughness:.5};
    const lw=t<2?.060:.070,lh=t<2?.042:.048,lx=-s.b[0]*.5+lw*.5+.010,ly=-s.b[1]*.5+lh*.5+.008;kt(lw+.006,lh+.006,.003,lx,ly,zb+.0012,{color:0x101113,roughness:.55});const ck=document.createElement('canvas');ck.width=240;ck.height=160;const x=ck.getContext('2d');x.fillStyle='#0a0d0c';x.fillRect(0,0,240,160);x.strokeStyle='#8fa09a';x.lineWidth=2;for(const[a,b,c,d]of[[24,20,1,1],[216,20,-1,1],[24,140,1,-1],[216,140,-1,-1]]){x.beginPath();x.moveTo(a+c*22,b);x.lineTo(a,b);x.lineTo(a,b+d*16);x.stroke()}x.strokeRect(104,68,32,24);x.fillStyle='#c9d3cc';x.fillRect(30,120,44,6);x.fillRect(84,120,26,6);x.fillRect(120,120,34,6);const tx=new T.CanvasTexture(ck);tx.colorSpace=T.SRGBColorSpace;const sk=new T.Mesh(new T.PlaneGeometry(lw,lh),M({map:tx,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.35,roughness:.12,metalness:.1,envMapIntensity:.8}));sk.position.set(lx,ly,zb+.0029);K.add(sk);
    if(t>=1){const y=t>=2?.052:.026,z=t>=2?.024:zb,w=t>=2?.031:.020,h=t>=2?.026:.013;kt(w,h,.010,t>=2?-.006:-.030,y,z+.005,hi);kt(w*.62,h*.52,.002,t>=2?-.006:-.030,y,z+.0102,{color:0x04060a,roughness:.06,metalness:.4,envMapIntensity:1.4})}
    const bx=s.g[0]-.012;bt(.0085,.003,bx,-.014,zb+.0014,ab);bt(.0036,.0042,bx,-.014,zb+.0018,{color:0x15161a,roughness:.4});bt(.0030,.003,bx-.008,.006,zb+.0012,ab);if(t>=2){bt(.0032,.003,-.050,.036,zb+.0012,ab);bt(.0032,.003,-.040,.036,zb+.0012,ab)}
    // genggaman kanan: grip menegak, telunjuk di atas menghala butang shutter
    const[gx,gy,gz,gw,gh,gd]=s.g,hb=kotakS(gd/2,gw/2,gh/2,t?.012:.008),bd=kotakS(s.b[2]/2,s.b[0]/2,s.b[1]/2,.010),q=V(),fR=p=>Math.min(hb(p),bd(q.set(p.x+gz,p.y-gx,p.z+gy)));this.gR=pegang(fR,{r:gw/2,b:gw/2,serong:.30,naik:t>=2?.006:.002,geser:V(0,0,0),jari:[[.10,.35,.20,.03],[0,.10,.05,0],[0,.10,.05,-.03],[0,.10,.05,-.07]],mcp:[.95,1.25,1.3,1.35],had:[1.3,1.35,.9],rap:.0016});this.WR=new T.Matrix4().makeBasis(V(0,0,-1),V(-1,0,0),V(0,1,0)).setPosition(gx,gy,-gz);
    // genggaman kiri: di bawah lens (kamera kecil: tepi kiri badan)
    if(s.l){this.gL=pegang(silinder(s.l[0]),{r:s.l[0],serong:.55,tapak:.45,had:[1.0,1.1,.8]});this.WL=new T.Matrix4().makeBasis(V(-1,0,0),V(0,1,0),V(0,0,-1)).setPosition(0,0,-s.l[1])}
    else{this.gL=pegang(fR,{r:gw/2,b:gw/2,serong:.30,naik:.002,had:[1.3,1.35,.9],rap:.0016});this.WL=new T.Matrix4().makeBasis(V(0,0,-1),V(-1,0,0),V(0,1,0)).setPosition(gx,gy,-gz)}
    this.R.pose(this.gR.h);this.L.pose(this.gL.h);this.my=s.m}
  naik(){this.siap();if(this.mau)return;this.l3=0;this.st='naik';this.lapik=0}
  turun(){if(!this.st||this.st==='turun')return;this.st='turun'}
  kosong(){this.st='';this.u=0;this.g.visible=false;this.gelap(0)}
  // tunggu: pandangan orang ketiga belum balik ke mata sendiri
  tik(dt,cam,tunggu){if(!this.st||this.st==='mata')return;if(this.st==='naik'){this.u=cl(this.u+dt/(this.l3?.78:.50));if(tunggu){this.l3=1;this.u=Math.min(this.u,.92)}if(this.u>=1){this.st='mata';this.g.visible=false;this.gelap(1);this.cb('mata');return}}else{this.u=cl(this.u-dt/.40);if(this.u<=0){this.kosong();this.cb('simpan');return}}
    const u=this.st==='naik'?this.u*(1.55-.55*this.u)*1:this.u,[x,y,z,a,b]=laluan(cl(u)),e=this.my*sm(.5,1,u);this.gelap(sm(.90,1,u));this.g.visible=u>.02;cam.near=.03;cam.updateProjectionMatrix();
    const C=cam.matrixWorld,B=new T.Matrix4().compose(V(x,y-e,z),new T.Quaternion().setFromEuler(new T.Euler(a,0,b,'YXZ')),V(1,1,1)).premultiply(C);this.k.matrix.copy(B);this.k.matrixWorldNeedsUpdate=true;
    // lengan: siku rapat ke badan, turun ke bawah
    const S=V(.185,-.26,.06),Sl=V(-.185,-.26,.06),go=(L,g,W0,kr,s,pole)=>{const W=B.clone().multiply(W0),bh=s.clone().applyMatrix4(C),pl=pole.clone().transformDirection(C),s1=M=>sikuDari(bh,pergelangan(M),pl);let M;if(kr&&SZ[this.t].l){let p=0;for(let i=0;i<2;i++)p=cl(pusingSelesa(g,W,1,i?s1(M):bh.clone().addScaledVector(pl,.27)),-.55,.55),M=dudukkan(g,W,1,0,p)}else if(kr){W.multiply(new T.Matrix4());M=dudukkan(g,B.clone().multiply(new T.Matrix4().makeScale(-1,1,1)).multiply(W0).multiply(new T.Matrix4().makeScale(-1,1,1)),1)}else M=dudukkan(g,W,0);L.bahu=bh;L.letak(M,s1(M),bh)};
    go(this.R,this.gR,this.WR,0,S,V(.42,-.88,.15));go(this.L,this.gL,this.WL,1,Sl,V(-.30,-.94,.10))}
}
