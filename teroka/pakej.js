// Langganan Teroka: adik, kolam ikan, Koko dan Oyen dalam satu langganan. SATU tempat sahaja yang menentukan sama ada ia boleh dibuka.
// uji:true  = percuma untuk semua (versi ujian di pautan web).
// uji:false = perlukan kedai: isi beli() dengan pembelian sebenar (contohnya Google Play Billing) yang pulangkan true bila bayaran disahkan.
export const PAKEJ={id:'langganan',uji:true};
export async function beli(){if(PAKEJ.uji)return true;return false}
// kerja adik: masa sebenar (ms), hasil paling sikit dan paling banyak
export const KERJA={cacing:{d:6*6e4,n:[3,4]},belalang:{d:8*6e4,n:[2,3]}};
export const undiKerja=j=>{const[a,b]=KERJA[j].n;return a+Math.floor(Math.random()*(b-a+1))};
