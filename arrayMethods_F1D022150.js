const hobiSaya = [
  {
    judul: "Think Again",
    penulis: "Adam Grant",
    tanggalBeli: "2024-01-15",
    status: "Sedang dibaca",
    bahasa: "indonesia",
  },
  {
    judul: "The 7 Habits f Highly Effective People",
    penulis: "Stephen R. Covey",
    tanggalBeli: "2022-01-15",
    status: "Sudah dibaca",
    bahasa: "indonesia",
  },
  {
    judul:
      "NUNCHI: Seni Membaca Pikiran dan Perasaan Orang Lain, Rahasia Hidup Bahagia dan Sukses dari Korea",
    penulis: "Euny Hong",
    tanggalBeli: "2022-05-11",
    status: "Sudah dibaca",
    bahasa: "indonesia",
  },
  {
    judul: "The Cossacks: A Story of the Caucasus",
    penulis: "Leo Tolstoy",
    tanggalBeli: "2018-08-11",
    status: "Belum dibaca",
    bahasa: "inggris",
  },
  {
    judul: "Sherlock Holmes Short Stories #2",
    penulis: "Sir Arthur Conan Doyle",
    tanggalBeli: "2023-06-12",
    status: "Belum dibaca",
    bahasa: "inggris",
  },
  {
    judul: "RA Kartini",
    penulis: "Tashadi",
    tanggalBeli: "2019-08-11",
    status: "Sudah dibaca",
    bahasa: "indonesia",
  },
  {
    judul: "The Psychology of Money",
    penulis: "Morgan Housel",
    tanggalBeli: "",
    status: "Belum dibeli",
    bahasa: "indonesia",
  },
  {
    judul: "Habis Gelap Terbitlah Terang",
    penulis: "Raden Adjeng Kartini",
    tanggalBeli: "",
    status: "Belum dibeli",
    bahasa: "indonesia",
  },
  {
    judul: "Laut Bercerita",
    penulis: " Leila S. Chudori",
    tanggalBeli: "",
    status: "Belum dibeli",
    bahasa: "indonesia",
  },
  {
    judul: "Atomic Habits",
    penulis: "James Clear",
    tanggalBeli: "",
    status: "Belum dibeli",
    bahasa: "indonesia",
  },
  {
    judul: "Bad Kids",
    penulis: "Zijin Chen",
    tanggalBeli: "",
    status: "Belum dibeli",
    bahasa: "indonesia",
  },
];

const bahasaToUppercase = hobiSaya.map(buku => buku.bahasa.toUpperCase());

const judulPanjang = hobiSaya.filter(buku => buku.judul.length > 50);
const buku2022 = hobiSaya.filter((buku) => buku.tanggalBeli && buku.tanggalBeli.startsWith("2022"));

const totalPanjangJudul = hobiSaya.reduce((total, buku) => total + buku.judul.length, 0);
const totalBukuBelumDibeli = hobiSaya.reduce((total, buku) => (buku.status === "Belum dibeli" ? total + 1 : total),0);

const judulHurufDepanN = hobiSaya.find(buku => buku.judul.startsWith("N"));

const adaJudulLebih10 = hobiSaya.some(buku => buku.judul.length > 10);
const penulisFavorit = hobiSaya.some((buku) => buku.penulis === "Stephen R. Covey");

const semuaJudulLebih3 = hobiSaya.every(buku => buku.judul.length > 3);
const semuaSudahDibaca = hobiSaya.every((buku) => buku.status === "Sudah dibaca");


console.log("=== Map: Semua Bahasa Menjadi Huruf Besar ===", bahasaToUppercase);

console.log("=== Filter: buku Tahun 2022 ===", buku2022);
console.log("=== Filter: Judul Panjang > 50 ===", judulPanjang);

console.log("=== Reduce: Total Panjang Semua Judul ===", totalPanjangJudul);
console.log("=== Reduce: Total Buku Belum Dibeli ===", totalBukuBelumDibeli);

console.log("=== Find: Judul yang huruf depannya N ===", "FOUND IT!", judulHurufDepanN);

console.log("=== Some: Cek, Ada judul lebih dari 10 huruf? ===", adaJudulLebih10);
console.log("=== Some: Cek, Apakah ada buku dari Stephen R. Covey? ===", penulisFavorit ? "Ya, ada!" : "Tidak ada.");

console.log("=== Every: Apakah semua judul lebih dari 3 huruf? ===", semuaJudulLebih3);
console.log("=== Every: Apakah semua buku sudah dibaca? ===", semuaSudahDibaca ? "Ya" : "Tidak");
