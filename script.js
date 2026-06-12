function startChat() {
  const chatWindow = document.getElementById("chatWindow");
  if (!chatWindow) return;

  addBotMessage("Hello! I’m your Assistant. Ask me about schemes.");
  addToHistory("New Chat Started");
}

function sendMessage() {
  const input = document.getElementById("userInput");
  const message = input.value.trim();
  if (!message) return;

  addUserMessage(message);
  input.value = "";

  addToHistory("You: " + message);

  setTimeout(() => {
    const reply = "Thinking ....";
    addBotMessage(reply);
    addToHistory("Bot: " + reply);
  }, 1000);
}

function addUserMessage(text) {
  const chatWindow = document.getElementById("chatWindow");
  const div = document.createElement("div");
  div.className = "user-message";
  div.innerText = text;
  chatWindow.appendChild(div); 
  chatWindow.scrollTop = 0;   
}

function addBotMessage(text) {
  const chatWindow = document.getElementById("chatWindow");
  const div = document.createElement("div");
  div.className = "bot-message";
  chatWindow.appendChild(div); 

  let i = 0;
  const typeWriter = () => {
    if (i < text.length) {
      div.innerHTML += text.charAt(i);
      i++;
      setTimeout(typeWriter, 40);
    }
  };
  typeWriter();

  chatWindow.scrollTop = 0;  
}

function addToHistory(entry) {
  const historyList = document.getElementById("historyList");
  if (!historyList) return;

  if (historyList.firstElementChild && historyList.firstElementChild.innerText === "No chats yet") {
    historyList.innerHTML = "";
  }

  const li = document.createElement("li");
  li.textContent = entry;
  historyList.appendChild(li);
}

const form = document.getElementById("eligibilityForm");
if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();
    const score = Math.floor(Math.random() * 100) + 1;
    document.getElementById("eligibilityScore").innerText = score + "%";
    document.getElementById("resultBox").classList.remove("hidden");

    const schemes = ["Scholarship Scheme", "Healthcare Assistance", "Housing Subsidy"];
    const list = document.getElementById("schemesList");
    list.innerHTML = "";
    schemes.forEach(s => {
      const li = document.createElement("li");
      li.textContent = s;
      list.appendChild(li);
    });
  });
}
