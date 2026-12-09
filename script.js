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


// Moon surprise: a sweet friendship compliment, revealed only when she taps.
const moonRevealButton = document.getElementById("moonRevealButton");
const moonAnswer = document.getElementById("moonAnswer");
moonRevealButton.addEventListener("click", () => {
  moonAnswer.hidden = false;
  moonRevealButton.textContent = "Aww, okay! 💗";
});

// Daily notes are drawn without repeats from a local browser history.
// Each visit gets a fresh selection; morning and evening have different themes.
const morningNotes = [
  "A new day doesn't ask you to be perfect. Just give it your own little try. 🌷",
  "May today bring a kind surprise, a good laugh and one reason to feel proud.",
  "You can take things one step at a time. Little progress is still progress. ☀️",
  "Let your day begin gently. You deserve patience, kindness and a fresh start.",
  "Some lovely things happen when you give yourself room to grow. 🌱",
  "May your mind feel clear, your heart feel light and your day feel bright.",
  "You don't need to have everything figured out today. Just begin.",
  "A smile, a deep breath and a little hope — that's a lovely way to start.",
  "Your ideas matter. Your effort matters. Keep giving your dreams a chance. ✨",
  "Today is another page. Make it a kind one, in your own way.",
  "May you find beauty in small things: sunlight, music and a peaceful moment.",
  "You are allowed to learn as you go. Nobody has to know everything at once.",
  "A little courage can turn an ordinary day into a memorable one.",
  "Be gentle with yourself today. You're still learning, growing and becoming.",
  "May something make you laugh so much that you forget to check the time. 💗",
  "Start where you are, use what you have and celebrate each tiny win.",
  "You bring your own sparkle to the world. Let it show in your own way.",
  "Whatever today holds, remember to make a little space for joy.",
  "Your pace is okay. Keep moving towards the things that matter to you.",
  "Wishing you a day full of peaceful moments and unexpectedly good news."
];
const nightNotes = [
  "The day is done. Let the unfinished things wait until tomorrow. Rest well. 🌙",
  "You did enough for today. Give yourself permission to slow down.",
  "May tonight be calm, your sleep be peaceful and tomorrow feel lighter.",
  "Put the busy thoughts aside for a while. You deserve a quiet moment.",
  "Good night, Drama Princess. May your dreams be soft and full of wonder. ✨",
  "Remember to drink some water, get cosy and give yourself a proper rest.",
  "Even a small step forward is worth appreciating. Now it's time to recharge.",
  "Let today end with gratitude for one little thing that made you smile.",
  "No need to solve tomorrow tonight. Rest first; tomorrow can take its turn.",
  "Wishing you a peaceful night and a morning that feels full of possibility.",
  "You deserve care on ordinary days too. Be kind to yourself tonight. 💗",
  "May the quiet of the night bring you comfort and a lovely, restful sleep.",
  "Close the day gently. You can try again tomorrow, one step at a time.",
  "A warm blanket, a favourite thought and a little peace — good night.",
  "Whatever today was like, it is okay to leave it behind and rest now.",
  "Sleep well, Kuchuu Puchuu. Tomorrow is another chance for little joys. 🌷"
];
const bedtimeStories = [
  "Once, a tiny firefly worried that its light was too small. One evening, a lost little moth followed that glow home. The firefly learned that even a small light can make a big difference. And with that thought, the garden grew quiet under the stars.",
  "A cloud named Mellow thought it had to hurry everywhere. One day it drifted slowly over a thirsty garden and gave the flowers a gentle shower. The flowers bloomed, and Mellow discovered that moving at a calm pace can be wonderful too.",
  "At the edge of a sleepy forest, a little fox collected the day's happy moments in an imaginary jar: a bird's song, a warm patch of sunlight and a friend's wave. At bedtime, the jar glowed softly. The fox smiled, knowing small joys can fill a whole day.",
  "A paper boat sailed across a puddle after the rain. It wasn't the biggest boat or the fastest, but it carried a tiny leaf like a precious passenger. When the wind slowed, it rested beside a flower and watched the stars appear in the water.",
  "The moon couldn't find its favourite star one evening. It searched the sky until a little star twinkled from behind a cloud. 'I was here all along,' said the star. The moon smiled, and the night felt a little less empty.",
  "A sleepy library mouse loved one thing most: the quiet moment after the last page. Every night it chose a kind sentence to remember, then curled up among the books, certain that tomorrow held another story.",
  "A little lighthouse worried on a foggy night because it could not see very far. But it kept its light shining steadily. Somewhere out at sea, a boat saw the glow and found its way. The lighthouse learned that doing its small job was enough.",
  "In a garden, a shy seed thought spring would never come. The rain arrived, the sun followed, and one morning a tiny green shoot appeared. It didn't become a flower overnight, but it was already on its way."
];
const allDailyItems = [...morningNotes.map(text => ({kind:"morning",text})), ...nightNotes.map(text => ({kind:"night",text}))];
const dailyLabel = document.getElementById("dailyLabel");
const dailyHeading = document.getElementById("dailyHeading");
const dailyMessage = document.getElementById("dailyMessage");
const dailyStory = document.getElementById("dailyStory");
const newDailyButton = document.getElementById("newDailyButton");
const speakDailyButton = document.getElementById("speakDailyButton");
const historyKey = "rashiLittleWorldUsedNotesV1";
const storyHistoryKey = "rashiLittleWorldUsedStoriesV1";
function readHistory(key) {
  try { return JSON.parse(localStorage.getItem(key) || "[]"); } catch { return []; }
}
function chooseWithoutRepeat(items, key) {
  let used = readHistory(key).filter(value => items.some(item => item.text === value || item === value));
  if (used.length >= items.length) used = [];
  const available = items.filter(item => !used.includes(item.text || item));
  const choice = available[Math.floor(Math.random() * available.length)];
  used.push(choice.text || choice);
  try { localStorage.setItem(key, JSON.stringify(used)); } catch {}
  return choice;
}
function updateDailyContent() {
  const hour = new Date().getHours();
  const isNight = hour >= 18 || hour < 5;
  const pool = isNight ? nightNotes : morningNotes;
  const note = chooseWithoutRepeat(pool.map(text => ({text})), historyKey);
  dailyLabel.textContent = isNight ? "A gentle good-night note" : "A bright little morning thought";
  dailyHeading.textContent = isNight ? "Rest easy, Rashi" : "A fresh little beginning";
  dailyMessage.textContent = note.text;
  if (isNight) {
    dailyStory.textContent = "🌙 A tiny bedtime story: " + chooseWithoutRepeat(bedtimeStories, storyHistoryKey);
    dailyStory.hidden = false;
  } else {
    dailyStory.textContent = "";
    dailyStory.hidden = true;
  }
}
updateDailyContent();
newDailyButton.addEventListener("click", updateDailyContent);
speakDailyButton.addEventListener("click", () => {
  if (!("speechSynthesis" in window)) {
    dailyFootnoteFallback();
    return;
  }
  window.speechSynthesis.cancel();
  const textToRead = dailyMessage.textContent + (dailyStory.hidden ? "" : " " + dailyStory.textContent);
  const utterance = new SpeechSynthesisUtterance(textToRead);
  utterance.rate = 0.84;
  utterance.pitch = 1.16;
  utterance.volume = 0.78;
  const voices = window.speechSynthesis.getVoices();
  const gentleVoice = voices.find(voice => /female|samantha|zira|aria|jenny|susan/i.test(voice.name))
    || voices.find(voice => /^en(-|_)/i.test(voice.lang));
  if (gentleVoice) utterance.voice = gentleVoice;
  window.speechSynthesis.speak(utterance);
});
function dailyFootnoteFallback() {
  dailyLabel.textContent = "Listening isn't supported in this browser — you can still read your note. ♡";
}

