$(document).ready(function () {
  $.getJSON("data/kost.json", function (data) {
    let roomHTML = "";

    data.kamar.forEach((kamar, index) => {
      let hargaFormatted = new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
      }).format(kamar.harga);

      // Cocokkan dengan JSON (Standar tanpa 'd')
      let desc = "";
      if (kamar.tipe === "Deluxe") {
        desc = "Kamar luas dengan fasilitas paling lengkap.";
      } else if (kamar.tipe === "Medium") {
        desc = "Kamar sejuk dengan biaya terjangkau.";
      } else {
        desc = "Kamar ringkas untuk tinggal nyaman dengan biaya hemat.";
      }

      roomHTML += `
        <div class="col-md-4 mb-4 animate-fade">
            <div class="card h-100 border-0 shadow-sm" style="border-radius: 15px; overflow: hidden;">
                <img src="images/${kamar.foto}" class="card-img-top" style="height: 250px; object-fit: cover;">
                <div class="card-body p-4">
                    <span class="badge mb-2" style="background-color: var(--primary-light); color: var(--primary); font-weight: 700;">
                        ${kamar.tipe}
                    </span>
                    <h4 class="fw-bold text-dark mb-2">Kamar ${kamar.tipe}</h4>
                    <p class="text-muted small mb-4">${desc}</p>
                    
                    <h5 class="fw-bold text-primary mb-4">${hargaFormatted}<span class="text-muted fs-6 fw-normal">/bulan</span> - ${kamar.ukuran} m</h5>
                    
                    <a href="#" class="btn btn-detail w-100 py-2 fw-bold" data-id="${index}" style="color: var(--primary); cursor: pointer; text-decoration: none; font-weight: bold;">
                        Lihat detail
                    </a>
                </div>
            </div>
        </div>`;
    });

    $("#room-container").html(roomHTML);
  });

  // Event Listener Klik
  $(document).on("click", ".btn-detail", function (e) {
    e.preventDefault();
    let id = $(this).attr("data-id");
    localStorage.setItem("kamarId", id);
    window.location.href = "detail.html";
  });
});
