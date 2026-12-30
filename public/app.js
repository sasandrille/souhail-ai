const form = document.querySelector("form");
const input = document.querySelector("input");
const chat = document.querySelector("#chat");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const message = input.value.trim();
  if (!message) return;

  chat.innerHTML += `<p><b>Toi :</b> ${message}</p>`;
  input.value = "";

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message })
    });

    const data = await response.json();

    chat.innerHTML += `<p><b>SOUHAIL AI :</b> ${
      data.reply || data.error || "Aucune réponse."
    }</p>`;
  } catch {
    chat.innerHTML += "<p>Erreur de connexion au serveur.</p>";
  }
});
