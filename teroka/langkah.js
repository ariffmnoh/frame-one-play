// Langkah manusia ikut laju: dikongsi oleh bunyi tapak kaki, goyangan pandangan dan badan orang ketiga
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t,L=[[0,.62],[.5,.92],[1.4,1.50],[2.2,1.82],[3.4,2.55],[4.8,3.30]];
// langkah penuh (dua tapak) dalam meter
export const langkahP=v=>{let i=1;while(i<5&&v>L[i][0])i++;const[a,b]=L[i-1],[c,d]=L[i];return lerp(b,d,cl((v-a)/(c-a)))};
// bahagian kitaran sebelah kaki memijak: bawah 0.5 bermakna ada fasa terapung (berlari)
export const pijakP=v=>v<1.4?lerp(.66,.61,v/1.4):v<2.4?lerp(.61,.50,v-1.4):lerp(.50,.35,cl((v-2.4)/2.4));
