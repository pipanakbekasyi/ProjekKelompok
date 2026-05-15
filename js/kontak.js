$(document).ready(function () {
  let whatsappPemilik = "";

  // 1. Mengambil data kontak dari file kost.json
  $.getJSON("data/kost.json", function (data) {
    // Menyimpan nomor telepon dari JSON
    whatsappPemilik = data.pemilik.telepon;

    // Menyuntikkan data statis ke halaman informasi kontak
    $("#info-nama-kost").text(data.kost.nama);
    $("#info-alamat").text(data.kost.lokasi);
    $("#info-telp").text("+" + data.pemilik.telepon);
    $("#info-ig").text(data.pemilik.instagram);
  }).fail(function () {
    console.error(
      "Gagal memuat file data/kost.json. Pastikan path file benar.",
    );
  });

  // 2. Event Handler Submit Form Kirim Pesan
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();

    // Mengambil nilai inputan dari user
    let namaUser = $("#inputNama").val().trim();
    let waUser = $("#inputWA").val().trim();
    let tipeKamar = $("#selectTipe").val();
    let pesanUser = $("#inputPesan").val().trim();

    // Validasi nomor tujuan pemilik kost jika data json belum siap
    if (!whatsappPemilik) {
      alert("Data nomor pemilik kost belum siap, silakan coba sesaat lagi.");
      return;
    }

    // 3. Menyusun template string teks WhatsApp yang rapi
    let teksWA = `Halo Pengelola TS Kost,\n\n`;
    teksWA += `Perkenalkan saya:\n`;
    teksWA += `• Nama: ${namaUser}\n`;
    teksWA += `• No. WA: ${waUser}\n`;
    teksWA += `• Minat Tipe: Kamar ${tipeKamar}\n\n`;
    teksWA += `Pesan:\n"${pesanUser}"`;

    // Encode string agar aman dimasukkan ke dalam URL browser
    let URLAman = encodeURIComponent(teksWA);

    // Membuat link tujuan WhatsApp api redirect
    let linkWhatsApp = `https://api.whatsapp.com/send?phone=${whatsappPemilik}&text=${URLAman}`;

    // Membuka tab browser baru untuk mengirim pesan
    window.open(linkWhatsApp, "_blank");
  });
});
