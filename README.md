# Password Strength Analyzer

A responsive, browser-based educational tool that gives users immediate feedback about password quality.

## Features

- Live strength estimate and visual meter
- Checklist for length, uppercase, lowercase, numbers, and symbols
- Show/hide password control
- Clear button and accessible status announcements
- Responsive layout for desktop and mobile
- Local-only analysis: the password is not sent to a server or stored by this app

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Enter a sample password to see the analysis.

No build tools or dependencies are required.

## Deploy with GitHub Pages

1. Open the repository **Settings**.
2. Select **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`, then save.
5. Wait for the published URL to appear in the Pages settings.

## How the estimate works

The app checks password length and character variety, with simple penalties for repeated characters and a few highly predictable starts. The result is an educational heuristic, not a cryptographic measurement or a guarantee that a password is safe.

## Privacy and security notes

- Analysis runs in the user's browser.
- Do not enter a real account password into demonstration or third-party tools.
- Use long, unique passwords or passphrases and a reputable password manager.
- Enable multi-factor authentication where available.

## Technologies

HTML, CSS, and vanilla JavaScript.
