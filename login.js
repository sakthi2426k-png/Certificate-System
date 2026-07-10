function login() {

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const error = document.getElementById("loginError");

    // Admin Login
    if (username === "Raakprincipal" && password === "rasc@1234") {

        // Save login status
        localStorage.setItem("isLoggedIn", "true");

        // Open Home Page
        window.location.href = "index.html";

    } else {

        error.textContent = "Invalid Username or Password";

    }

}