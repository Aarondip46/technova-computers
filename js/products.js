
// ==================================
// TECHNOVA COMPUTERS
// Product catalogue and shopping cart
// ==================================

// Sample product information

const products = [

    {
        id: 1,
        name: "Nova Study 14",
        category: "Laptops",
        price: 899,
        spec: "14-inch display | 16 GB RAM | 512 GB SSD",
        description: "A portable laptop designed for students and everyday productivity.",
        image: "laptop-study.jpg"
    },

    {
        id: 2,
        name: "Nova Pro 15",
        category: "Laptops",
        price: 1299,
        spec: "15-inch display | 16 GB RAM | 1 TB SSD",
        description: "A versatile laptop designed for professional work and multitasking.",
        image: "laptop-pro.jpg"
    },

    {
        id: 3,
        name: "Nova Gaming PC",
        category: "Desktops",
        price: 1499,
        spec: "16 GB RAM | 1 TB SSD | Dedicated graphics",
        description: "A desktop computer designed for gaming and entertainment.",
        image: "gaming-pc.jpg"
    },

    {
        id: 4,
        name: "Nova Creator X",
        category: "Desktops",
        price: 2199,
        spec: "32 GB RAM | 2 TB SSD",
        description: "A high-performance desktop for creative work and demanding applications.",
        image: "creator-pc.jpg"
    },

    {
        id: 5,
        name: "Nova View 24",
        category: "Monitors",
        price: 199,
        spec: "24-inch Full HD display",
        description: "A practical display for office work, study and entertainment.",
        image: "monitor-24.jpg"
    },

    {
        id: 6,
        name: "Nova View 27",
        category: "Monitors",
        price: 349,
        spec: "27-inch QHD display",
        description: "A larger monitor for productive workspaces and gaming.",
        image: "monitor-27.jpg"
    },

    {
        id: 7,
        name: "Nova Mechanical Keyboard",
        category: "Accessories",
        price: 89,
        spec: "Compact mechanical keyboard",
        description: "A comfortable keyboard for typing, gaming and everyday use.",
        image: "keyboard.jpg"
    },

    {
        id: 8,
        name: "Nova Wireless Mouse",
        category: "Accessories",
        price: 49,
        spec: "Wireless connection | Ergonomic design",
        description: "A lightweight wireless mouse for everyday computing.",
        image: "mouse.jpg"
    },

    {
        id: 9,
        name: "Nova SSD 1TB",
        category: "Components",
        price: 119,
        spec: "1 TB internal solid-state drive",
        description: "A storage upgrade for compatible desktop and laptop computers.",
        image: "ssd.jpg"
    },

    {
        id: 10,
        name: "Nova Memory 32GB",
        category: "Components",
        price: 149,
        spec: "32 GB DDR4 memory kit",
        description: "A memory upgrade for compatible desktop systems.",
        image: "components.jpg"
    },

    {
        id: 11,
        name: "Nova Gaming Headset",
        category: "Accessories",
        price: 79,
        spec: "Over-ear headset | Adjustable microphone",
        description: "A headset for gaming, communication and entertainment.",
        image: "headset.jpg"
    },

    {
        id: 12,
        name: "Nova Work 13",
        category: "Laptops",
        price: 749,
        spec: "13-inch display | 8 GB RAM | 256 GB SSD",
        description: "A lightweight laptop suitable for basic work and study.",
        image: "laptop-work.jpg"
    }

];

// Shopping cart stored in browser memory

let cart = [];
let selectedProduct = null;

// Convert prices into Australian currency

function formatPrice(price) {

    return new Intl.NumberFormat("en-AU", {
        style: "currency",
        currency: "AUD"
    }).format(price);

}

// Get HTML elements

const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("product-search");
const categoryFilter = document.getElementById("category-filter");
const priceSort = document.getElementById("price-sort");

const productDialog = document.getElementById("product-dialog");
const cartItems = document.getElementById("cart-items");
const cartStatus = document.getElementById("cart-status");


// ==================================
// Display and filter products
// ==================================

function displayProducts() {

    let searchText = searchInput.value.toLowerCase().trim();

    let category = categoryFilter.value;

    let filteredProducts = products.filter(function (product) {

        let matchesSearch = (
            product.name + " " +
            product.category + " " +
            product.spec
        ).toLowerCase().includes(searchText);

        let matchesCategory =
            category === "all" ||
            product.category === category;

        return matchesSearch && matchesCategory;

    });

    // Sort by price

    if (priceSort.value === "low") {

        filteredProducts.sort(function (a, b) {
            return a.price - b.price;
        });

    } else if (priceSort.value === "high") {

        filteredProducts.sort(function (a, b) {
            return b.price - a.price;
        });

    }

    document.getElementById("product-count").textContent =
        filteredProducts.length + " products found";

    productGrid.innerHTML = "";

    // No matching results

    if (filteredProducts.length === 0) {

        productGrid.textContent =
            "No products found. Try a different search.";

        return;

    }

    // Generate product cards

    filteredProducts.forEach(function (product) {

        let card = document.createElement("article");

        card.className = "card";

        // Images will be added in a later development stage

        let visual = product.image
            ? `<img src="images/${product.image}"
                    alt="Illustrative image of ${product.name}"
                    loading="lazy">`
            : `<div class="product-image-placeholder">
                    Product image to be added
               </div>`;

        card.innerHTML = `

            ${visual}

            <p class="product-category">
                ${product.category}
            </p>

            <h3>${product.name}</h3>

            <p class="product-spec">${product.spec}</p>

            <p class="price">${formatPrice(product.price)}</p>

            <button type="button"
                    class="button primary"
                    data-add="${product.id}"
                    aria-label="Add ${product.name} to cart">
                Add to Cart
            </button>

            <button type="button"
                    class="button secondary"
                    data-details="${product.id}"
                    aria-label="View details for ${product.name}">
                Details
            </button>

        `;

        productGrid.appendChild(card);

    });

}


