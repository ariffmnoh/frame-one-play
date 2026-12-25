// Beg: barang kecil sahaja. Joran, kamera, tong, cangkul, tangguk dan beg sampah sentiasa dibawa
import {$L} from './bahasa.js';
export const BEG=[{n:$L('Beg sandang lama'),rm:0,slot:3},{n:$L('Beg galas 40 L'),rm:225,slot:5,d:$L('5 ruang barang kecil, bukan 3.')}];
export const KECIL=[
 {id:'teropong',rm:0,n:$L('Teropong lama'),p:$L('Kesan sampai lebih jauh')},
 {id:'tripod',rm:35,n:$L('Tripod mini'),p:$L('Gambar kurang bergegar')},
 {id:'aisgel',rm:6,n:$L('Pek ais'),p:$L('Ikan lebih lama segar')},
 {id:'dawai',rm:8,n:$L('Perambut dawai'),p:$L('Tali lebih tahan putus')},
 {id:'pati',rm:12,n:$L('Pati umpan'),p:$L('Ikan datang lebih cepat')}];
// ruang dalam tong ikut panjang ikan: ikan panjang terpaksa melengkung dan ambil lebih tempat
export const ruang=cm=>cm<45?1:cm<80?2:cm<120?3:4;
export const MUAT_S=20; // keping sampah satu beg
