
// PRODUCT DETAILS

const products = [
    {
        id: 1,
        name: "Fresh Milk",
        category: "Dairy",
        price: 35,
        image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/b91b3590-34ae-4f9b-a53a-6951452fb937.png"
    },
    {
        id: 2,
        name: "Fresh Apples",
        category: "Fruits",
        price: 120,
        image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400"
    },
    {
        id: 3,
        name: "Bananas",
        category: "Fruits",
        price: 50,
        image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400"
    },
    {
        id: 4,
        name: "Fresh Oranges",
        category: "Fruits",
        price: 80,
        image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=400"
    },
    {
        id: 5,
        name: "Fresh Carrots",
        category: "Vegetables",
        price: 40,
        image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=400"
    },
    {
        id: 6,
        name: "Tomatoes",
        category: "Vegetables",
        price: 30,
        image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400"
    },
    {
        id: 7,
        name: "Potatoes",
        category: "Vegetables",
        price: 35,
        image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400"
    },
    {
        id: 8,
        name: "Fresh Bread",
        category: "Bakery",
        price: 45,
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400"
    },
    {
        id: 9,
        name: "Biscuits",
        category: "Snacks",
        price: 25,
        image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400"
    },
    {
        id: 10,
        name: "Fruit Juice",
        category: "Beverages",
        price: 60,
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400"
    },
    {
        id: 11,
        name: "Cheese",
        category: "Dairy",
        price: 90,
        image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400"
    },
    {
        id: 12,
        name: "Green Vegetables",
        category: "Vegetables",
        price: 55,
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400"
    }
];

// SHOPPING CART

let cart = [];

let selectedCategory = "All";

// DISPLAY PAGES

function showPage(pageName) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.add("hidden");
    });

    document.getElementById(pageName).classList.remove("hidden");

    if (pageName === "cart") {
        renderCart();
    }

    window.scrollTo(0, 0);
}

// DISPLAY PRODUCTS

function displayProducts(items) {

    const productList = document.getElementById("product-list");

    productList.innerHTML = "";

    if (items.length === 0) {
        productList.innerHTML = "<h3>No products found.</h3>";
        return;
    }

    items.forEach(product => {

        productList.innerHTML += `
            <div class="product-card">

                <img src="${product.image}"
                     alt="${product.name}"
                     onerror="this.src='https://placehold.co/300x200?text=Product'">

                <h3>${product.name}</h3>

                <p>Category: ${product.category}</p>

                <p class="price">₹${product.price}</p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

            </div>
        `;
    });
}

// CATEGORY FILTER

function filterCategory(category) {

    selectedCategory = category;

    showPage("products");

    if (category === "All") {
        displayProducts(products);
    } else {
        const filteredProducts = products.filter(product =>
            product.category === category
        );

        displayProducts(filteredProducts);
    }

    document.getElementById("search").value = "";
}

// SEARCH PRODUCTS

function searchProducts() {

    const searchValue = document
        .getElementById("search")
        .value.toLowerCase();

    const filteredProducts = products.filter(product => {

        const matchesName = product.name
            .toLowerCase()
            .includes(searchValue);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesName && matchesCategory;
    });

    displayProducts(filteredProducts);
}

// ADD TO CART

function addToCart(productId) {

    const product = products.find(item =>
        item.id === productId
    );

    const existingItem = cart.find(item =>
        item.id === productId
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCartCount();

    showToast(product.name + " added to cart!");

}

// UPDATE CART COUNT

function updateCartCount() {

    const count = cart.reduce((total, item) =>
        total + item.quantity, 0
    );

    document.getElementById("cart-count").textContent = count;
}

// DISPLAY CART

function renderCart() {

    const cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

    }

    cart.forEach(item => {

        cartItems.innerHTML += `

            <div class="cart-item">

                <img src="${item.image}" alt="${item.name}"
                     onerror="this.src='https://placehold.co/100x100?text=Product'">

                <div class="cart-item-info">
                    <h3>${item.name}</h3>
                    <p>₹${item.price}</p>
                </div>

                <div class="quantity-controls">

                    <button onclick="changeQuantity(${item.id}, -1)">
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>

                </div>

                <button class="remove-btn"
                    onclick="removeItem(${item.id})">
                    Remove
                </button>

            </div>
        `;
    });

    calculateTotal();
}

// CHANGE QUANTITY

function changeQuantity(productId, amount) {

    const item = cart.find(product =>
        product.id === productId
    );

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(productId);
        return;
    }

    renderCart();
    updateCartCount();
}

// REMOVE PRODUCT

function removeItem(productId) {

    cart = cart.filter(item =>
        item.id !== productId
    );

    renderCart();
    updateCartCount();

    showToast("Product removed from cart");
}

// CALCULATE TOTAL

function calculateTotal() {

    const subtotal = cart.reduce((total, item) =>
        total + item.price * item.quantity, 0
    );

    const delivery = subtotal > 0 ? 30 : 0;

    const total = subtotal + delivery;

    document.getElementById("subtotal").textContent =
        "₹" + subtotal;

    document.getElementById("delivery").textContent =
        "₹" + delivery;

    document.getElementById("total").textContent =
        "₹" + total;
}

// CHECKOUT

function checkout() {

    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    alert("Thank you! Your order has been placed successfully.");

    cart = [];

    updateCartCount();

    renderCart();
}

// TOAST MESSAGE

function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;

    toast.style.display = "block";

    setTimeout(() => {
        toast.style.display = "none";
    }, 2500);
}

// LOGIN FORM

document.getElementById("login-form")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        alert("Login form submitted successfully!");

        this.reset();
    });

// CONTACT FORM

document.getElementById("contact-form")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        alert("Thank you! Your message has been submitted.");

        this.reset();
    });

// INITIALIZE WEBSITE

displayProducts(products);

updateCartCount();

