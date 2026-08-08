const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(e){

        e.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        const registeredUser = JSON.parse(localStorage.getItem("user"));

        if (!registeredUser) {
            alert("No account found. Please sign up first.");
            return;
        }

        if (
            email === registeredUser.email &&
            password === registeredUser.password
        ) {

            localStorage.setItem(
                "loggedInUser",
                JSON.stringify(registeredUser)
            );

            alert("Login Successful!");

            window.location.href = "index.html";

        } else {

            alert("Invalid Email or Password!");

        }

    });

}