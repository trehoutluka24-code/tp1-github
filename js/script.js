document.addEventListener('DOMContentLoaded', function() {
    let slideIndex = 1;
    let slides = document.getElementsByClassName("slide");
    let dots = document.getElementsByClassName("dot");

    if (!slides || slides.length === 0) return;

    showSlides(slideIndex);

    // Contrôle suivant/précédent
    function plusSlides(n) {
        showSlides(slideIndex += n);
    }

    // Contrôle des points (dots)
    function currentSlide(n) {
        showSlides(slideIndex = n);
    }

    function showSlides(n) {
        let i;

        if (n > slides.length) { slideIndex = 1; }
        if (n < 1) { slideIndex = slides.length; }

        for (i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }

        for (i = 0; i < dots.length; i++) {
            dots[i].className = dots[i].className.replace(" active", "");
        }

        slides[slideIndex - 1].style.display = "block";
        if (dots.length >= slideIndex) dots[slideIndex - 1].className += " active";
    }

    for (let i = 0; i < dots.length; i++) {
        dots[i].addEventListener("click", function() {
            currentSlide(i + 1);
        });
    }

    const prev = document.getElementById("prev");
    const next = document.getElementById("next");
    if (prev) prev.addEventListener("click", function() { plusSlides(-1); });
    if (next) next.addEventListener("click", function() { plusSlides(1); });
});