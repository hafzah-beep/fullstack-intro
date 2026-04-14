const jalankanProgram = () => {
  let output = "";

  // Langkah 2: Variabel
  const nama = "Hafizatun Hasanah";
  let umur = 20;
  const negara = "Indonesia";

  output += `=== LANGKAH 2: VARIABEL ===
Nama   : ${nama}
Umur   : ${umur}
Negara : ${negara}

`;

  console.log("=== LANGKAH 2: VARIABEL ===");
  console.log(`Nama: ${nama}`);
  console.log(`Umur: ${umur}`);
  console.log(`Negara: ${negara}`);

  // Langkah 3: Tipe Data
  const angka = 10;
  const teks = "Belajar JavaScript";
  const statusBelajar = true;
  const buah = ["Apel", "Jeruk", "Mangga"];
  const mahasiswa = {
    nama: "Hafizatun Hasanah",
    umur: 22,
    jurusan: "Sistem Informasi"
  };

  const { nama: namaMahasiswa, umur: umurMahasiswa, jurusan } = mahasiswa;
  const semuaBuah = [...buah];

  output += `=== LANGKAH 3: TIPE DATA ===
Angka       : ${angka}
Teks        : ${teks}
Boolean     : ${statusBelajar}
Array       : ${semuaBuah.join(", ")}
Objek       : Nama = ${namaMahasiswa}, Umur = ${umurMahasiswa}, Jurusan = ${jurusan}

`;

  output += `=== PEMERIKSAAN TIPE DATA ===
typeof angka          : ${typeof angka}
typeof teks           : ${typeof teks}
typeof statusBelajar  : ${typeof statusBelajar}
typeof buah           : ${typeof buah}
typeof mahasiswa      : ${typeof mahasiswa}

`;

  console.log("=== LANGKAH 3: TIPE DATA ===");
  console.log(`Angka: ${angka}`);
  console.log(`Teks: ${teks}`);
  console.log(`Boolean: ${statusBelajar}`);
  console.log("Array:", semuaBuah);
  console.log("Objek:", mahasiswa);

  console.log("=== PEMERIKSAAN TIPE DATA ===");
  console.log(`typeof angka: ${typeof angka}`);
  console.log(`typeof teks: ${typeof teks}`);
  console.log(`typeof statusBelajar: ${typeof statusBelajar}`);
  console.log(`typeof buah: ${typeof buah}`);
  console.log(`typeof mahasiswa: ${typeof mahasiswa}`);

  // Langkah 4: Operator Aritmatika
  const a = 10;
  const b = 5;

  const tambah = a + b;
  const kurang = a - b;
  const kali = a * b;
  const bagi = a / b;

  output += `=== LANGKAH 4: OPERATOR ARITMATIKA ===
a = ${a}, b = ${b}
Penjumlahan : ${tambah}
Pengurangan : ${kurang}
Perkalian   : ${kali}
Pembagian   : ${bagi}

`;

  console.log("=== LANGKAH 4: OPERATOR ARITMATIKA ===");
  console.log(`Penjumlahan: ${tambah}`);
  console.log(`Pengurangan: ${kurang}`);
  console.log(`Perkalian: ${kali}`);
  console.log(`Pembagian: ${bagi}`);

  // Langkah 4.2: Operator Perbandingan dan Logika
  const lebihBesar = a > b;
  const lebihKecil = a < b;
  const samaDengan = a === b;
  const tidakSama = a !== b;

  const kondisi1 = true;
  const kondisi2 = false;

  const hasilDan = kondisi1 && kondisi2;
  const hasilAtau = kondisi1 || kondisi2;
  const hasilBukan = !kondisi1;

  output += `=== OPERATOR PERBANDINGAN ===
a > b   : ${lebihBesar}
a < b   : ${lebihKecil}
a === b : ${samaDengan}
a !== b : ${tidakSama}

`;

  output += `=== OPERATOR LOGIKA ===
kondisi1 && kondisi2 : ${hasilDan}
kondisi1 || kondisi2 : ${hasilAtau}
!kondisi1            : ${hasilBukan}

`;

  console.log("=== OPERATOR PERBANDINGAN ===");
  console.log(`a > b: ${lebihBesar}`);
  console.log(`a < b: ${lebihKecil}`);
  console.log(`a === b: ${samaDengan}`);
  console.log(`a !== b: ${tidakSama}`);

  console.log("=== OPERATOR LOGIKA ===");
  console.log(`kondisi1 && kondisi2: ${hasilDan}`);
  console.log(`kondisi1 || kondisi2: ${hasilAtau}`);
  console.log(`!kondisi1: ${hasilBukan}`);

  // Langkah 5: Fungsi tambahan ES6
  const greet = (namaPengguna = "Pengguna") => `Halo, ${namaPengguna}`;
  output += `=== FITUR ES6 TAMBAHAN ===
${greet(nama)}

`;

  console.log(greet(nama));

  // Tampilkan ke halaman
  document.getElementById("hasil").textContent = output;
};