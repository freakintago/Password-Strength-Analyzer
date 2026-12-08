const passwordInput = document.getElementById("password");
const strengthFill = document.getElementById("strength-fill");
const strengthText = document.getElementById("strength-text");
const strengthMeter = document.getElementById("strength-meter");
const messageTitle = document.getElementById("message-title");
const message = document.getElementById("message");
const toggleButton = document.getElementById("toggle");
const clearButton = document.getElementById("clear");
const checksCount = document.getElementById("checks-count");

const requirements = {
  length: { label: "At least 12 characters", test: value => value.length >= 12 },
  uppercase: { label: "Uppercase letter (A–Z)", test: value => /[A-Z]/.test(value) },
  lowercase: { label: "Lowercase letter (a–z)", test: value => /[a-z]/.test(value) },
  number: { label: "Number (0–9)", test: value => /[0-9]/.test(value) },
  symbol: { label: "Special character", test: value => /[^A-Za-z0-9]/.test(value) }
};

function analyzePassword(value) {
  const results = Object.entries(requirements).map(([key, rule]) => ({
    key,
    passed: rule.test(value)
  }));
  const passed = results.filter(item => item.passed).length;

  // A simple educational estimate: length and character variety both matter.
  // This is not a substitute for a dedicated password-strength estimator.
  let score = 0;
  if (value.length >= 8) score += 1;
  if (value.length >= 12) score += 1;
  if (value.length >= 16) score += 1;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score += 1;
  if (/[0-9]/.test(value)) score += 1;
  if (/[^A-Za-z0-9]/.test(value)) score += 1;
  if (/(.)\1{3,}/.test(value)) score -= 1;
  if (/^(password|qwerty|letmein|welcome|admin|123456)/i.test(value)) score = 0;

  return { results, passed, score: Math.max(0, Math.min(score, 5)) };
}

function render() {
  const value = passwordInput.value;
  if (!value) {
    Object.keys(requirements).forEach(key => {
      const item = document.getElementById(key);
      item.classList.remove("passed");
      item.querySelector(".check-icon").textContent = "○";
    });
    checksCount.textContent = "0 of 5";
    strengthText.textContent = "Not checked";
    strengthText.style.color = "#f6c96b";
    strengthFill.style.width = "0%";
    strengthMeter.setAttribute("aria-valuenow", "0");
    messageTitle.textContent = "Ready when you are";
    message.textContent = "Enter a sample password to see its estimated strength.";
    return;
  }

  const analysis = analyzePassword(value);
  analysis.results.forEach(({ key, passed }) => {
    const item = document.getElementById(key);
    item.classList.toggle("passed", passed);
    item.querySelector(".check-icon").textContent = passed ? "✓" : "○";
  });
  checksCount.textContent = analysis.passed + " of 5";

  const levels = [
    { name: "Very weak", color: "#fb7185", width: 15 },
    { name: "Weak", color: "#fb923c", width: 30 },
    { name: "Fair", color: "#facc15", width: 48 },
    { name: "Good", color: "#a3e635", width: 68 },
    { name: "Strong", color: "#4ade80", width: 85 },
    { name: "Very strong", color: "#2dd4bf", width: 100 }
  ];
  const level = levels[analysis.score];
  strengthText.textContent = level.name;
  strengthText.style.color = level.color;
  strengthFill.style.width = level.width + "%";
  strengthFill.style.background = level.color;
  strengthMeter.setAttribute("aria-valuenow", String(level.width));

  if (analysis.score <= 1) {
    messageTitle.textContent = "Needs improvement";
    message.textContent = "Try a longer, unique passphrase. Avoid common words, repeated characters and predictable patterns.";
  } else if (analysis.score <= 3) {
    messageTitle.textContent = "Getting better";
    message.textContent = "Add length and variety. A unique passphrase of several unrelated words can be a good option.";
  } else {
    messageTitle.textContent = "Good progress";
    message.textContent = "This estimate looks stronger. Use a unique password for every account and store it in a trusted password manager.";
  }
}

toggleButton.addEventListener("click", () => {
  const showing = passwordInput.type === "password";
  passwordInput.type = showing ? "text" : "password";
  toggleButton.textContent = showing ? "Hide" : "Show";
  toggleButton.setAttribute("aria-label", showing ? "Hide password" : "Show password");
  toggleButton.setAttribute("aria-pressed", String(showing));
});

passwordInput.addEventListener("input", render);
clearButton.addEventListener("click", () => {
  passwordInput.value = "";
  passwordInput.type = "password";
  toggleButton.textContent = "Show";
  toggleButton.setAttribute("aria-label", "Show password");
  toggleButton.setAttribute("aria-pressed", "false");
  render();
  passwordInput.focus();
});

render();
