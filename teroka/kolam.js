// Bentuk kolam: dikongsi oleh halaman.js (skrin kolam) dan rumahluar.js (kolam di dalam peta), supaya dua-dua sama
import {clamp,lerp,sm,rng} from './world.js';
// ---- bentuk kolam: 6.1 x 4 m, dalam 1.25 m. d = kemajuan gali 0..1
export const DP=1.25,RX=3.05,RZ=2.0,GALI=24,BATU=24,ISI=120,KM=3;
export const PENUH=-.12,Gn=(()=>{const R=rng(77),n=64,a=new Float32Array(n*n);for(let i=0;i<n*n;i++)a[i]=(R()-.5)*.055;return(i,j)=>a[((j%n+n)%n)*n+((i%n+n)%n)]})();
export const G0=(x,z)=>{const u=x/.55,v=z/.55,i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j;return lerp(lerp(Gn(i,j),Gn(i+1,j),a),lerp(Gn(i,j+1),Gn(i+1,j+1),a),b)};
export const rr=(x,z)=>{const t=Math.atan2(z/RZ,x/RX);return Math.hypot(x/RX,z/RZ)/(1+.055*Math.sin(3*t+.6)+.035*Math.sin(5*t+2))};
export const kasar=(x,z)=>Math.sin(x*9.1+2*Math.sin(z*5.3))*Math.sin(z*8.3+1.7*Math.sin(x*4.7))+.5*Math.sin(x*19+z*7)*Math.sin(z*17-x*5);
export const tanah=(x,z,d=1)=>{const g=G0(x,z);if(d<=0)return g;const q=rr(x,z),s=.40+.60*Math.pow(d,.6),k=1-sm(.64*s,1.0*s,q);return g-DP*Math.pow(d,.85)*k*(1+.0*q)+(.055*(1-d)+.012)*kasar(x,z)*sm(0,.25,k)+.045*Math.exp(-(((q-1.07*s)/.07)**2))*d};
