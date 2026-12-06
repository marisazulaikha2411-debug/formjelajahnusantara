// mengambil html 

const bagianForm = document.getElementById("bagianForm");
const formBooking = document.getElementById("formBooking");
const bagianInvoice = document.getElementById("bagianInvoice");
const tombolKembali = document.getElementById("tombolKembali");
const pesanError = document.getElementById("pesanError");


//ambil inputan dari form
const inputNama = document.getElementById("nama");
const inputPaket = document.getElementById("paket");
const inputJumlah = document.getElementById("jumlah");
const inputBerangkat = document.getElementById("berangkat");


//Data paket wisata
const dataPaket = {
  "Bali Escape" :
   { durasi : "3 Hari 2 Malam",
     malam: 2,
      harga: 2450000},

  "Bromo Sunrise Trip" : { 
    durasi : "2 Hari 1 Malam",
     malam: 1, harga: 1350000},
  "raja Ampat" : { durasi : "4 Hari 3 Malam", malam: 3, harga: 5750000},
  "Labuan Baju Explorer" : { durasi : "3 Hari 2 Malam", malam: 2, harga: 3950000},
}


// langkah 2 ; formating

// Mengubah angka 2450000 menjadi "Rp 2.450.000"
function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}


// Mengubah tanggal (objek Date) menjadi teks "20 November 2026"
function formatTanggal(tanggal) {
  return tanggal.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

// bagian 3 perintah saat form di sumbit

formBooking.addEventListener("submit", function(event){
// cegah halaman reload (kebiasaan bawaan form adalah reload)
    event.preventDefault();

    // ambil isis setiap form
    const nama = inputNama.value;
    const paket = inputPaket.value;
    const jumlah = Number(inputJumlah.value);
    const berangkat = inputBerangkat.value;

    // validasi form
    // semua pesan error di kumpulkan dml array
    const daftarError = [];

    // merubah string "2026-11-18" menjadi objek date javascript.
    // dengan begitu , kita bisa melakukan oprasi tanggal
    const tglBerangkat = new Date(berangkat);

    // tanggal hari ini(jamnya di buang sisakan tanngal saja)
    const hariIni = new Date();
    hariIni.setHours(0, 0, 0, 0,);

    // 1 nama tidakboleh kosong min 3 karakter

    if(nama ===""){
        daftarError.push("nama pemesan wajib di isi")
    }else if (nama.length < 3){
         daftarError.push("nama pemesan minimal 3 karakte")
    }

    // push: di gunakan untuk menambahkan data ke dalama array

    // 2 paket tidsk boleh kosong
  if(paket === ""){
        daftarError.push("daftar paket wajib di isi")
    }

   


    // 3 jumlah orng tidak boleh kosong
    // jumlah orng <1 jumlah orang minimal 1
    // jumlah orng >20; jumlah orang maksimal 20
    
    if(inputJumlah.value ===""){
        daftarError.push("jumlah orang wajib di isi")
    }else if (jumlah < 1){
         daftarError.push("jumlah orang minimal 1")
    }else if (jumlah > 20 ){
         daftarError.push("jumlah orang maksimal 20")
    }

    // 4 tanggal berangkat: tidak boleh kosong
    // tanggal berangkat tidak boleh sebelum hari ini

    if(inputBerangkat.value ===""){
        daftarError.push("tanggal keberangkatan wajib di isi")
    }else if (inputBerangkat < hariIni ){
         daftarError.push("tanggal berangkat tidak boleh sebelum hari ini")
    }


      // error di tampilkan
    if(daftarError.length > 0){
        pesanError.innerHTML = daftarError.join("<br>");
        pesanError.classList.remove("d-none");
        return; 
        // berhenti disini dan invioce tidak di tampilkan
        
    }

    // ambil data paket yg di pilih, lalu di hitung
    const detail = dataPaket[paket];

    // total= harga perorng * jumlah orang
    const total = detail.harga * jumlah;

    // tampilkn data ke invoice
    // nama, paket , tanggal , durasi,
    document.getElementById("outNama").textContent = nama
    document.getElementById("outPaket").textContent = paket
    
    document.getElementById("outDurasi").textContent = detail.durasi;

    // sembunyikan form tampilkan invoice
    bagianForm.classList.add("d-none");
    bagianInvoice.classList.remove("d-none");
    

   


});

tombolKembali.addEventListener("click", function(){
  formBooking.reset();
  pesanError.classList.add("d-none");
  pesanError.textContent = "";
  bagianInvoice.classList.add("d-none");
  bagianForm.classList.remove("d-none");
  inputNama.focus();
});

