// LOGIN
document.getElementById("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = loginEmail.value;
    const password = loginPassword.value;

    try {
        const res = await fetch("http://localhost:5000/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();
        loginMsg.textContent = data.message;

        if (res.ok) {
            localStorage.setItem("user", JSON.stringify(data.user));
            window.location.href = "index.html";
        }
    } catch {
        loginMsg.textContent = "Login failed ❌";
    }
});

// REGISTER
document.getElementById("registerForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const user = {
        name: regName.value,
        email: regEmail.value,
        password: regPassword.value,
        role: regRole.value
    };

    try {
        const res = await fetch("http://localhost:5000/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(user)
        });

        const data = await res.json();
        registerMsg.textContent = data.message;
    } catch {
        registerMsg.textContent = "Registration failed ❌";
    }
});
