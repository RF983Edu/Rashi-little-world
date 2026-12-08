const welcomeScreen = document.getElementById("welcomeScreen");
const worldScreen = document.getElementById("worldScreen");
const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const response = document.getElementById("response");

const gentleReplies = [
  "No worries! The little world isn't going anywhere. ♡",
  "Maybe another time? That's completely okay. 🌷",
  "No pressure at all — you get to choose. ✨"
];
let replyIndex = 0;

yesButton.addEventListener("click", () => {
  welcomeScreen.classList.add("hidden");
  worldScreen.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

noButton.addEventListener("click", () => {
  response.textContent = gentleReplies[replyIndex];
  replyIndex = (replyIndex + 1) % gentleReplies.length;
});