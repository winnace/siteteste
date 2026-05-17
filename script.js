const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  mainNav.classList.toggle("show");
});

const copyButton = document.getElementById("copyIp");
const copyFeedback = document.getElementById("copyFeedback");
const redmIp = "connect teu.ip.aqui:30120";

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(redmIp);
    copyFeedback.textContent = "IP copiado para a area de transferencia.";
  } catch (error) {
    copyFeedback.textContent = "Nao foi possivel copiar automaticamente. Copia manualmente: " + redmIp;
  }
});
