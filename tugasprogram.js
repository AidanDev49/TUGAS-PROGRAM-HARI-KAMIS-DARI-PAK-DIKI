// NO.1 buat program menentukan predikat nilai.
let nilai = 85;
let predikat;

if (nilai >= 90) {
  predikat = "A";
} else if (nilai >= 80) {
  predikat = "B";
} else if (nilai >= 70) {
  predikat = "C";
} else if (nilai >= 60) {
  predikat = "D";
} else {
  predikat = "E";
}

console.log("Nilai:", nilai);
console.log("Predikat:", predikat);

// NO.2 buat loop daftar siswa.
let siswa = ["Andi", "Budi", "Citra", "Dina"];

for (let i = 0; i < siswa.length; i++) {
  console.log((i + 1) + ". " + siswa[i]);
}

// NO.3 gunakan switch untuk menu aplikasi.
let menu = 2;

switch (menu) {
  case 1:
    console.log("Menu 1: Input Data");
    break;
  case 2:
    console.log("Menu 2: Lihat Data");
    break;
  case 3:
    console.log("Menu 3: Keluar");
    break;
  default:
    console.log("Menu tidak tersedia");
}
