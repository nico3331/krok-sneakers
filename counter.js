window.addEventListener("click", function(event) {
    let button = event.target;
    let counter = button.closest(".counter");
    if (!counter) return;

    let number = counter.querySelector("span");
    let count = Number(number.textContent);
    let item = button.closest(".item");

    if (button.hasAttribute("data-plus")) {
        number.textContent = count + 1;
    }

    if (button.hasAttribute("data-minus")) {
        if (count > 1) {
            number.textContent = count - 1;
        } else if (item) {
            item.remove();
        }
    }

    if (item) {
        updateCart();
    }
});
