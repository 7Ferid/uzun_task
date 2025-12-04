let products = [];

// Məhsulları API-dən alırıq
fetch("https://fakestoreapi.com/products")
  .then(res => res.json())
  .then(data => {
    products = data;
    renderProducts(products);
  })
  .catch(err => console.log("Xəta:", err));

let basket = JSON.parse(localStorage.getItem("basket")) || [];
let wish = JSON.parse(localStorage.getItem("like")) || []; // Like listini localStorage-dan oxuyuruq

// Məhsulları render etmə funksiyası
function renderProducts(list) {
    const container = document.getElementById("productList");
    container.innerHTML = "";

    list.forEach(p => {
        container.innerHTML += `
        <div class="product-card">
            <img class="product-img" src="${p.image}">
            <h3>${p.title}</h3>
            <p>${p.price} ₼</p>
            <button onclick="addToBasket(${p.id})">Səbətə əlavə et</button>
            <button onclick="addToWish(${p.id})">Like</button>
        </div>`;
    });
}

// Like funksiyasını düzəldirik
function addToWish(id) {
    const p = products.find(item => item.id === id);
    if (!wish.includes(p)) {
        wish.push(p);
        localStorage.setItem("wish", JSON.stringify(wish)); // Wish listini localStorage-a saxlayırıq
    }
    document.getElementById("wishCount").innerText = wish.length;
}

// Səbətə məhsul əlavə etmək
function addToBasket(id) {
    let item = basket.find(x => x.id === id);
    if (item) item.count++;
    else {
        const p = products.find(x => x.id === id);
        basket.push({
            ...p,
            count: 1
        });
    }
    updateBasketCount();
    localStorage.setItem("basket", JSON.stringify(basket));
}

// Səbət sayını yeniləyirik
function updateBasketCount() {
    const total = basket.reduce((s, x) => s + x.count, 0);
    document.getElementById("basketCount").innerText = total;
}

basket.forEach(item => {
    if (item.count) {
        updateBasketCount();
    }
});
document.getElementById("searchInput").addEventListener("keyup", function () {
    const value = this.value.toLowerCase(); // Inputda yazılan mətni kiçik hərflərlə alırıq
    const filtered = products.filter(p => p.title.toLowerCase().includes(value)); // Məhsul adlarını yoxlayırıq
    renderProducts(filtered); // Filterlənmiş məhsulları göstəririk
});
