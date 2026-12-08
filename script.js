const password = document.getElementById("password");
const strengthFill = document.getElementById("strength-fill");
const strengthText = document.getElementById("strength-text");
const message = document.getElementById("message");

const toggle = document.getElementById("toggle");

toggle.addEventListener("click", function () {
    if (password.type === "password") {
        password.type = "text";
        toggle.textContent = "Hide";
    } else {
        password.type = "password";
        toggle.textContent = "Show";
    }
});

password.addEventListener("input", function () {
    const value = password.value;

    const checks = {
        length: value.length >= 12,
        uppercase: /[A-Z]/.test(value),
        lowercase: /[a-z]/.test(value),
        number: /[0-9]/.test(value),
        symbol: /[^A-Za-z0-9]/.test(value)
    };

    const labels = {
        length: "At least 12 characters",
        uppercase: "Uppercase letter (A-Z)",
        lowercase: "Lowercase letter (a-z)",
        number: "Number (0-9)",
        symbol: "Special character (!@#$)"
    };

    Object.keys(checks).forEach(function (key) {
        const element = document.getElementById(key);
        element.textContent =
            (checks[key] ? "✓ " : "✗ ") + labels[key];
        element.style.color = checks[key] ? "green" : "red";
    });

    const score = Object.values(checks).filter(Boolean).length;

    let strength = "Weak";
    let width = "40%";
    let color = "#fd7e14";

    if (value.length === 0) {
        strength = "Not checked";
        width = "0%";
        color = "#ddd";
    } else if (score === 5) {
        strength = "Very Strong";
        width = "100%";
        color = "#198754";
    } else if (score >= 4) {
        strength = "Strong";
        width = "80%";
        color = "#28a745";
    } else if (score >= 3) {
        strength = "Medium";
        width = "60%";
        color = "#ffc107";
    }

    strengthText.textContent = "Strength: " + strength;
    strengthFill.style.width = width;
    strengthFill.style.background = color;

    message.textContent = value.length === 0
        ? "Enter a password to begin."
        : score === 5
        ? "Excellent! Your password meets all checks."
        : "Improve your password using the missing requirements.";
});
