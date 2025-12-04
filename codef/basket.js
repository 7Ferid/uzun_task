let basket = JSON.parse(localStorage.getItem("basket")) || [];

function renderBasket() {
    const container = document.getElementById("basketList");
    container.innerHTML = "";

    // Basketdə olan məhsulların ümumi qiymətini hesablamaq
    let total = 0;

    if (basket.length === 0) {
        container.innerHTML = "<p>Səbət boşdur!</p>";
    }

    basket.forEach(item => {
        container.innerHTML += `
            <div class="product-card">
                <img class="product-img" src="${item.image}" alt="${item.title}">
                <h3>${item.title}</h3>
                <p>Price: ${item.price} ₼</p>
                <p>Quantity: ${item.count}</p>
                <p>Total: ${item.price * item.count} ₼</p>
            </div>
        `;
        total += item.count * item.price;
    });

    // Ümumi qiyməti göstərmək
    document.getElementById("basketTotal").innerText = total;
}

renderBasket();
