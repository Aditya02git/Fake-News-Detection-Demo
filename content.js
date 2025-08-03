// Inject floating glowing icon
const button = document.createElement("div");
button.style.cssText = `
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 50px;
  height: 50px;
  background: url(${chrome.runtime.getURL("icon128.png")}) no-repeat center/contain;
  border-radius: 50%;
  box-shadow: 0 0 15px 5px rgba(255, 0, 0, 0.5);
  cursor: pointer;
  z-index: 999999;
  animation: glow 1s infinite alternate;
`;

const style = document.createElement("style");
style.textContent = `
  @keyframes glow {
    from { box-shadow: 0 0 10px rgba(255, 0, 0, 0.5); }
    to { box-shadow: 0 0 20px rgba(255, 0, 0, 1); }
  }
`;
document.head.appendChild(style);

// Inject popup iframe
const iframe = document.createElement("iframe");
iframe.src = chrome.runtime.getURL("popup.html");
iframe.style.cssText = `
  position: fixed;
  bottom: 80px;
  right: 20px;
  width: 350px;
  height: 400px;
  display: none;
  z-index: 999999;
  border: none;
  border-radius: 10px;
  box-shadow: 0 0 15px rgba(0,0,0,0.2);
`;

// Toggle popup
button.onclick = () => {
  iframe.style.display = iframe.style.display === "none" ? "block" : "none";

  // Send selected text to popup
  const selected = window.getSelection().toString();
  iframe.onload = () => {
    iframe.contentWindow.postMessage({ selected }, "*");
  };
};

window.addEventListener("message", (e) => {
  if (e.data === "close-popup") {
    iframe.style.display = "none";
  }
});

document.body.appendChild(button);
document.body.appendChild(iframe);
