// Einstellungen für den Website-Chatbot (vorher als Inline-Skript in jeder Seite).
// Ausgelagert, damit die Content-Security-Policy ohne 'unsafe-inline' für Skripte auskommt.
window.SK_CHAT_CONFIG = {
  workerUrl: "https://schulkueche-chatbot.sven-lng19.workers.dev",
  datenschutzUrl: "datenschutz.html"
};
