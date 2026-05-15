$(document).ready(function () {
  let id = localStorage.getItem("kamarId") || 0;

  $.getJSON("data/kost.json", function (data) {
    let kamar = data.kamar[id];
    if (!kamar) return;

    // Judul & Harga

    $("#judul-kamar").text("Kamar " + kamar.tipe);
    $("#badge").text("Kamar " + kamar.tipe);
    $("#harga-kamar").text(
      "Rp " + kamar.harga.toLocaleString("id-ID") + "/bln",
    );
    // Di dalam file detail.js Anda, pastikan baris penulisan judul tetap berjalan:
    $("#judul-kamar").text(
      kamar.tipe === "Deluxe" || kamar.tipe === "Medium"
        ? `Kamar ${kamar.tipe}`
        : `Kamar ${kamar.tipe} B`,
    );
    // Foto Utama
    $("#main-img").attr("src", "images/" + kamar.foto_detail[0]);

    // Thumbnails
    let thumbHTML = "";
    kamar.foto_detail.forEach((img, index) => {
      thumbHTML += `
        <div class="col-3">
            <img src="images/${img}" class="img-thumbnail thumb-item ${index === 0 ? "active-thumb" : ""}" 
                 onclick="changePhoto('images/${img}', this)" 
                 style="height: 80px; width: 100%; object-fit: cover; cursor: pointer;">
        </div>`;
    });
    $("#thumb-container").html(thumbHTML);

    // Fasilitas
    let fasilitasHTML = "";
    kamar.fasilitas.forEach((f) => {
      fasilitasHTML += `
        <div class="col-6 col-md-4 mb-3">
            <div class="d-flex align-items-center">
                <span class="text-primary me-2">✓</span>
                <span class="text-dark">${f}</span>
            </div>
        </div>`;
    });
    $("#fasilitas-list").html(fasilitasHTML);

    // WA Link
    $("#waBtn").attr(
      "href",
      `https://wa.me/${data.pemilik.telepon}?text=Halo Ibu ${data.pemilik.nama}, saya ingin bertanya tentang Kamar ${kamar.tipe} yang harganya ${kamar.harga}.`,
    );
  });
});

function changePhoto(src, element) {
  $("#main-img").attr("src", src);
  $(".thumb-item").css("border", "1px solid #dee2e6");
  $(element).css("border", "2px solid var(--primary)");
}
