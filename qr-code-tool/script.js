const input = document.getElementById("input");
const counter = document.getElementById("counter");
const qrcodeEl = document.getElementById("qrcode");
const emptyMessage = document.getElementById("emptyMessage");
const statusEl = document.getElementById("status");

const sizeEl = document.getElementById("size");
const levelEl = document.getElementById("level");
const darkColorEl = document.getElementById("darkColor");
const lightColorEl = document.getElementById("lightColor");

const generateBtn = document.getElementById("generateBtn");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");
const pngBtn = document.getElementById("pngBtn");
const svgBtn = document.getElementById("svgBtn");
const themeBtn = document.getElementById("themeBtn");

let currentType = "text";
let currentData = "";

const placeholders = {
  text: "Paste text or a URL here...",
  html: "<!DOCTYPE html>\\n<html>\\n  <body>\\n    <h1>Hello World</h1>\\n  </body>\\n</html>",
  css: "body {\\n  font-family: sans-serif;\\n  background: #f5f5f5;\\n}",
  js: "console.log('Hello World');"
};

function updateCounter() {
  const count = input.value.length;
  counter.textContent = `${count.toLocaleString()} character${count === 1 ? "" : "s"}`;
}

function setStatus(message) {
  statusEl.textContent = message;
}

function generateQR() {
  const value = input.value.trim();

  if (!value) {
    alert("Please enter some content first.");
    input.focus();
    return;
  }

  qrcodeEl.innerHTML = "";
  currentData = value;

  const size = Number(sizeEl.value);

  try {
    new QRCode(qrcodeEl, {
      text: value,
      width: size,
      height: size,
      colorDark: darkColorEl.value,
      colorLight: lightColorEl.value,
      correctLevel: QRCode.CorrectLevel[levelEl.value]
    });

    emptyMessage.style.display = "none";
    pngBtn.disabled = false;
    svgBtn.disabled = false;
    setStatus("QR generated successfully");
  } catch (error) {
    console.error(error);
    setStatus("Could not generate QR");
    alert(
      "The content is too large for a QR code. Try using a shorter URL or text."
    );
    pngBtn.disabled = true;
    svgBtn.disabled = true;
  }
}

function clearAll() {
  input.value = "";
  currentData = "";
  qrcodeEl.innerHTML = "";
  emptyMessage.style.display = "block";
  pngBtn.disabled = true;
  svgBtn.disabled = true;
  setStatus("Ready");
  updateCounter();
}

function downloadPNG() {
  const canvas = qrcodeEl.querySelector("canvas");

  if (!canvas) {
    alert("Generate a QR code first.");
    return;
  }

  const link = document.createElement("a");
  link.download = "qr-code.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function downloadSVG() {
  if (!currentData) {
    alert("Generate a QR code first.");
    return;
  }

  const size = Number(sizeEl.value);
  const qr = makeSimpleSVG(currentData, size);

  const blob = new Blob([qr], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "qr-code.svg";
  link.click();

  URL.revokeObjectURL(url);
}

/*
  qrcodejs generates the visual QR in Canvas.
  For SVG download, this creates a standards-compliant SVG
  by converting the QR matrix using a tiny temporary QRCode
  image and embedding it as an image. This keeps the download
  self-contained and widely compatible.
*/
function makeSimpleSVG(text, size) {
  const holder = document.createElement("div");
  holder.style.position = "fixed";
  holder.style.left = "-10000px";
  document.body.appendChild(holder);

  new QRCode(holder, {
    text,
    width: size,
    height: size,
    colorDark: darkColorEl.value,
    colorLight: lightColorEl.value,
    correctLevel: QRCode.CorrectLevel[levelEl.value]
  });

  const canvas = holder.querySelector("canvas");
  const data = canvas.toDataURL("image/png");

  holder.remove();

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="100%" height="100%" fill="${lightColorEl.value}"/>
  <image href="${data}" width="${size}" height="${size}" />
</svg>`;
}

async function copyContent() {
  if (!input.value) {
    alert("There is no content to copy.");
    return;
  }

  try {
    await navigator.clipboard.writeText(input.value);
    setStatus("Content copied");
  } catch {
    input.select();
    document.execCommand("copy");
    setStatus("Content copied");
  }
}

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    currentType = tab.dataset.type;
    input.placeholder = placeholders[currentType];
    setStatus(`${currentType.toUpperCase()} mode`);
  });
});

input.addEventListener("input", updateCounter);
generateBtn.addEventListener("click", generateQR);
clearBtn.addEventListener("click", clearAll);
copyBtn.addEventListener("click", copyContent);
pngBtn.addEventListener("click", downloadPNG);
svgBtn.addEventListener("click", downloadSVG);

[sizeEl, levelEl, darkColorEl, lightColorEl].forEach(el => {
  el.addEventListener("change", () => {
    if (currentData) generateQR();
  });
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeBtn.textContent = document.body.classList.contains("dark") ? "☀" : "☾";
  localStorage.setItem(
    "qr-theme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
});

if (localStorage.getItem("qr-theme") === "dark") {
  document.body.classList.add("dark");
  themeBtn.textContent = "☀";
}

input.placeholder = placeholders.text;
updateCounter();
