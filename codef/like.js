let wish = JSON.parse(localStorage.getItem("wish")) || []; // Bəyənilənlər məhsulları

function renderWish() {
    const container = document.getElementById("likeList");
    container.innerHTML = "";

    // Wish (Bəyənilənlər) listinin göstərilməsi
    if (wish.length === 0) {
        container.innerHTML = "<p>Heç bir məhsul bəyənilməyib.</p>";
    }

    wish.forEach(item => {
        container.innerHTML += `
            <div class="product-card">
                <img class="product-img" src="${item.image}" alt="${item.title}">
                <h3>${item.title}</h3>
                <p>Price: ${item.price} ₼</p>
            </div>
        `;
    });
}

renderWish(); // Bəyənilənləri göstərmək üçün renderWish funksiyasını çağırırıq
