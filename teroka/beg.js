// Beg: apa yang dibawa keluar rumah. Yang tak dibawa tak boleh diguna dalam hutan
import {$L} from './bahasa.js';
export const BEG=[{n:$L('Beg sandang lama'),rm:0,slot:6},{n:$L('Beg galas 40 L'),rm:225,slot:8,d:$L('8 ruang. Semua barang muat sekali jalan.')}];
// id dan ruang yang diambil dalam beg
export const BRG=[['kamera',1],['joran',2],['tong',2],['sampah',1],['cangkul',1],['tangguk',1]],SLOT=Object.fromEntries(BRG);
// ruang dalam tong ikut panjang ikan: ikan panjang terpaksa melengkung dan ambil lebih tempat
export const ruang=cm=>cm<45?1:cm<80?2:cm<120?3:4;
export const MUAT_S=12; // keping sampah satu beg
