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
let noClicks = 0;

yesButton.addEventListener("click", () => {
  welcomeScreen.classList.add("hidden");
  worldScreen.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

noButton.addEventListener("click", () => {
  response.textContent = gentleReplies[replyIndex];
  replyIndex = (replyIndex + 1) % gentleReplies.length;
  noClicks += 1;

  const scale = Math.max(0, 1 - noClicks * 0.25);
  noButton.style.transform = `scale(${scale})`;
  noButton.style.opacity = String(scale);
  noButton.style.pointerEvents = scale === 0 ? "none" : "auto";

  if (noClicks >= 4) {
    noButton.hidden = true;
    response.textContent = "The Maybe later button went on a tiny adventure! You can always close this page whenever you like. ♡";
  }
});

// Sunny, the golden retriever helper stays available throughout the site.
const buddyWidget = document.getElementById("buddyWidget");
const buddyMessage = document.getElementById("buddyMessage");
const buddyToggle = document.getElementById("buddyToggle");
const buddyClose = document.getElementById("buddyClose");
const buddyTips = [
  "Hi Rashi! Tap me if you need a tiny tour. 🐾",
  "Psst… the photo corner has three little snapshots! 📸",
  "There's a whole collection of your silly nicknames here. 🎀",
  "Take your time exploring. This little world is just for a smile. 🌷",
  "Remember to check out the little reminders too! ✨"
];
let buddyTipIndex = 0;

buddyToggle.addEventListener("click", () => {
  buddyMessage.textContent = buddyTips[buddyTipIndex];
  buddyTipIndex = (buddyTipIndex + 1) % buddyTips.length;
  buddyWidget.classList.remove("dismissed");
});
buddyClose.addEventListener("click", () => {
  buddyWidget.classList.add("dismissed");
});
