<div align="center">

<img src="assets/security-banner.svg" alt="Password Strength Analyzer animated security banner" width="100%">

# 🔐 Password Strength Analyzer

### A privacy-first, animated, browser-based password quality learning tool.

<p>
  <img src="https://img.shields.io/badge/HTML5-Structure-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-Design-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-Logic-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111827" alt="JavaScript">
  <img src="https://img.shields.io/badge/No_Dependencies- Vanilla_JS-55C7A5?style=for-the-badge" alt="No dependencies">
</p>

<p>
  <a href="https://freakintago.github.io/Password-Strength-Analyzer/"><strong>🚀 Live Demo</strong></a>
  ·
  <a href="#-features">Features</a>
  ·
  <a href="#-getting-started">Getting started</a>
  ·
  <a href="#-project-architecture">Architecture</a>
</p>

**Learn better password habits with instant feedback — without sending your input to a server.**

</div>

---

## ✨ Overview

Password Strength Analyzer is a lightweight cybersecurity education project built with semantic HTML, modern CSS, and vanilla JavaScript. It evaluates a sample password as it is typed, displays a visual strength estimate, and explains practical ways to improve account security.

The project is designed to be easy to inspect, run, modify, and deploy. There is no backend, build process, package installation, analytics script, or external password API.

> **Privacy by design:** password analysis runs locally in the browser. This project does not transmit passwords, create accounts, or save password input.

## 🎯 Features

| Feature | Description |
|---|---|
| Live analysis | Updates the estimate as the user types |
| Visual strength meter | Animated progress feedback with six labels |
| Security checklist | Checks length, uppercase, lowercase, digits, and symbols |
| Show / hide | Toggles password visibility accessibly |
| Clear input | Resets the analyzer instantly |
| Responsive layout | Adapts to mobile, tablet, and desktop |
| Motion design | Animated hero banner, ambient background, meter and micro-interactions |
| Accessibility | Semantic landmarks, labels, live announcements, keyboard focus and reduced-motion support |
| Privacy-first | No backend requests and no password storage |

## 🖥️ Preview

The interface uses a dark navy security theme, teal highlights, an animated shield illustration, a focused analyzer panel, and short learning cards.

## 🧠 How the estimate works

The current client-side heuristic considers:
- Length milestones (8, 12, and 16 characters)
- Presence of both lowercase and uppercase letters
- Digits and special characters
- A small penalty for long repeated-character runs
- A small penalty for a few very common password prefixes

The checklist is a separate educational view of five common composition properties.

**Important:** this is a deliberately simple learning heuristic, not a standards-compliant password-strength estimator. It does not calculate entropy, detect breached passwords, understand dictionary substitutions comprehensively, or model an attacker's guesses. A password can satisfy every checklist item and still be predictable.

## 🛠️ Tech stack

- **HTML5** — semantic page structure and accessible controls
- **CSS3** — responsive layout, custom properties, transitions, keyframes and reduced-motion handling
- **Vanilla JavaScript** — input handling, local analysis, UI state and accessibility updates
- **GitHub Pages** — static hosting

No framework, runtime dependency, package manager, or build tool is required.

## 📁 Project architecture

```text
Password-Strength-Analyzer/
├── assets/
│   ├── favicon.svg
│   └── security-banner.svg
├── index.html
├── style.css
├── script.js
└── README.md
```

| File | Responsibility |
|---|---|
| `index.html` | Semantic interface, analyzer controls and learning content |
| `style.css` | Theme, responsive design, animations and reduced-motion rules |
| `script.js` | Local password analysis and interactive behavior |
| `assets/security-banner.svg` | Animated vector hero banner |
| `assets/favicon.svg` | Browser tab icon |

## 🚀 Getting started

### Run locally

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.
4. Type a **made-up test password** and observe the checklist and meter.

There is no installation step.

### Deploy with GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Select the `main` branch and `/(root)` folder.
4. Save and wait for the deployment status to become active.

Live demo: https://freakintago.github.io/Password-Strength-Analyzer/

## 🧪 Manual test checklist

- [ ] Empty input shows the initial state.
- [ ] Typing updates the checklist and strength meter.
- [ ] Each requirement changes state when satisfied.
- [ ] Show / Hide toggles visibility and its accessible label.
- [ ] Clear resets the input, meter, checklist and feedback.
- [ ] Layout remains usable at narrow mobile widths.
- [ ] Reduced-motion preference disables decorative animation.
- [ ] Browser developer tools show no password submission request.

Use invented sample values only. Never test with a password used for a real account.

## 🔒 Security and privacy

- Password values are processed in page memory only.
- No form submission, network request, cookies, local storage, or analytics are used by the analyzer.
- Do not add telemetry or logging that captures the input.
- Do not paste real credentials into public demos, screenshots, issue reports, or chat messages.
- For real accounts, use long unique passwords, a reputable password manager, and multi-factor authentication.

The external font is decorative only; the analyzer logic does not depend on it. If you require a fully offline experience, remove the Google Fonts import from `style.css` and the system font stack will be used.

## ♿ Accessibility

The interface includes a programmatically associated input label, semantic sections, accessible button names, live status announcements, visible keyboard focus, progressbar values, and a `prefers-reduced-motion` media query. Contributions should preserve these behaviors.

## 🧭 Roadmap

- [ ] Add automated browser tests for core interactions
- [ ] Add a more robust, locally evaluated estimator with transparent limitations
- [ ] Add localization support
- [ ] Add an optional light theme
- [ ] Add a downloadable educational security checklist (without password data)

## 🤝 Contributing

1. Fork the repository.
2. Create a focused branch: `git checkout -b feature/your-improvement`.
3. Make and test your changes.
4. Keep password input out of logs, requests, screenshots and test fixtures.
5. Open a pull request describing the change and its test steps.

## 📜 License

No license file is currently included. Add a license before reusing or redistributing this project.

---

<div align="center">

**Built for cybersecurity learning. Crafted with care.**  
If this project helped you, consider giving the repository a ⭐.

</div>
