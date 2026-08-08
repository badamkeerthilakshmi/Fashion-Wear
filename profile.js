// ===============================
// Load User Details
// ===============================

const user = JSON.parse(localStorage.getItem("currentUser"));

if (user) {

    document.getElementById("userName").textContent = user.name;

    document.getElementById("userEmail").textContent = user.email;

}

// ===============================
// Logout
// ===============================
function logout() {

    localStorage.removeItem("loggedInUser");

    alert("Logged Out Successfully!");

    window.location.href = "index.html";

}