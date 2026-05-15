$(document).ready(function () {
  // 1. Load Data Galeri dari JSON
  $.getJSON("data/kost.json", function (data) {
    let galeriHTML = "";

    // Mengambil array foto dari bagian galeri di JSON
    data.galeri.foto.forEach((foto) => {
      galeriHTML += `
                <div class="col-6 col-md-4 col-lg-3 animate-fade">
                    <div class="galeri-item">
                        <img src="images/${foto}" alt="Fasilitas TS Kost" class="img-fluid open-lightbox">
                        <div class="galeri-overlay">
                            <i class="bi bi-zoom-in"></i>
                        </div>
                    </div>
                </div>`;
    });

    $("#galeri-full-container").html(galeriHTML);
  }).fail(function () {
    console.error(
      "Gagal memuat data JSON. Pastikan file data/kost.json tersedia.",
    );
  });

  // 2. Logika Lightbox (Munculin Gambar)
  $(document).on("click", ".galeri-item", function () {
    const imgSrc = $(this).find("img").attr("src");
    $("#lightbox-img").attr("src", imgSrc);
    $("#lightbox").fadeIn(300).css("display", "flex"); // Gunakan flex agar gambar di tengah
    $("body").css("overflow", "hidden"); // Kunci scroll layar belakang
  });

  // 3. Tutup Lightbox
  $(".close-lightbox, #lightbox").on("click", function (e) {
    // Tutup jika yang diklik bukan gambarnya
    if (e.target !== document.getElementById("lightbox-img")) {
      $("#lightbox").fadeOut(300);
      $("body").css("overflow", "auto"); // Aktifkan kembali scroll
    }
  });
});
