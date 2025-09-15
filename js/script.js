$(document).ready(function(){
    $(".nav-link").hover(function(){
        $(this).css("color", "blue");
    }, function(){
        $(this).css("color", "");
    });

    // Efek interaktif tambahan
    $(".hero-section").fadeIn(2000);
    $(".content-section").hide().fadeIn(1500);
});