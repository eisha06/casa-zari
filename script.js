const buttons = document.querySelectorAll(".filters button");
const products = document.querySelectorAll(".product-card");

buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        const category = button.dataset.filter;

        products.forEach(function (product) {
            product.hidden = category !== "all" &&
                product.dataset.category !== category;
        });

        buttons.forEach(function (item) {
            item.setAttribute("aria-pressed", item === button);
        });
    });
});
const galleryItems = document.querySelectorAll(".lookbook-item");
const photoDialog = document.querySelector("#photo-dialog");
const largePhoto = document.querySelector("#large-photo");

galleryItems.forEach(function (item) {
    item.addEventListener("click", function () {
        const thumbnail = item.querySelector("img");

        largePhoto.src = thumbnail.src;
        largePhoto.alt = thumbnail.alt;

        photoDialog.showModal();
    });
});
const reviews = [
    "A beautiful balance between tradition and modern elegance.",
    "Indian craftsmanship with a refreshingly contemporary identity.",
    "Timeless pieces that feel both luxurious and personal."
];

let reviewIndex = 0;

const reviewText = document.querySelector("#review-text");
const nextReview = document.querySelector("#next-review");
const prevReview = document.querySelector("#prev-review");

if (reviewText && nextReview && prevReview) {

    nextReview.addEventListener("click", function () {
        reviewIndex = (reviewIndex + 1) % reviews.length;
        reviewText.textContent = reviews[reviewIndex];
    });

    prevReview.addEventListener("click", function () {
        reviewIndex = (reviewIndex - 1 + reviews.length) % reviews.length;
        reviewText.textContent = reviews[reviewIndex];
    });

}
const contactForm = document.querySelector("#contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        document.querySelector("#form-status").textContent =
            "Thank you! Your message passed validation. This is a demonstration only.";

        contactForm.reset();

    });

}
// Homepage automatic fashion catalogue

const catalogue = document.querySelector("#catalogue-track");

if (catalogue) {

    const catalogueSlides = catalogue.querySelectorAll(".catalogue-slide");
    const pauseButton = document.querySelector("#catalogue-pause");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let isPlaying = !reducedMotion.matches;

    pauseButton.textContent = isPlaying ? "Pause" : "Play";

    function moveCatalogue(direction) {

        if (catalogueSlides.length <= 3) return;

        const step = catalogueSlides[1].offsetLeft -
                     catalogueSlides[0].offsetLeft;

        const current = Math.round(catalogue.scrollLeft / step);

        const last = catalogueSlides.length - 3;

        let next = current + direction;

        if (next > last) next = 0;
        if (next < 0) next = last;

        catalogue.scrollTo({
            left: next * step,
            behavior: reducedMotion.matches ? "auto" : "smooth"
        });
    }

    document.querySelector("#catalogue-next")
        .addEventListener("click", function () {
            moveCatalogue(1);
        });

    document.querySelector("#catalogue-prev")
        .addEventListener("click", function () {
            moveCatalogue(-1);
        });

    pauseButton.addEventListener("click", function () {
        isPlaying = !isPlaying;

        pauseButton.textContent = isPlaying ? "Pause" : "Play";
    });

    setInterval(function () {

        if (isPlaying &&
            !document.hidden &&
            !catalogue.matches(":focus-within") &&
            !(window.matchMedia("(hover: hover)").matches &&
              catalogue.matches(":hover"))) {

            moveCatalogue(1);
        }

    }, 2500);
}