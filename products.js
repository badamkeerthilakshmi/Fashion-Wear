// =============================
// Product Data
// =============================

const products = [

{
    id:1,
    name:"Classic White T-Shirt",
    category:"Men",
    price:799,
    rating:"⭐⭐⭐⭐⭐",
    image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
},

{
    id:2,
    name:"Summer Dress",
    category:"Women",
    price:1499,
    rating:"⭐⭐⭐⭐☆",
    image:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600"
},

{
    id:3,
    name:"Blue Jeans",
    category:"Men",
    price:1999,
    rating:"⭐⭐⭐⭐⭐",
    image:"https://images.unsplash.com/photo-1542272604-787c3835535d?w=600"
},

{
    id:4,
    name:"Winter Jacket",
    category:"Women",
    price:2499,
    rating:"⭐⭐⭐⭐⭐",
    image:"https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600"
},

{
    id:5,
    name:"Kids Hoodie",
    category:"Kids",
    price:999,
    rating:"⭐⭐⭐⭐☆",
    image:"https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600"
},

{
    id:6,
    name:"Leather Handbag",
    category:"Accessories",
    price:1899,
    rating:"⭐⭐⭐⭐⭐",
    image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
}

];

// =============================
// Display Products
// =============================

const productGrid = document.getElementById("productGrid");

function displayProducts(items){

    productGrid.innerHTML="";

    items.forEach(product=>{

        productGrid.innerHTML += `

        <div class="product-card">

    <img src="${product.image}" alt="${product.name}">

    <div class="product-info">

        <h3>${product.name}</h3>

        <p>${product.category}</p>

        <div class="rating">${product.rating}</div>

        <p class="price">₹${product.price}</p>

        <div class="product-buttons">

    <button class="cart-btn"
    onclick="addToCart(${product.id})">

    Add to Cart

    </button>

    <button class="details-btn"
    onclick="viewProduct(${product.id})">

    View Details

    </button>

    <button class="wishlist-btn"
    onclick="addToWishlist(${product.id})">

    ❤️

    </button>

</div>

    </div>

</div>

        `;

    });

}

displayProducts(products);
// =============================
// Cart Count
// =============================

function updateCartCount(){

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const count = cart.reduce((total,item)=>{

        return total + item.quantity;

    },0);

    const badge = document.getElementById("cartCount");

    if(badge){

        badge.textContent = count;

    }

}
// =============================
// Live Search
// =============================

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        const searchValue = this.value.toLowerCase().trim();

        const filteredProducts = products.filter(product =>

            product.name.toLowerCase().includes(searchValue) ||
            product.category.toLowerCase().includes(searchValue)

        );

        if (filteredProducts.length > 0) {

            displayProducts(filteredProducts);

        } else {

            productGrid.innerHTML = `
                <div class="empty-products">
                    <h2>No Products Found 😔</h2>
                    <p>Try searching with another keyword.</p>
                </div>
            `;

        }

    });

}
// =============================
// Category Filter
// =============================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        // Remove active class
        filterButtons.forEach(btn => btn.classList.remove("active"));

        // Add active class
        this.classList.add("active");

        const category = this.dataset.category;

        if (category === "All") {

            displayProducts(products);

        } else {

            const filteredProducts = products.filter(product =>

                product.category === category

            );

            displayProducts(filteredProducts);

        }

    });

});
// ===========================
// Shopping Cart
// ===========================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(id){

    const product = products.find(item => item.id === id);

    const existing = cart.find(item => item.id === id);

    if(existing){

        existing.quantity++;

    }else{

        cart.push({

            ...product,

            quantity:1

        });

    }
localStorage.setItem(
    "cart",
    JSON.stringify(cart)
);

// Update cart badge immediately
updateCartCount();

alert(product.name + " added to cart!");

}
function viewProduct(id){

    localStorage.setItem("selectedProduct", id);

    window.location.href = "product.html";

}
// =============================
// Product Details Page
// =============================
const detailsContainer = document.getElementById("productDetails");

if(detailsContainer){

    const selectedId = Number(localStorage.getItem("selectedProduct"));

    const product = products.find(item => item.id === selectedId);

    if(product){

        detailsContainer.innerHTML = `

        <div class="details-grid">

            <img src="${product.image}" alt="${product.name}">

            <div>

                <h1>${product.name}</h1>

                <h2>₹${product.price}</h2>

                <p>${product.rating}</p>

                <p>
                Premium quality fashion product.
                Comfortable, stylish and perfect
                for everyday wear.
                </p>

                <button class="cart-btn"
                onclick="addToCart(${product.id})">

                Add to Cart

                </button>

            </div>

        </div>

        `;
    }
       
    }
updateCartCount();
// =============================
// Wishlist
// =============================

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

function addToWishlist(id){

    const product = products.find(item => item.id === id);

    const exists = wishlist.find(item => item.id === id);

    if(!exists){

        wishlist.push(product);

        localStorage.setItem(

            "wishlist",

            JSON.stringify(wishlist)

        );

        alert("Added to Wishlist ❤️");

    }else{

        alert("Already in Wishlist");

    }

}


// =============================
// Search Toggle
// =============================

const searchBtn = document.getElementById("searchBtn");
const searchSection = document.getElementById("searchSection");

if (searchBtn && searchSection) {

    searchBtn.addEventListener("click", () => {

        if (searchSection.style.display === "none") {

            searchSection.style.display = "block";
            searchInput.focus();

        } else {

            searchSection.style.display = "none";
            searchInput.value = "";
            displayProducts(products);

        }

    });

}

// =============================
// Reviews
// =============================

function addReview(){

    const selectedId = Number(localStorage.getItem("selectedProduct"));

    const rating = document.getElementById("rating").value;

    const reviewText = document.getElementById("reviewText").value.trim();

    if(reviewText===""){

        alert("Please write a review.");

        return;

    }

    let reviews = JSON.parse(localStorage.getItem("reviews")) || {};

    if(!reviews[selectedId]){

        reviews[selectedId]=[];

    }

    reviews[selectedId].push({

        rating:rating,

        text:reviewText,

        date:new Date().toLocaleDateString()

    });

    localStorage.setItem(

        "reviews", 

        JSON.stringify(reviews)

    );

   document.getElementById("reviewText").value = "";

document.getElementById("rating").selectedIndex = 0;

loadReviews();

}
function loadReviews(){

    const container=document.getElementById("reviewsContainer");

    if(!container) return;

    const selectedId=Number(localStorage.getItem("selectedProduct"));

    const reviews=JSON.parse(localStorage.getItem("reviews")) || {};

    const productReviews=reviews[selectedId] || [];

    if(productReviews.length===0){

        container.innerHTML="<p>No Reviews Yet.</p>";

        return;

    }

    container.innerHTML="";

    productReviews.forEach(review=>{

        container.innerHTML+=`

        <div class="review-card">

            <h3>${review.rating}</h3>

            <p>${review.text}</p>

            <small>${review.date}</small>

        </div>

        `;

    });

}

window.addEventListener("DOMContentLoaded", () => {

    updateCartCount();

    if(document.getElementById("reviewsContainer")){

        loadReviews();

    }

});