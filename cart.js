function updateCartCount(){

    const badge = document.getElementById("cartCount");

    if(!badge) return;

    const total = cart.reduce((sum,item)=>{

        return sum + item.quantity;

    },0);

    badge.textContent = total;

}
// =============================
// Get Cart Items from Local Storage
// =============================

const cartItems = document.getElementById("cartItems");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// =============================
// Display Cart Items
// =============================

function displayCart() {
updateSummary();
updateCartCount();
    // If cart is empty
    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div style="text-align:center; padding:50px;">
                <h2>Your Cart is Empty 🛒</h2>

                <a href="products.html" class="cart-btn">
                    Continue Shopping
                </a>
            </div>
        `;

        return;
    }

    cartItems.innerHTML = "";

    cart.forEach(product => {

        cartItems.innerHTML += `

        <div class="cart-card">

            <img src="${product.image}" alt="${product.name}">

            <div class="cart-info">

                <h2>${product.name}</h2>

                <p><strong>Category:</strong> ${product.category}</p>

                <h3>₹${product.price}</h3>

                <div class="quantity-box">

                    <button onclick="decreaseQuantity(${product.id})">−</button>

                    <span>${product.quantity}</span>

                    <button onclick="increaseQuantity(${product.id})">+</button>

                </div>

                <button class="remove-btn" onclick="removeItem(${product.id})">
                    <i class="fa-solid fa-trash"></i>
                    Remove
                </button>

            </div>

        </div>

        `;

    });

}

// =============================
// Increase Quantity
// =============================

function increaseQuantity(id) {

    const item = cart.find(product => product.id === id);

    if (item) {
        item.quantity++;
    }

    localStorage.setItem("cart", JSON.stringify(cart));
updateCartCount();
    displayCart();
updateSummary();

}

// =============================
// Decrease Quantity
// =============================

function decreaseQuantity(id) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    if (item.quantity > 1) {

        item.quantity--;

    } else {

        removeItem(id);
        return;

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
updateSummary();
updateCartCount();
}

// =============================
// Remove Product
// =============================

function removeItem(id) {

    cart = cart.filter(product => product.id !== id);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
updateSummary();
updateCartCount();
}
// =============================
// Order Summary
// =============================

function updateSummary(){

    let subtotal = 0;

    cart.forEach(product=>{

        subtotal += product.price * product.quantity;

    });

    let tax = subtotal * 0.05;

    let total = subtotal + tax;

    document.getElementById("subtotal").innerText =
    "₹" + subtotal;

    document.getElementById("tax").innerText =
    "₹" + tax.toFixed(2);

    document.getElementById("grandTotal").innerText =
    "₹" + total.toFixed(2);

}

// =============================
// Initial Load
// =============================

displayCart();
updateSummary();
updateCartCount();