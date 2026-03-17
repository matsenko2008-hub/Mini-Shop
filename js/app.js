const productsData = [
    { id: 1, title: "Навушники", price: 2500, img: "https://random-d.uk/api/v2/64.jpg" },
    { id: 2, title: "Мишка", price: 1500, img: "https://random-d.uk/api/v2/30.jpg" },
    { id: 3, title: "Клавіатура", price: 4500, img: "https://random-d.uk/api/v2/14.jpg" },
    { id: 4, title: "Монітор", price: 9500, img: "https://random-d.uk/api/v2/randomimg" },
];

const productsContainer = document.getElementById("products");
const cartList = document.getElementById("cart-list");
const cartCount = document.getElementById("cart-count");
const totalPriceEl = document.getElementById("total-price");
const priceFilter = document.getElementById("price-filter");
const sortSelect = document.getElementById("sort");

let cart = [];

function renderProducts() {
    let filtered = [...productsData];

    const maxPrice = priceFilter.value;
    if (maxPrice) {
        filtered = filtered.filter(p => p.price <= maxPrice);
    }

    if (sortSelect.value === "asc") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sortSelect.value === "desc") {
        filtered.sort((a, b) => b.price - a.price);
    }

    productsContainer.innerHTML = "";

    filtered.forEach(product => {
        const div = document.createElement("div");
        div.className = "product";

        div.innerHTML = `
        <img src="${product.img}" alt="${product.title}">
        <h3>${product.title}</h3>
        <p>${product.price}</p>
        <button data-id="${product.id}">В кошик</button>
        `;

        productsContainer.appendChild(div);
    });
}

productsContainer.addEventListener("click", e => {
    if (e.target.tagName === "BUTTON") {
        const id = +e.target.dataset.id;
        const product = productsData.find(p => p.id === id);
        cart.push(product);
        updateCart();
    }
}
);

function updateCart() {
    cartList.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) =>{
        total += item.price

        const li = document.createElement("li");
        li.innerHTML = `
            ${ item.title }
        <span>
            ${ item.price}UAH
            <button class = "remove-btn" data-index ="${index}">✖️</button>
        </span>
        `;
        cartList.appendChild(li);
    });

    cartCount.textContent = cart.length;
    totalPriceEl.textContent = total;

}

cartList.addEventListener("click", e => {
    if (e.target.classList.contains("remove-btn")) {
        cart.splice(e.target.dataset.index, 1);
        updateCart();
    }
});

priceFilter.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);

renderProducts();