// ==================================
// Add products to shopping cart
// ==================================

function addToCart(productId) {

    let product = products.find(function (item) {
        return item.id === productId;
    });

    if (!product) {
        return;
    }

    let existingItem = cart.find(function (item) {
        return item.id === productId;
    });

    if (existingItem) {

        existingItem.quantity += 1;

    } else {

        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });

    }

    updateCart();

    cartStatus.textContent =
        product.name + " added to your cart.";

}


// ==================================
// Update shopping cart
// ==================================

function updateCart() {

    let total = 0;
    let totalItems = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

    }

    cart.forEach(function (item) {

        let subtotal = item.price * item.quantity;

        total += subtotal;
        totalItems += item.quantity;

        let cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `

            <h3>${item.name}</h3>

            <p>${formatPrice(subtotal)}</p>

            <div class="cart-controls">

                <button type="button"
                        class="quantity-button"
                        data-action="decrease"
                        data-id="${item.id}"
                        aria-label="Decrease quantity of ${item.name}">
                    -
                </button>

                <span>${item.quantity}</span>

                <button type="button"
                        class="quantity-button"
                        data-action="increase"
                        data-id="${item.id}"
                        aria-label="Increase quantity of ${item.name}">
                    +
                </button>

                <button type="button"
                        class="remove-button"
                        data-action="remove"
                        data-id="${item.id}"
                        aria-label="Remove ${item.name}">
                    Remove
                </button>

            </div>

        `;

        cartItems.appendChild(cartItem);

    });

    document.getElementById("cart-total").textContent =
        formatPrice(total);

    document.getElementById("cart-count").textContent =
        totalItems + (totalItems === 1 ? " item" : " items");

    document.getElementById("checkout-button").disabled =
        cart.length === 0;

    document.getElementById("clear-cart").disabled =
        cart.length === 0;

}


// ==================================
// Change cart quantity
// ==================================

cartItems.addEventListener("click", function (event) {

    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const productId = Number(button.dataset.id);
    const action = button.dataset.action;

    const item = cart.find(function (product) {
        return product.id === productId;
    });

    if (!item) {
        return;
    }

    if (action === "increase") {

        item.quantity += 1;

    } else if (action === "decrease") {

        item.quantity -= 1;

    }

    if (action === "remove" || item.quantity === 0) {

        cart = cart.filter(function (product) {
            return product.id !== productId;
        });

    }

    updateCart();

    cartStatus.textContent = "Shopping cart updated.";

    // Restore keyboard focus

    const replacement = cartItems.querySelector(
        `[data-action="${action}"][data-id="${productId}"]`
    );

    if (replacement) {
        replacement.focus();
    } else {
        searchInput.focus();
    }

});


// ==================================
// Product details popup
// ==================================

function showDetails(productId) {

    selectedProduct = products.find(function (product) {
        return product.id === productId;
    });

    document.getElementById("detail-name").textContent =
        selectedProduct.name;

    document.getElementById("detail-spec").textContent =
        selectedProduct.spec;

    document.getElementById("detail-description").textContent =
        selectedProduct.description;

    document.getElementById("detail-price").textContent =
        formatPrice(selectedProduct.price);

    const detailVisual = document.getElementById("detail-visual");

    if (selectedProduct.image) {

        detailVisual.innerHTML = `
            <img src="images/${selectedProduct.image}"
                 alt="Illustrative image of ${selectedProduct.name}">
        `;

    } else {

        detailVisual.textContent = "Product image to be added";

    }

    productDialog.showModal();

}


// ==================================
// Product button events
// ==================================

productGrid.addEventListener("click", function (event) {

    let button = event.target.closest("button");

    if (!button) {
        return;
    }

    if (button.dataset.add) {

        addToCart(Number(button.dataset.add));

    }

    if (button.dataset.details) {

        showDetails(Number(button.dataset.details));

    }

});

document.getElementById("close-dialog")
    .addEventListener("click", function () {

        productDialog.close();

    });

document.getElementById("detail-add")
    .addEventListener("click", function () {

        if (selectedProduct) {

            addToCart(selectedProduct.id);

            productDialog.close();

        }

    });


// ==================================
// Search, sorting and filters
// ==================================

searchInput.addEventListener("input", displayProducts);

categoryFilter.addEventListener("change", displayProducts);

priceSort.addEventListener("change", displayProducts);

document.getElementById("reset-filters")
    .addEventListener("click", function () {

        searchInput.value = "";

        categoryFilter.value = "all";

        priceSort.value = "featured";

        displayProducts();

        searchInput.focus();

    });


// Clear shopping cart

document.getElementById("clear-cart")
    .addEventListener("click", function () {

        cart = [];

        updateCart();

        cartStatus.textContent = "Shopping cart cleared.";

        searchInput.focus();

    });


// Demonstration checkout

document.getElementById("checkout-button")
    .addEventListener("click", function () {

        cartStatus.textContent =
            "Checkout demonstration successful. No payment was taken and no order was submitted.";

    });


// Apply category selected from homepage

const urlParameters = new URLSearchParams(window.location.search);

const selectedCategory = urlParameters.get("category");

const availableCategories = Array.from(categoryFilter.options)
    .map(function (option) {
        return option.value;
    });

if (availableCategories.includes(selectedCategory)) {

    categoryFilter.value = selectedCategory;

}


// Initial website display

displayProducts();

updateCart();
