
// =============================
// Order Details
// =============================

// Get selected order index
const selectedOrder = Number(localStorage.getItem("selectedOrder"));

// Get all orders
const orders = JSON.parse(localStorage.getItem("orders")) || [];

// Get container
const orderDetails = document.getElementById("orderDetails");

// Check if order exists
if (!orders[selectedOrder]) {

    orderDetails.innerHTML = `
        <h2 style="text-align:center;">
            Order Not Found
        </h2>
    `;

} else {

    const order = orders[selectedOrder];

    let html = `

    <div class="order-summary">

        <h2>Order Summary</h2>

        <p><strong>Date:</strong> ${order.date}</p>

        <p><strong>Payment:</strong> ${order.payment}</p>

        <p><strong>Total:</strong> ₹${order.total}</p>

        <hr>

    `;

    order.items.forEach(product => {

        html += `

        <div class="cart-card">

            <img src="${product.image}" alt="${product.name}">

            <div class="cart-info">

                <h2>${product.name}</h2>

                <p><strong>Category:</strong> ${product.category}</p>

                <p><strong>Quantity:</strong> ${product.quantity}</p>

                <h3>₹${product.price}</h3>

            </div>

        </div>

        `;

    });

    html += `

        <br>

        <a href="orders.html" class="cart-btn">

            ← Back to My Orders

        </a>

    </div>

    `;

    orderDetails.innerHTML = html;

}

// =============================
// Cart Count
// =============================

function updateCartCount(){

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const total = cart.reduce((sum,item)=>sum + item.quantity,0);

    const badge = document.getElementById("cartCount");

    if(badge){

        badge.textContent = total;

    }

}

updateCartCount();