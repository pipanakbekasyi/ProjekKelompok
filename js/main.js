$(document).ready(function () {
  $.getJSON("data/kost.json", function (data) {
    console.log(data);

    $(".logo-nama").text(data.kost.nama);

    $(".hero-home .eyebrow").text(data.kost.nama);
    $(".hero-home h1").text(data.kost.deskripsi);
    $(".hero-home .lead").text(data.kost.slogan);
    $(".hero-home img").attr("alt", data.kost.nama);

    $("#footer-alamat").text(data.kost.lokasi);
    $("#footer-telp").text("+" + data.pemilik.telepon);

    // KAMAR
    let kamarHTML = "";

    data.kamar.forEach((kamar, index) => {
      let fasilitasList = "";
      kamar.fasilitas.forEach((f) => {
        fasilitasList += `<li>${f}</li>`;
      });

      kamarHTML += `
        <div class="col-md-4 mb-4 animate-fade">
          <div class="card kost-card shadow">

            <img src="images/${kamar.foto}" class="card-img-top">

            <div class="card-body">
              <h5 class="card-title">${kamar.tipe}</h5>
              <h6 class="harga">Rp ${kamar.harga.toLocaleString()}</h6>

              <button class="btn btn-outline-primary btn-detail"
                data-id="${index}">
                Lihat Detail
              </button>
            </div>

          </div>
        </div>
      `;
    });

    $("#kost-list").html(kamarHTML);

    // PEMILIK
    $("#owner").html(`
      <strong>${data.pemilik.nama}</strong><br>
      📞 ${data.pemilik.telepon}<br>
      📷 ${data.pemilik.instagram}
    `);

    // WHATSAPP
    $("#waBtn").attr(
      "href",
      `https://wa.me/${data.pemilik.telepon}?text=Saya tertarik dengan TS Kost`,
    );

    $(document).on("click", ".btn-detail", function () {
      let id = $(this).data("id");
      localStorage.setItem("kamarId", id);
      window.location.href = "detail.html";
    });

    // toggle navbar mobile
    $(document).on("click", ".navbar-toggler", function () {
      console.log("Tombol burger diklik!");
    });
  });
});
