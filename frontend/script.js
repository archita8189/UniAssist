// ===============================
// Password Show / Hide
// ===============================

const togglePassword = document.getElementById("togglePassword");
const password = document.getElementById("password");

if (togglePassword && password) {

    togglePassword.addEventListener("click", function () {

        const type =
            password.getAttribute("type") === "password"
                ? "text"
                : "password";

        password.setAttribute("type", type);

        this.classList.toggle("fa-eye");
        this.classList.toggle("fa-eye-slash");

    });

}


/// ===============================
// Login Form
// ===============================

const loginForm = document.querySelector("form");

if (loginForm && document.title.includes("Login")) {

    loginForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const email = document.querySelector("input[type='email']").value;
        const password = document.getElementById("password").value;

        if (!email || !password) {
            alert("Please fill all fields!");
            return;
        }

        try {

            const response = await fetch("http://localhost:5000/api/auth/login", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email,
                    password
                })

            });

            const data = await response.json();

            if (response.ok) {

                localStorage.setItem("token", data.token);
                localStorage.setItem("user", JSON.stringify(data.user));

                alert("Login Successful! 🎉");

                window.location.href = "dashboard.html";

            } else {

                alert(data.message);

            }

        } catch (error) {

            console.error(error);
            alert("Server Error!");

        }

    });

}

// ===============================
// Register Form
// ===============================

// ===============================
// Register Form
// ===============================

if (loginForm && document.title.includes("Register")) {

    loginForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const inputs = document.querySelectorAll("input");

        const name = inputs[0].value.trim();
        const email = inputs[1].value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = inputs[3].value;

        // Check empty fields
        if (!name || !email || !password || !confirmPassword) {
            alert("Please fill all fields!");
            return;
        }

        // Check password
        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        try {

            const response = await fetch(
                "http://localhost:5000/api/auth/register",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        name,
                        email,
                        password,
                        role: "student"
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {

                alert("Account Created Successfully! 🎉");

                window.location.href = "login.html";

            } else {

                alert(data.message);

            }

        } catch (error) {

            console.error(error);
            alert("Server Error!");

        }

    });

}

// ===============================
// Forgot Password
// ===============================

if (loginForm && document.title.includes("Forgot")) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const email =
            document.querySelector("input[type='email']").value;

        if (email === "") {

            alert("Please enter your email!");

            return;

        }

        alert("Password reset link sent successfully! 📩");

    });

}