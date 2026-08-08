// Get orders from Local Storage

let orders = JSON.parse(localStorage.getItem("orders")) || [];

const ordersContainer = document.getElementById("ordersContainer");

function displayOrders(){

    if(orders.length===0){

        ordersContainer.innerHTML=`

        <div class="empty-orders">

        <h2>No Orders Yet</h2>

        <p>Start shopping to place your first order.</p>

        <a href="products.html" class="cart-btn">

        Shop Now

        </a>

        </div>

        `;

        return;

    }

    ordersContainer.innerHTML="";

    orders.forEach((order,index)=>{

        ordersContainer.innerHTML+=`

        <div class="order-card">

        <h2>Order #${index+1}</h2>

        <p><strong>Date:</strong> ${order.date}</p>

        <p><strong>Total:</strong> ₹${order.total}</p>

        <p>

        <strong>Status:</strong>

        <span class="status">Confirmed</span>

        </p>

        <button
        class="cart-btn"
        onclick="viewItems(${index})">

        View Items

        </button>

        </div>

        `;

    });

}

function viewItems(index){

    localStorage.setItem("selectedOrder", index);

    window.location.href = "order-details.html";

}
displayOrders();