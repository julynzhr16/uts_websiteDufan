$(document).ready(function () {
    // Aktifkan dropdown di navbar
    $(".dropdown-toggle").click(function () {
        $(this).next(".dropdown-menu").toggleClass("show");
    });

    // Tutup dropdown jika klik di luar
    $(document).click(function (event) {
        if (!$(event.target).closest(".dropdown").length) {
            $(".dropdown-menu").removeClass("show");
        }
    });
});