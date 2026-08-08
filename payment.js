
function placeOrder() {

    // Get selected payment method
    const method = document.querySelector(
        'input[name="payment"]:checked'
    ).value;

    // Get cart
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    // Get old orders
    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    // Calculate total
    let total = cart.reduce((sum, item) => {

        return sum + (item.price * item.quantity);

    }, 0);

    // Save new order
    orders.push({

        date: new Date().toLocaleDateString(),

        payment: method,

        total: total,

        items: cart

    });

    localStorage.setItem("orders", JSON.stringify(orders));

    // Clear cart
    localStorage.removeItem("cart");

    alert("Payment Successful!");

    // Go to Orders page
    window.location.href = "orders.html";

}
function updateCartCount(){

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const total = cart.reduce((sum,item)=>sum+item.quantity,0);

    const badge=document.getElementById("cartCount");

    if(badge){

        badge.textContent=total;

    }

}

updateCartCount();