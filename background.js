chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "detect_article",
    title: "Detect Article",
    contexts: ["selection"],
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "detect_article" && info.selectionText) {
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: detectFakeNews,
      args: [info.selectionText],
    });
  }
});

function detectFakeNews(selectedText) {
  fetch("http://127.0.0.1:5000/predict", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text: selectedText }),
  })
    .then((res) => res.json())
    .then((data) => {
      // ✅ Just show the raw prediction value (0 or 1)
      alert(`Prediction result: ${data.prediction}`);
    })
    .catch((error) => {
      alert("⚠️ Error: Could not connect to the detection server.");
      console.error("Error:", error);
    });
}
