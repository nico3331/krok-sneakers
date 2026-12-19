let cart = document.querySelector(".cart-wrapper");
let timer;
let message = document.querySelector("#message");

function toggleCartStatus() {
    document.querySelector("#empty").hidden = cart.children.length > 0;
    document.querySelector("#order").hidden = cart.children.length == 0;
}

function updateCart() {
    let total = 0;
    let amount = 0;

    for (let item of cart.children) {
        let count = Number(item.querySelector(".counter span").textContent);
        let sum = count * Number(item.dataset.price);
        item.querySelector(".sum").textContent = sum + " грн";
        total += sum;
        amount += count;
    }

    document.querySelector("#total").textContent = total + " грн";
    document.querySelector("#amount").textContent = amount;
    toggleCartStatus();
}

window.addEventListener("click", function(event) {
    let button = event.target;

    if (button.classList.contains("remove")) {
        button.closest(".item").remove();
        updateCart();
    }

    if (!button.hasAttribute("data-cart")) return;

    let card = button.closest(".card");
    let number = card.querySelector(".counter span");
    let productInfo = {
        name: card.querySelector("h3").textContent,
        image: card.querySelector("img").getAttribute("src"),
        price: card.querySelector(".price").textContent,
        size: card.querySelector("select").value,
        count: Number(number.textContent)
    };

    number.textContent = 1;
    message.textContent = "Додано: " + productInfo.name;
    clearTimeout(timer);
    timer = setTimeout(function() {
        message.textContent = "";
    }, 1800);

    for (let item of cart.children) {
        if (item.dataset.name == productInfo.name && item.dataset.size == productInfo.size) {
            let count = item.querySelector(".counter span");
            count.textContent = Number(count.textContent) + productInfo.count;
            updateCart();
            return;
        }
    }

    let cartItemHTML = `
        <div class="item" data-name="${productInfo.name}" data-size="${productInfo.size}"
             data-price="${productInfo.price}">
            <div class="row">
                <img src="${productInfo.image}" alt="">
                <p><b>${productInfo.name}</b><br>
                Розмір ${productInfo.size} · ${productInfo.price} грн</p>
                <button class="remove" aria-label="Видалити товар">×</button>
            </div>
            <div class="row">
                <div class="counter">
                    <button data-minus aria-label="Зменшити">−</button>
                    <span>${productInfo.count}</span>
                    <button data-plus aria-label="Збільшити">+</button>
                </div>
                <b class="sum"></b>
            </div>
        </div>`;
    cart.insertAdjacentHTML("beforeend", cartItemHTML);
    updateCart();
});

document.querySelector("#checkout").onclick = function() {
    let total = document.querySelector("#total").textContent;
    if (confirm("Оформити тестове замовлення на " + total + "?")) {
        clearTimeout(timer);
        cart.innerHTML = "";
        updateCart();
        message.textContent = "Тестове замовлення оформлено. Сума: " + total;
    }
};
