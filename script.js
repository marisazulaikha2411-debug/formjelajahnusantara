
// ==========================================
// 1. MENGAMBIL ELEMEN HTML
// ==========================================

const bagianForm = document.getElementById("bagianForm");
const formBooking = document.getElementById("formBooking");
const bagianInvoice = document.getElementById("bagianInvoice");
const tombolKembali = document.getElementById("tombolKembali");
const pesanError = document.getElementById("pesanError");

// Mengambil inputan dari form
const inputNama = document.getElementById("nama");
const inputPaket = document.getElementById("paket");
const inputJumlah = document.getElementById("jumlah");
const inputBerangkat = document.getElementById("berangkat");


// ==========================================
// 2. DATA PAKET WISATA
// ==========================================

const dataPaket = {
  "Bali Escape": {
    durasi: "3 Hari 2 Malam",
    malam: 2,
    harga: 2450000
  },

  "Bromo Sunrise Trip": {
    durasi: "2 Hari 1 Malam",
    malam: 1,
    harga: 1350000
  },

  "Raja Ampat Discovery": {
    durasi: "4 Hari 3 Malam",
    malam: 3,
    harga: 5750000
  },

  "Labuan Bajo Explorer": {
    durasi: "3 Hari 2 Malam",
    malam: 2,
    harga: 3950000
  }
};


// ==========================================
// 3. FUNGSI FORMAT RUPIAH
// ==========================================

function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}


// ==========================================
// 4. FUNGSI FORMAT TANGGAL
// ==========================================

function formatTanggal(tanggal) {
  const [tahun, bulan, hari] = tanggal.split("-");

  const namaBulan = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember"
  ];

  return `${Number(hari)} ${namaBulan[Number(bulan) - 1]} ${tahun}`;
}


// ==========================================
// 5. PROSES SAAT FORM DIKIRIM
// ==========================================

formBooking.addEventListener("submit", function(event) {

  // Mencegah halaman reload
  event.preventDefault();

  // Mengambil isi setiap form
  const nama = inputNama.value.trim();
  const paket = inputPaket.value;
  const jumlah = Number(inputJumlah.value);
  const berangkat = inputBerangkat.value;

  // Menyiapkan daftar error
  const daftarError = [];

  // Mengambil tanggal hari ini
  const sekarang = new Date();

  const tahun = sekarang.getFullYear();
  const bulan = String(sekarang.getMonth() + 1).padStart(2, "0");
  const hari = String(sekarang.getDate()).padStart(2, "0");

  const tanggalHariIni = `${tahun}-${bulan}-${hari}`;


  // ------------------------------------------
  // VALIDASI NAMA
  // ------------------------------------------

  if (nama === "") {
    daftarError.push("Nama pemesan wajib diisi");
  } else if (nama.length < 3) {
    daftarError.push("Nama pemesan minimal 3 karakter");
  }


  // ------------------------------------------
  // VALIDASI PAKET
  // ------------------------------------------

  if (paket === "") {
    daftarError.push("Daftar paket wajib diisi");
  }


  // ------------------------------------------
  // VALIDASI JUMLAH ORANG
  // ------------------------------------------

  if (inputJumlah.value === "") {
    daftarError.push("Jumlah orang wajib diisi");
  } else if (jumlah < 1) {
    daftarError.push("Jumlah orang minimal 1");
  } else if (jumlah > 20) {
    daftarError.push("Jumlah orang maksimal 20");
  }


  // ------------------------------------------
  // VALIDASI TANGGAL BERANGKAT
  // ------------------------------------------

  if (berangkat === "") {
    daftarError.push("Tanggal keberangkatan wajib diisi");
  } else if (berangkat < tanggalHariIni) {
    daftarError.push("Tanggal berangkat tidak boleh sebelum hari ini");
  }


  // ------------------------------------------
  // MENAMPILKAN PESAN ERROR
  // ------------------------------------------

  if (daftarError.length > 0) {

    pesanError.innerHTML = daftarError.join("<br>");
    pesanError.classList.remove("d-none");

    return;
  }


  // ------------------------------------------
  // MENGAMBIL DATA PAKET
  // ------------------------------------------

  const detail = dataPaket[paket];

  if (!detail) {
    pesanError.textContent = "Data paket tidak ditemukan";
    pesanError.classList.remove("d-none");

    return;
  }


  // ------------------------------------------
  // MENGHITUNG HARGA DAN TOTAL
  // ------------------------------------------

  const harga = detail.harga;

  const total = harga * jumlah;


  // ------------------------------------------
  // MENAMPILKAN DATA KE INVOICE
  // ------------------------------------------

  // Nama pemesan
  document.getElementById("outNama").textContent = nama;

  // Nama paket
  document.getElementById("outPaket").textContent = paket;

  // Tanggal keberangkatan
  document.getElementById("outBerangkat").textContent =
    formatTanggal(berangkat);

  // Durasi perjalanan
  document.getElementById("outDurasi").textContent =
    detail.durasi;

  // Jumlah peserta
  document.getElementById("outPeserta").textContent =
    jumlah + " Orang";

  // Harga per orang
  document.getElementById("outHarga").textContent =
    formatRupiah(harga);

  // Total pembayaran
  document.getElementById("outTotal").textContent =
    formatRupiah(total);


  // ------------------------------------------
  // MENAMPILKAN INVOICE
  // ------------------------------------------

  pesanError.classList.add("d-none");
  pesanError.textContent = "";

  bagianForm.classList.add("d-none");
  bagianInvoice.classList.remove("d-none");

});


// ==========================================
// 6. TOMBOL BOOKING LAGI
// ==========================================

tombolKembali.addEventListener("click", function() {

  // Mengosongkan form
  formBooking.reset();

  // Menghapus pesan error
  pesanError.classList.add("d-none");
  pesanError.textContent = "";

  // Menyembunyikan invoice
  bagianInvoice.classList.add("d-none");

  // Menampilkan form kembali
  bagianForm.classList.remove("d-none");

  // Fokus ke input nama
  inputNama.focus();

});
