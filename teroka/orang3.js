// Pandangan orang ketiga: kamera di belakang bahu kanan, tak menembusi tanah, pokok atau rumah. Bila sempit, balik ke mata sendiri.
import * as T from 'three';
import {tanahY,keL,RM} from './world.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},sud=a=>Math.atan2(Math.sin(a),Math.cos(a)),TAU=Math.PI*2;
export class Orang3{
  // scene, pl, mat, tanah(x,z), trunks, UW (uniform dunia), boleh(), beg()
  constructor(o){Object.assign(this,o);this.D=2.85;this.bh=.42;this.ty=0;this.ku=0;this.sb=[];this.on=0;this.u=0;this.d=.3;this.h=null;this.v=V();this.P=null}
  async siap(){if(this.P)return this.P;return this.jp||(this.jp=import('./pemain.js').then(M=>{const P=this.P=new M.Pemain(this.mat);P.g.visible=false;this.scene.add(P.g);this.tgG=new T.Group();this.tgG.userData.noMask=1;this.tgG.visible=false;this.scene.add(this.tgG);P.siapTangan(this.tgG);P.g.traverse(o=>{if(o.isMesh)o.castShadow=false});this.segarBeg();
    const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),q=x.createRadialGradient(32,32,2,32,32,32);q.addColorStop(0,'rgba(0,0,0,.62)');q.addColorStop(.5,'rgba(0,0,0,.30)');q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(0,0,64,64);const t=new T.CanvasTexture(c);this.by=[0,1,2].map(i=>{const m=new T.Mesh(new T.PlaneGeometry(i<2?.34:1.05,i<2?.50:1.05).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));m.renderOrder=1;m.userData.noMask=1;m.visible=false;this.scene.add(m);return m});return P}).catch(e=>{this.jp=null;throw e}))}
  segarBeg(){this.P?.pakaiBeg(this.beg())}
  // 0: pandangan mata sendiri, 1: orang ketiga sepenuhnya
  get k(){return this.u*this.u*(3-2*this.u)}
  get aktif(){return this.u>.02}
  kosong(){if(this.nm_){this.nm_=false;this.cb?.(false)}this.u=0;this.h=null;this.lp=null;this.UW.uPr.value=0;if(this.P){this.P.g.visible=false;this.tgG.visible=false}this.lengan_();this.ku=0;this.by?.forEach(m=>m.visible=false)}
  // terhalang: bawah tanah, dalam batang pokok, atau dalam rumah
  halang(x,y,z){if(y<tanahY(x,z)+.24)return true;if(this.dr){const[u,v]=keL(x,z),h=y-RM.y;if(Math.abs(u)<4.55&&v>-.16&&v<10.4)return true;if(Math.abs(u)<4.9&&v>-3.2&&v<0&&(h>2.12+(v+2.6)*.26||h<.12&&h>-.35))return true}for(const t of this.dk)if(Math.hypot(x-t.x,z-t.z)<t.r+.20&&y<(t.top??1e3)+.2&&y>(t.rm?0:-9))return true;return false}
  // lengan baju alat dikembalikan bila balik ke mata sendiri
  lengan_(){for(const L of this.sb)if(L.bj)L.bj.h.visible=L.r.visible;this.sb.length=0}
  tik(dt,cam,hidup){this.lengan_();const pl=this.pl,mau=this.on&&this.P&&hidup&&this.boleh();this.u=cl(this.u+(mau?dt/.45:-dt/.32));this.K=null;if(!this.P)return;if(this.u<=0){if(this.P.g.visible||this.UW3){this.UW3=0;this.kosong()}return}
    const K=this.K=this.kerja?.kini()||null,p=pl.pos;if(this.lp&&dt>.001){const x=(p.x-this.lp.x)/dt,z=(p.z-this.lp.z)/dt;if(Math.hypot(x,z)<9)this.v.lerp(V(x,0,z),1-Math.exp(-12*dt))}this.lp=p.clone();
    // ---- kamera
    const yv=this.yawV?.()??pl.yaw,k5=1-Math.exp(-4.5*dt),km=K?.kam;for(const[n,d]of[['D',2.85],['bh',.42],['ty',0]])this[n]+=((km?.[n]??d)-this[n])*k5;
    const cr=sm(1.5,1.0,pl.h),cs=Math.cos(pl.pitch),f=V(-Math.sin(yv)*cs,Math.sin(pl.pitch),-Math.cos(yv)*cs),r=V(Math.cos(yv),0,-Math.sin(yv)),O=V(p.x,pl.gy+lerp(1.60,1.08,cr)+this.ty,p.z);if((this.dT=(this.dT||0)-dt)<0){this.dT=.3;this.dk=this.trunks.filter(t=>Math.hypot(t.x-p.x,t.z-p.z)<5.5+t.r);this.dr=Math.hypot(p.x-RM.x,p.z-RM.z)<18}
    const D=this.D,bh=this.bh;let d=D;for(let i=1;i<=14;i++){const q=i/14*D,b=bh*sm(0,.9,q),x=O.x+r.x*b-f.x*q,y=O.y+.16*sm(0,1,q)-f.y*q,z=O.z+r.z*b-f.z*q;if(this.halang(x,y,z)){d=Math.max(.25,q-D/14);break}}
    this.d+=(d-this.d)*(1-Math.exp(-dt*(d<this.d?16:2.6)));let sp=sm(.75,1.25,this.d);const b=bh*sm(0,.9,this.d),C=O.clone().addScaledVector(r,b).addScaledVector(f,-this.d);C.y=Math.max(C.y+.16*sm(0,1,this.d),tanahY(C.x,C.z)+.22);
    // kerja di tanah: kamera beralih ke sudut serong yang nampak tangan, alat dan sasaran
    const Q=this.q0?this.q0.clone():cam.quaternion.clone(),kp=km?.P;if(kp){this.kP=km.P;this.kO=km.O}this.ku=cl(this.ku+(kp?dt/.60:-dt/.55));if(this.ku>0&&this.kP){const w=this.ku*this.ku*(3-2*this.ku);C.lerp(this.kP,w);Q.slerp(new T.Quaternion().setFromRotationMatrix(new T.Matrix4().lookAt(this.kP,this.kO,V(0,1,0))),w);sp=lerp(sp,1,w)}sp*=this.k;
    cam.position.lerp(C,sp);cam.quaternion.slerp(Q,sp);this.jauh=sp;const nm=sp>.30;if(nm!==this.nm_){this.nm_=nm;this.cb?.(nm)}this.P.g.visible=this.tgG.visible=nm;const W=this.UW;if(nm){W.uPa.value.copy(cam.position);W.uPb.value.set(p.x,pl.gy+1.0,p.z);W.uPr.value=-.62*sp;this.UW3=1}else if(this.UW3){W.uPr.value=0;this.UW3=0}}
  // badan, selepas alat diletakkan
  badan(dt){if(!this.P||this.u<=0)return;const pl=this.pl,p=pl.pos,P=this.P,K=this.K,v=this.v.length(),yw=(this.yawV?.()??pl.yaw)+Math.PI;if(this.h==null)this.h=yw;let ph=(pl.bob/TAU+.5)%1,pt=0,o={};
    if(K){// memegang alat: badan menghadap kerja. Berjalan serong, pinggul ikut kaki dan bahu kekal ke depan; undur, langkah terbalik
      let H=K.h;if(v>.25&&!K.ku){let a=sud(Math.atan2(this.v.x,this.v.z)-K.h);if(Math.abs(a)>1.75){a=sud(a+Math.PI);ph=1-ph}H=K.h+cl(a,-.75,.75)}this.h+=sud(H-this.h)*(1-Math.exp(-11*dt));pt=sud(K.h-this.h)}
    else{const e=sud((v>.25?Math.atan2(this.v.x,this.v.z):yw)-this.h);if(v>.25)this.h+=cl(e*9,-9,9)*dt;else if(Math.abs(e)>1.15||this.pg){this.pg=Math.abs(e)>.12;this.h+=cl(e*4,-3.2,3.2)*dt}}
    const nm=this.nm_;let yk=sud(yw-this.h),pk=pl.pitch;if(K?.lihat){const l=K.lihat,x=l.x-p.x,z=l.z-p.z,m=Math.hypot(x,z);if(m>.25){yk=sud(Math.atan2(x,z)-this.h);pk=Math.atan2(l.y-(pl.gy+(P.kepalaY||1.55)+.05),m)+.16*(P.con||0)}}
    let tg={};if(K?.tg&&nm){const e=s=>P.TM?.[s]?.dK||V(p.x,pl.gy+1,p.z);tg=K.tg({L:e('L'),R:e('R')})||{};for(const s in tg)if(!tg[s]||!isFinite(tg[s].w.x))delete tg[s]}
    P.tik(dt,{pos:p,h:this.h,v:v>.12?v:0,ph,cr:K?.ku?0:sm(1.5,1.0,pl.h),yk,pk,tanah:this.tanah,gy:pl.gy,lt:K&&K.j!=='kamera'&&K.j!=='pancing'?0:1,tg,pol:K?.pol,...K?.bd,pt:pt+(K?.bd?.pt||0)});
    for(const s in tg){const L=tg[s].alat,k=P.TM[s];if(!L||!nm)continue;L.letak(L.Mk,k.dK,k.dS);if(L.bj)L.bj.h.visible=false;this.sb.push(L)}
    this.by.forEach((m,i)=>{m.visible=nm;if(!nm)return;if(i<2){const q=V().setFromMatrixPosition(P.B[i?'tapakR':'tapakL'].matrixWorld),g=this.tanah(q.x,q.z);m.position.set(q.x+Math.sin(this.h)*.05,g+.014,q.z+Math.cos(this.h)*.05);m.rotation.y=this.h;m.material.opacity=cl(1-(q.y-g-.08)*4.5,.1)}else{m.position.set(p.x,this.tanah(p.x,p.z)+.010,p.z);m.material.opacity=.55}})}
}
