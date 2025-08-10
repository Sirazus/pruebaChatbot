const API_URL = "https://chatbotdental-endobot.hf.space";
let sessionId = null;

const chatMessages = document.getElementById("chat-messages");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

function appendMessage(text, sender) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.textContent = text;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTyping() {
  const typing = document.createElement("div");
  typing.classList.add("typing");
  typing.textContent = "Escribiendo...";
  typing.id = "typing-indicator";
  chatMessages.appendChild(typing);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTyping() {
  const typing = document.getElementById("typing-indicator");
  if (typing) typing.remove();
}

async function initSession() {
  try {
    const res = await fetch(API_URL + "/create-session", { method: "POST" });
    const data = await res.json();
    sessionId = data.session_id;
    appendMessage("Hola! Soy tu asistente personal experto en endodoncia. ¿En qué te puedo ayudar hoy?", "bot");
  } catch (err) {
    appendMessage("Error al iniciar sesión con el servidor.", "bot");
  }
}

async function sendMessage() {
  const text = userInput.value.trim();
  if (!text) return;
  appendMessage(text, "user");
  userInput.value = "";
  showTyping();
  try {
    const res = await fetch(API_URL + "/chat-bot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: text, session_id: sessionId })
    });
    const data = await res.json();
    removeTyping();
    appendMessage(data.answer || "No he podido procesar tu solicitud.", "bot");
  } catch (err) {
    removeTyping();
    appendMessage("Error en la conexión con el servidor.", "bot");
  }
}

sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", e => {
  if (e.key === "Enter") sendMessage();
});

initSession();
