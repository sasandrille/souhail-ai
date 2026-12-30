const form = document.getElementById("chat-form");
const input = document.getElementById("message");
const messages = document.getElementById("messages");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const message = input.value.trim();
  if (!message) return;

  messages.innerHTML += `<p><strong>Toi :</strong> ${message.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}</p>`;
  input.value = "";

  const loading = document.createElement("p");
  loading.textContent = "SOUHAIL AI réfléchit...";
  messages.appendChild(loading);

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message })
    });

    const data = await response.json();
    loading.textContent = data.reply || data.error || "Une erreur est survenue.";
  } catch (error) {
    loading.textContent = "Le serveur IA n'est pas encore connecté.";
  }
});
