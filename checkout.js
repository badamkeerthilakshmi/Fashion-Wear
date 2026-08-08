const form = document.getElementById("checkoutForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    // Go to Payment Page
    window.location.href = "payment.html";

});