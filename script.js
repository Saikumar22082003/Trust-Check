const checkBtn = document.getElementById("checkBtn");
const reportBtn = document.getElementById("reportBtn");
const verifyBtn = document.getElementById("verifyBtn");
const urlInput = document.getElementById("urlInput");
const messageBox = document.getElementById("messageBox");

const API_BASE = "http://localhost:3006"; // change this if deployed

async function sendRequest(endpoint) {
  const url = urlInput.value.trim();
  if (!url) {
    showMessage("⚠️ Please enter a URL first.", "yellow");
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });

    const data = await res.json();
    if (res.ok) {
      showMessage(data.message, "white");
    } else {
      showMessage(data.message || "Something went wrong.", "red");
    }
  } catch (err) {
    showMessage("❌ Unable to connect to server.", "red");
    console.error(err);
  }
}

function showMessage(msg, color) {
  messageBox.textContent = msg;
  messageBox.style.color = color;
}

checkBtn.addEventListener("click", () => sendRequest("check-url"));
reportBtn.addEventListener("click", () => sendRequest("report-url"));
verifyBtn.addEventListener("click", () => sendRequest("verify-url"));
