function checkLogin() {

    const user = JSON.parse(localStorage.getItem("loggedInUser"));

    const loginBtn = document.querySelector(".login-btn");

    if (!loginBtn) return;

    if (user) {

        loginBtn.textContent = user.name;
        loginBtn.href = "profile.html";

    } else {

        loginBtn.textContent = "Login";
        loginBtn.href = "login.html";

    }

}

document.addEventListener("DOMContentLoaded", checkLogin);