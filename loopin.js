let listAngka = [1,2,3]

for (let angka of listAngka){
    console.log(angka)
}

let siswaa = {
nama:"Maksal",
umur:16
};

for (let key in siswa) {
console.log(key, siswa[key]);
}

// LOOPING OBJECT
let siswa = {
    nama : "Dapeng",
    kelas : "X1 PPLG 2",
    umur : 30
}

for (let key in siswa) {
    console.log(`${key} : ${siswa[key]}`)
}
