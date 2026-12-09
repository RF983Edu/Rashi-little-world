/* Quest board: badges are stored only in this browser on this device. */
(()=>{
  const panel=document.getElementById("questBadges");
  if(!panel)return;
  const key="rashiLittleWorldGameBadgesV1";
  const names={memory:"Memory Master",words:"Word Wonder",choices:"Kindness Star",reset:"Fresh Start"};
  let earned={};
  try{const saved=JSON.parse(localStorage.getItem(key)||"{}");if(saved&&typeof saved==="object")earned=saved;}catch(_){earned={};}
  const score=document.getElementById("questScore"),fill=document.getElementById("questProgressFill"),bar=document.getElementById("questProgress"),message=document.getElementById("questMessage");
  function render(){
    const count=Object.keys(names).filter(id=>earned[id]).length;
    score.textContent=count+" / 4";
    fill.style.width=(count/4*100)+"%";
    bar.setAttribute("aria-valuenow",String(count));
    panel.querySelectorAll("[data-quest]").forEach(card=>{
      const done=!!earned[card.dataset.quest];card.classList.toggle("earned",done);
      card.querySelector("em").textContent=done?"Badge earned ✓":"Locked";
    });
    message.textContent=count===4?"All four badges collected! You've completed the little adventure. 🌟":count?count+" badge"+(count===1?"":"s")+" earned. Keep exploring at your own pace!":"Your adventure begins with the first game. Have fun!";
    try{localStorage.setItem(key,JSON.stringify(earned));}catch(_){}
  }
  function award(id){
    if(!names[id]||earned[id])return;
    earned[id]=true;render();
  }
  function watch(id,element,predicate){
    if(!element)return;
    const check=()=>{if(predicate(element))award(id);};
    new MutationObserver(check).observe(element,{childList:true,subtree:true,characterData:true,attributes:true});
    check();
  }
  watch("memory",document.getElementById("memoryResult"),el=>el.textContent.includes("Garden complete!"));
  watch("words",document.getElementById("wordRound"),el=>el.textContent.includes("All 4 puzzles complete"));
  watch("choices",document.getElementById("choiceProgress"),el=>el.textContent.includes("Quest complete"));
  watch("reset",document.getElementById("resetPlan"),el=>!!el.querySelector("ol")&&el.textContent.includes("Your little reset plan"));
  document.getElementById("questReset").addEventListener("click",()=>{
    earned={};try{localStorage.removeItem(key);}catch(_){}
    render();
  });
  render();
})();