// Small games.
let sunshineCount = 0;
const sunScore = document.getElementById("sunScore");
document.getElementById("sunButton").addEventListener("click", () => {
  sunshineCount += 1;
  sunScore.textContent = sunshineCount + (sunshineCount === 1 ? " sunshine collected" : " sunshine collected");
  document.getElementById("sunButton").textContent = ["☀️","🌞","✨","🌻"][sunshineCount % 4];
});
document.getElementById("sunResetButton").addEventListener("click", () => {
  sunshineCount = 0;
  sunScore.textContent = "0 sunshine collected";
  document.getElementById("sunButton").textContent = "☀️";
});
const luckyMessages = [
  "A little joy is on its way. 🍓","You deserve a peaceful pause. 🌸","A tiny win still counts. ⭐",
  "Keep a little room for surprises. 🦋","Your next smile might be closer than you think. 💗",
  "You can do hard things one small step at a time. 🌱"
];
document.querySelectorAll(".leaf-button").forEach(button => button.addEventListener("click", () => {
  const pick = luckyMessages[Math.floor(Math.random() * luckyMessages.length)];
  document.getElementById("luckyResult").textContent = pick;
}));
const moodMessages = [
  "You don't have to do everything at once. One small step is enough. 🌷",
  "A little break is allowed. Take a breath and begin again when ready. ☁️",
  "You have made it through every busy day so far. Keep being patient with yourself. 💗",
  "Find one small thing you enjoy and give it a moment today. 🎀",
  "You are learning more than you realise. Keep going at your own pace. ⭐",
  "A difficult moment is only one part of a much bigger day. 🌈",
  "You deserve the same kindness you give to other people. 🌼",
  "It's okay to pause, recharge and try again later. 🐾"
];
let moodUsed = [];
document.getElementById("moodButton").addEventListener("click", () => {
  if (moodUsed.length === moodMessages.length) moodUsed = [];
  const available = moodMessages.map((_,i)=>i).filter(i=>!moodUsed.includes(i));
  const chosen = available[Math.floor(Math.random()*available.length)];
  moodUsed.push(chosen);
  document.getElementById("moodMessage").textContent = moodMessages[chosen];
});


