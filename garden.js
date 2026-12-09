(() => {
  const flowers = [...document.querySelectorAll(".garden-flower")];
  if (!flowers.length) return;
  const notes = [
    {icon:"🌷",label:"A NOTE ABOUT KINDNESS",title:"Kindness looks lovely on you.",message:"A small kind word or thoughtful moment can brighten someone's whole day. Keep sharing that gentle energy."},
    {icon:"🌸",label:"A NOTE ABOUT GIGGLES",title:"Never underestimate a good giggle!",message:"May you always find silly little reasons to laugh, even on an ordinary day. A happy giggle is its own kind of magic."},
    {icon:"🌼",label:"A LITTLE SUNSHINE",title:"You bring your own sunshine.",message:"Cloudy days come and go. Keep a little hope nearby and remember that brighter moments can grow from tiny beginnings."},
    {icon:"🪻",label:"A NOTE ABOUT COURAGE",title:"Brave can be quiet, too.",message:"Trying again, asking for help, or taking one small step takes courage. You don't have to do everything all at once."},
    {icon:"🌺",label:"A GARDEN SURPRISE",title:"A tiny surprise just for today!",message:"Here's your reminder to make room for something fun: a favourite song, a peaceful break, or a moment that makes you smile."}
  ];
  const found = new Set();
  const icon = document.getElementById("discoveryIcon");
  const label = document.getElementById("discoveryLabel");
  const title = document.getElementById("discoveryTitle");
  const message = document.getElementById("discoveryMessage");
  const bar = document.getElementById("gardenProgressBar");
  const progress = document.getElementById("gardenProgressText");
  function updateProgress() {
    const count = found.size;
    bar.style.width = (count / flowers.length * 100) + "%";
    progress.textContent = count + " of " + flowers.length + " flowers discovered";
    if (count === flowers.length) label.textContent = "THE WHOLE GARDEN IS BLOOMING!";
  }
  flowers.forEach((button) => {
    button.addEventListener("click", () => {
      const item = notes[Number(button.dataset.flower)];
      if (!item) return;
      button.classList.add("bloomed");
      button.setAttribute("aria-pressed", "true");
      found.add(button.dataset.flower);
      icon.textContent = item.icon;
      label.textContent = item.label;
      title.textContent = item.title;
      message.textContent = item.message;
      updateProgress();
    });
  });
  document.getElementById("gardenReset").addEventListener("click", () => {
    found.clear();
    flowers.forEach((button) => {
      button.classList.remove("bloomed");
      button.setAttribute("aria-pressed", "false");
    });
    icon.textContent = "🦋";
    label.textContent = "A LITTLE GARDEN NOTE";
    title.textContent = "The garden is waiting...";
    message.textContent = "Choose any flower above to uncover its surprise. You can visit every flower!";
    updateProgress();
  });
  flowers.forEach(button => button.setAttribute("aria-pressed","false"));
  updateProgress();

  const chest = document.getElementById("treasureChest");
  const treasure = document.getElementById("treasureContents");
  const unlocked = document.getElementById("treasureUnlocked");
  if (chest && treasure) {
    chest.addEventListener("click", () => {
      const opening = chest.getAttribute("aria-expanded") !== "true";
      chest.setAttribute("aria-expanded", String(opening));
      treasure.hidden = !opening;
      chest.querySelector(".chest-art").textContent = opening ? "🗝️" : "🧰";
      chest.querySelector("strong").textContent = opening ? "Close the treasure chest" : "Open the treasure chest";
      chest.querySelector("small").textContent = opening ? "Your keepsakes are safe inside" : "Tap to discover three little keepsakes";
      unlocked.textContent = opening ? "Treasure found! Three little keepsakes for your day. ✨" : "";
    });
  }
})();