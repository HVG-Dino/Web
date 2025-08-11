document.addEventListener("DOMContentLoaded", function () {
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    const loginBtn = document.getElementById("loginBtn");
    const togglePassword = document.getElementById("togglePassword");
    const loginForm = document.getElementById("loginForm");

    // Tạo phần hiển thị error message
    const usernameError = document.createElement("div");
    usernameError.className = "error-message";
    usernameInput.parentNode.insertBefore(usernameError, usernameInput.nextSibling);

    const passwordError = document.createElement("div");
    passwordError.className = "error-message";
    passwordInput.parentNode.parentNode.insertBefore(passwordError, passwordInput.parentNode.nextSibling);

    // Ban đầu viền đỏ
    usernameInput.classList.add("error");
    passwordInput.classList.add("error");

    // Focus vào ô username khi load
    usernameInput.focus();

    // Toggle ẩn/hiện mật khẩu
    togglePassword.addEventListener("click", function () {
        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            togglePassword.textContent = "🙈";
        } else {
            passwordInput.type = "password";
            togglePassword.textContent = "👁️";
        }
    });

    // Enable/Disable nút đăng nhập
    usernameInput.addEventListener("input", checkInputs);
    passwordInput.addEventListener("input", checkInputs);

    function checkInputs() {
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

        // Xử lý username
        if (username === "" || username.length < 6 || username.length > 20) {
            usernameInput.classList.add("error");
            usernameInput.classList.remove("valid");
        } else {
            usernameInput.classList.remove("error");
            usernameInput.classList.add("valid");
        }

        // Xử lý password
        if (password === "") {
            passwordInput.classList.add("error");
            passwordInput.classList.remove("valid");
        } else {
            passwordInput.classList.remove("error");
            passwordInput.classList.add("valid");
        }

        if (
            username.length >= 6 &&
            username.length <= 20 &&
            password !== ""
        ) {
            loginBtn.disabled = false;
        } else {
            loginBtn.disabled = true;
        }
    }

    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let isValid = true;

        usernameError.textContent = "";
        passwordError.textContent = "";

        // Reset class error/valid
        usernameInput.classList.remove("error", "valid");
        passwordInput.classList.remove("error", "valid");

        if (usernameInput.value.trim() === "") {
            usernameError.textContent = "Tên đăng nhập không được để trống.";
            usernameInput.classList.add("error");
            isValid = false;
        } else if (
            usernameInput.value.trim().length < 6 ||
            usernameInput.value.trim().length > 20
        ) {
            usernameError.textContent = "Tên đăng nhập phải từ 6-20 ký tự.";
            usernameInput.classList.add("error");
            isValid = false;
        } else {
            usernameInput.classList.add("valid");
        }

        if (passwordInput.value.trim() === "") {
            passwordError.textContent = "Mật khẩu không được để trống.";
            passwordInput.classList.add("error");
            isValid = false;
        } else {
            passwordInput.classList.add("valid");
        }

        if (!isValid) return;

        const username = usernameInput.value.trim();

        alert(`Xin chào: ${username}`);

        localStorage.setItem("username", username);
        localStorage.setItem("password", passwordInput.value);
    });
});
