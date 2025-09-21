# PEMROGRAMAN WEB LANJUT
## TUGAS ARRAY METHODS PADA JAVASCRIPT 📘

---

### Oleh:
**Nurul Qalbi Zahrani**  
**NIM:** F1D022150  
**Kelas:** B  

---

## Tema: Personal Identity – Hobby 

---

## Deskripsi Tugas
Tema yang saya angkat untuk tugas ini adalah **identitas diri** melalui hobi.  
Salah satu hobi saya adalah **membaca**, namun sering kali saya lupa:  

- Buku apa saja sih yang sudah saya baca?
- Kapan saya membeli buku ini?
- Siapa penulisnya?
- Status buku (sudah dibaca atau belum atau belum saya beli)?
- Bahasa buku (Indonesia/Inggris)?
- Buku dengan judul panjang / spesifik
- Kapan saya membeli buku?
- Statistik sederhana (total panjang judul, jumlah buku belum dibeli)
- Buku apa saja yang sudah saya beli di tahun tertentu?
- Mencari buku spesifik berdasarkan huruf

Oleh karena itu, saya membuat sebuah **array JavaScript** berisi data buku saya dan menerapkan metode array (map(), filter(), reduce(), find(), some(), every()) untuk mengelola informasi tersebut.

---

## Implementasi Array Methods

### 1. map()
- **Tujuan:** Mengubah semua nilai properti `bahasa` menjadi huruf besar.
-  ![alt text](map/image.png)
-  ![alt text](map/imagea.png)

### 2. filter()

- **2.1 Tujuan:** Mengambil buku dengan judul panjang > 50 karakter
-  ![alt text](filter/filter1.png)
-  ![alt text](filter/filter1.1.png)

- **2.2 Tujuan:** Mengambil buku yang dibeli pada tahun 2022
-  ![alt text](filter/filter2.png)
-  ![alt text](filter/filter2.1.png)

### 3. Reduce()

- **3.1 Tujuan:** Menghitung total panjang semua judul buku
-  ![alt text](reduce/reduce1.png)
-  ![alt text](reduce/reduce1.1.png)

- **3.2 Tujuan:** Menghitung jumlah buku yang belum dibeli
-  ![alt text](reduce/reduce2.png)
-  ![alt text](reduce/reduce2.1.png)


## 4. find()

- **Tujuan:** Mencari buku yang judulnya diawali huruf “N”
-  ![alt text](find/find.png)
-  ![alt text](find/find1.png)

## 5. some()

- **5.1 Tujuan:** Mengecek apakah ada judul buku lebih dari 10 huruf
-  ![alt text](some/some1.png)
-  ![alt text](some/some1.1.png)

- **5.2 Tujuan:** Mengecek apakah ada buku dari penulis tertentu
-  ![alt text](some/some2.png)
-  ![alt text](some/some2.1.png)

## 6. every()

- **6.1 Tujuan:** Mengecek apakah semua judul lebih dari 3 huruf
-  ![alt text](every/every1.png)
-  ![alt text](every/every1.1.png)

- **6.2 Tujuan:** Mengecek apakah semua buku sudah dibaca
-  ![alt text](every/every2.png)
-  ![alt text](every/image.png)

# Kesimpulan

map()   : untuk mengubah atau men-transformasi data array.
filter(): untuk menyaring data sesuai kriteria, bisa digunakan lebih dari satu kali untuk kriteria berbeda.
reduce(): untuk mengakumulasi nilai, misal menghitung total atau jumlah tertentu.
find()  : untuk menemukan elemen pertama yang sesuai kondisi.
some()  : untuk mengecek apakah setidaknya satu elemen memenuhi syarat.
every() : untuk mengecek apakah semua elemen memenuhi syarat.