// Sunny also has a little roaming animation near the page controls.
// The mascot never captures taps, so all buttons remain easy to use.
const sunnyRoamer = document.getElementById("sunnyRoamer");
const sunnyDog = sunnyRoamer.querySelector(".sunny-dog");
const sunnyMovementMessages = [
  "Sunny is doing a tiny patrol! 🐾",
  "Sunny found a sunny spot beside the buttons. ☀️",
  "A little wander, then a little rest. 🐶"
];
let sunnyMessageIndex = 0;
sunnyRoamer.addEventListener("animationiteration", () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  sunnyDog.title = sunnyMovementMessages[sunnyMessageIndex];
  sunnyMessageIndex = (sunnyMessageIndex + 1) % sunnyMovementMessages.length;
});


// Sunny stays parked by the page and only takes a little stroll after an interaction.
function inviteSunnyToWalk() {
  if (!sunnyRoamer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  sunnyRoamer.classList.remove("walking");
  void sunnyRoamer.offsetWidth;
  sunnyRoamer.classList.add("walking");
  window.setTimeout(() => sunnyRoamer.classList.remove("walking"), 1300);
}
document.addEventListener("click", event => {
  if (event.target.closest("button, .song-card")) inviteSunnyToWalk();
});

// A three-step, replayable treasure hunt with a new hidden path each round.
let treasureRound = 0;
let treasureFound = 0;
let treasureTarget = Math.floor(Math.random() * 3);
const treasureResult = document.getElementById("treasureResult");
const treasureProgress = document.getElementById("treasureProgress");
const treasurePaths = document.querySelectorAll(".path-button");
function resetTreasureTrail() {
  treasureRound = 0;
  treasureFound = 0;
  treasureTarget = Math.floor(Math.random() * 3);
  treasureResult.textContent = "Sunny is ready. Pick your first path!";
  treasureProgress.textContent = "Clues: 0 / 3";
  treasurePaths.forEach(button => { button.disabled = false; button.textContent = ["🌸","⭐","🌙"][Number(button.dataset.path)]; });
}
treasurePaths.forEach(button => button.addEventListener("click", () => {
  if (treasureRound >= 3) return;
  const pick = Number(button.dataset.path);
  if (pick === treasureTarget) {
    treasureFound++;
    treasureResult.textContent = ["You found a tiny paw-print! Sunny is proud of you. 🐾","Another clue! The treasure trail is glowing. ✨","You found the last clue — Sunny's treasure box is yours! 🎁"][treasureRound];
    button.textContent = "🐾";
  } else {
    treasureResult.textContent = ["Not this path — Sunny spotted something sparkling nearby!","Almost! Try another little adventure next round.","A tiny detour! The trail continues. 🌷"][treasureRound];
  }
  treasureRound++;
  treasureProgress.textContent = "Clues: " + treasureFound + " / 3";
  treasureTarget = Math.floor(Math.random() * 3);
  if (treasureRound === 3) {
    treasureResult.textContent = "Trail complete! You found " + treasureFound + " of 3 paw-prints. " + (treasureFound === 3 ? "Perfect treasure hunter! 🏆" : "Sunny says: let's try again! 🐶");
    treasurePaths.forEach(item => item.disabled = true);
  }
}));
document.getElementById("treasureReset").addEventListener("click", resetTreasureTrail);
