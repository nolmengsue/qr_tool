# Code → QR Tool

A simple browser-based QR generator built with HTML, CSS and JavaScript.

## Features

- Text / URL QR generation
- HTML / CSS / JavaScript input modes
- QR size selection
- Error correction selection
- Custom QR and background colors
- Download PNG
- Download SVG
- Copy input content
- Dark / Light mode
- Responsive layout
- No backend required

## Run

Open `index.html` directly in your browser.

The project uses QRCode.js from CDN, so internet access is required when loading the page.

## Important

A QR code has a limited data capacity. Large HTML/CSS/JS files should not be placed directly into a QR.

For large projects, use this architecture:

Code → hosted/short URL → QR Code → scan → open project

## Folder

qr-code-tool/
├── index.html
├── style.css
├── script.js
└── README.md
