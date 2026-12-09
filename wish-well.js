(() => {
  const form = document.getElementById("wishForm");
  if (!form) return;
  const input = document.getElementById("wishInput");
  const count = document.getElementById("wishCount");
  const response = document.getElementById("wishResponse");
  const responseText = document.getElementById("wishResponseText");
  const again = document.getElementById("wishAgain");
  const replies = [
    "One small step at a time is enough. I hope a lovely little part of this wish finds its way into your day. 🌷",
    "May this wish bring a little hope with it. Keep room for happy surprises, too. 🦋",
    "Wishes don't need to happen all at once. Be patient with yourself and enjoy the little moments along the way. 🌼",
    "Sending this wish off with a sprinkle of courage and a pocketful of sunshine. ✨",
    "Whatever today brings, I hope you find a reason to smile and something good to look forward to. 💗"
  ];
  input.addEventListener("input", () => { count.textContent = input.value.length + " / 140"; });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!input.value.trim()) { input.focus(); return; }
    responseText.textContent = replies[Math.floor(Math.random() * replies.length)];
    response.hidden = false;
    form.hidden = true;
    response.scrollIntoView({behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block:"nearest"});
  });
  again.addEventListener("click", () => {
    input.value = "";
    count.textContent = "0 / 140";
    response.hidden = true;
    form.hidden = false;
    input.focus();
  });
})();