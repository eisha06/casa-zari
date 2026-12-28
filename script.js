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