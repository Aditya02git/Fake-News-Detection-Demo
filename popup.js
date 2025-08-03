const textarea = document.getElementById("newsText");
const resultDiv = document.getElementById("result");

window.addEventListener("message", (event) => {
  if (event.data?.selected) {
    textarea.value = event.data.selected;
  }
});

document.getElementById("detectBtn").addEventListener("click", async () => {
  const text = textarea.value.trim();
  if (!text) return alert("Please enter some text.");

  resultDiv.textContent = "Detecting...";

  try {
    const res = await fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    });

    const data = await res.json();
    resultDiv.textContent = `Result: ${data.prediction.toUpperCase()}`;
  } catch (err) {
    console.error(err);
    resultDiv.textContent = "Error detecting fake news.";
  }
});

document.getElementById("closeBtn").addEventListener("click", () => {
  window.parent.postMessage("close-popup", "*");
});
