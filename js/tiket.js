$(document).ready(function () {
    // Menampilkan modal pembelian tiket saat tombol "Beli Tiket" diklik
    $(".btn-primary").click(function () {
        $("#pembelianModal").modal("show"); // Menampilkan modal
    });

    // Event ketika form Pembelian Tiket disubmit
    $("#pembelianForm").on("submit", function (event) {
        // Validasi form
        let nama = $("#nama").val();
        let jenisKelamin = $("#jenisKelamin").val();
        let domisili = $("#domisili").val();

        if (!nama || !jenisKelamin || !domisili) {
            alert("Semua kolom harus diisi!");
            event.preventDefault(); // Cegah pengiriman form
        } else {
            alert("Terima kasih! Pembelian tiket Anda sedang diproses.");
            $("#pembelianModal").modal("hide"); // Menutup modal
        }
    });
});

// Pilihan tiket
$(document).ready(function () {
    // Menampilkan form pembelian saat tombol "Beli Tiket" diklik
    $("#beliTiketBtn").click(function () {
        $("#formPembelianContainer").show(); // Menampilkan form pembelian
    });

    // Menangani perubahan pilihan jenis tiket dan hari
    $("#jenisTiket, #hari").change(function () {
        let jenisTiket = $("#jenisTiket").val();
        let hari = $("#hari").val();
        let harga = 0;

        // Cek harga berdasarkan jenis tiket dan hari
        if (jenisTiket === "Ancol-Regular") {
            if (hari === "weekday") {
                harga = 35000;
            } else if (hari === "weekend") {
                harga = 35000;
            }
        } else if (jenisTiket === "Dufan-Regular") {
            if (hari === "weekday") {
                harga = 275000;
            } else if (hari === "weekend") {
                harga = 400000;
            }
        } else if (jenisTiket === "Seaworld-Regular") {
            if (hari === "weekday") {
                harga = 120000;
            } else if (hari === "weekend") {
                harga = 165000;
            }
        } else if (jenisTiket === "Samudra-Ancol") {
            if (hari === "weekday") {
                harga = 110000;
            } else if (hari === "weekend") {
                harga = 140000;
            }
        } else if (jenisTiket === "Atlantis-Ancol") {
            if (hari === "weekday") {
                harga = 110000;
            } else if (hari === "weekend") {
                harga = 140000;
            }
        } 

        if (jenisTiket === "Ancol-Annual") {
            harga = 200000; // Harga sama untuk weekday dan weekend
        } else if (jenisTiket === "Dufan-Annual") {
            harga = (hari === "weekday" || hari === "weekend") ? 500000 : 0; // Harga untuk weekday dan weekend sama
        } else if (jenisTiket === "Seaworld-Annual") {
            harga = (hari === "weekday" || hari === "weekend") ? 200000 : 0; // Harga untuk weekday dan weekend sama
        } else if (jenisTiket === "Samudra-Annual") {
            harga = (hari === "weekday" || hari === "weekend") ? 200000 : 0; // Harga untuk weekday dan weekend sama
        } else if (jenisTiket === "Atlantis-Annual") {
            harga = (hari === "weekday" || hari === "weekend") ? 200000 : 0; // Harga untuk weekday dan weekend sama
        }
        
        // Update harga tiket di form
        if (harga > 0) {
            $("#hargaTiket").val("Rp " + harga.toLocaleString());
        } else {
            $("#hargaTiket").val("");
        }
    });

    // Event ketika form Pembelian Tiket disubmit
    $("#pembelianForm").on("submit", function (event) {
        // Validasi form
        let nama = $("#nama").val();
        let jenisKelamin = $("#jenisKelamin").val();
        let domisili = $("#domisili").val();
        let jenisTiket = $("#jenisTiket").val();
        let hari = $("#hari").val();
        let harga = $("#hargaTiket").val();

        if (!nama || !jenisKelamin || !domisili || !jenisTiket || !hari || !harga) {
            alert("Semua kolom harus diisi!");
            event.preventDefault(); // Cegah pengiriman form
        } else {
            alert("Terima kasih! Pembelian tiket Anda sedang diproses.");
        }
    });
});