console.log("Wishlist JS Loaded");
// =============================
// Wishlist
// =============================

// Get wishlist container
const wishlistItems = document.getElementById("wishlistItems");

// Get wishlist from Local Storage
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

// =============================
// Display Wishlist
// =============================

function displayWishlist() {

    // If wishlist is empty
    if (wishlist.length === 0) {

        wishlistItems.innerHTML = `
            <div style="text-align:center; padding:50px;">
                <h2>Your Wishlist is Empty ❤️</h2>

                <a href="products.html" class="cart-btn">
                    Continue Shopping
                </a>
            </div>
        `;

        return;
    }

    wishlistItems.innerHTML = "";

    wishlist.forEach(product => {

        wishlistItems.innerHTML += `

        <div class="cart-card">

            <img src="${product.image}" alt="${product.name}">

            <div class="cart-info">

                <h2>${product.name}</h2>

                <p><strong>Category:</strong> ${product.category}</p>

                <h3>₹${product.price}</h3>

                <button class="cart-btn" onclick="moveToCart(${product.id})">
                    Add to Cart
                </button>

                <button class="remove-btn" onclick="removeWishlist(${product.id})">
                    Remove
                </button>

            </div>

        </div>

        `;

    });

}

// =============================
// Remove from Wishlist
// =============================

function removeWishlist(id) {

    wishlist = wishlist.filter(product => product.id !== id);

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    displayWishlist();

}

// =============================
// Move to Cart
// =============================

function moveToCart(id) {

    const product = wishlist.find(item => item.id === id);

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find(item => item.id === id);

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(product.name + " added to cart!");

}

// =============================
// Load Wishlist
// =============================

document.addEventListener("DOMContentLoaded", function () {
    console.log("Wishlist Array:", wishlist);

displayWishlist();
});