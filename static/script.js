const messages = document.getElementById("messages");
const input = document.getElementById("question");
const sendBtn = document.getElementById("sendBtn");

function timeNow() {
  return new Date().toLocaleTimeString([], {hour: "2-digit", minute: "2-digit"});
}
function addMessage(text, sender, note = "") {
  const row = document.createElement("div");
  row.className = `message-row ${sender === "user" ? "user-row" : "bot-row"}`;
  const avatar = sender === "bot" ? '<div class="bot-avatar small">S</div>' : "";
  const wrap = document.createElement("div");
  wrap.className = "bubble-wrap";
  const label = document.createElement("div");
  label.className = "sender";
  label.textContent = sender === "user" ? "YOU" : "SMARTFAQ";
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;
  const time = document.createElement("time");
  time.textContent = timeNow();
  wrap.append(label, bubble);
  if (note) {
    const noteEl = document.createElement("div");
    noteEl.className = "match-note";
    noteEl.textContent = note;
    wrap.append(noteEl);
  }
  wrap.append(time);
  row.innerHTML = avatar;
  row.append(wrap);
  messages.append(row);
  messages.scrollTop = messages.scrollHeight;
}
function showTyping() {
  const row = document.createElement("div");
  row.className = "message-row bot-row";
  row.id = "typing";
  row.innerHTML = '<div class="bot-avatar small">S</div><div class="bubble typing"><span></span><span></span><span></span></div>';
  messages.append(row);
  messages.scrollTop = messages.scrollHeight;
}
async function sendQuestion() {
  const question = input.value.trim();
  if (!question || sendBtn.disabled) return;
  addMessage(question, "user");
  input.value = "";
  sendBtn.disabled = true;
  showTyping();
  try {
    const response = await fetch("/api/ask", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({question})
    });
    const result = await response.json();
    document.getElementById("typing")?.remove();
    if (!response.ok) throw new Error(result.error || "Something went wrong.");
    const note = result.matched
      ? `Matched FAQ: "${result.matched_question}" · Similarity: ${result.similarity}`
      : "No sufficiently similar FAQ was found.";
    addMessage(result.answer, "bot", note);
  } catch (error) {
    document.getElementById("typing")?.remove();
    addMessage(error.message || "Unable to connect. Please try again.", "bot");
  } finally {
    sendBtn.disabled = false;
    input.focus();
  }
}
function useSuggestion(button) {
  input.value = button.textContent;
  sendQuestion();
}
function clearChat() {
  messages.innerHTML = "";
  addMessage("Hello! I'm SmartFAQ. Ask me a question about college admissions, fees, examinations, attendance, placements or student facilities.", "bot");
}
input.addEventListener("keydown", event => {
  if (event.key === "Enter") sendQuestion();
});
