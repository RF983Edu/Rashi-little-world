const buddy=document.querySelector(".buddy-widget"),message=document.querySelector(".buddy-message");const tips=["Hi Rashi! Tap me if you need a tiny tour. 🐾","The photo corner has three little snapshots! 📸","There's a collection of your silly nicknames here. 🎀","Take your time exploring. 🌷"];let tip=0;document.querySelector(".buddy-toggle").addEventListener("click",()=>{message.textContent=tips[tip++%tips.length];buddy.classList.remove("dismissed")});document.querySelector(".buddy-close").addEventListener("click",()=>buddy.classList.add("dismissed"));document.addEventListener("click",e=>{if(e.target.closest("button")){const dog=document.querySelector(".sunny-roamer");dog.classList.remove("walking");void dog.offsetWidth;dog.classList.add("walking");setTimeout(()=>dog.classList.remove("walking"),1300)}});const daily=["A new day doesn't ask you to be perfect. Just give it your own little try. 🌷","You can take things one step at a time. Little progress is still progress. ☀️","May your day bring a kind surprise and a good laugh. 💗","Be gentle with yourself. You're still learning and growing. 🌱"];function newNote(){const n=daily[Math.floor(Math.random()*daily.length)];document.getElementById("dailyMessage").textContent=n;if(document.getElementById("dailyLabel"))document.getElementById("dailyLabel").textContent="A fresh little thought";}const fresh=document.getElementById("newDailyButton");if(fresh)fresh.addEventListener("click",newNote);const listen=document.getElementById("speakDailyButton");if(listen)listen.addEventListener("click",()=>{if(!("speechSynthesis"in window))return;const u=new SpeechSynthesisUtterance(document.getElementById("dailyMessage").textContent);u.rate=.84;u.pitch=1.12;u.volume=.75;window.speechSynthesis.cancel();window.speechSynthesis.speak(u)});let score=0;const sun=document.getElementById("sunButton");if(sun){sun.addEventListener("click",()=>{score++;document.getElementById("sunScore").textContent=score+" sunshine collected"});document.getElementById("sunResetButton").addEventListener("click",()=>{score=0;document.getElementById("sunScore").textContent="0 sunshine collected"})}const lucky=["A little joy is on its way. 🍓","You deserve a peaceful pause. 🌸","A tiny win still counts. ⭐","Keep a little room for surprises. 🦋"];document.querySelectorAll(".leaf-button").forEach(b=>b.addEventListener("click",()=>document.getElementById("luckyResult").textContent=lucky[Math.floor(Math.random()*lucky.length)]));const moods=["One small step is enough. 🌷","Take a breath and begin again when ready. ☁️","You deserve kindness, including from yourself. 💗"];const mood=document.getElementById("moodButton");if(mood)mood.addEventListener("click",()=>document.getElementById("moodMessage").textContent=moods[Math.floor(Math.random()*moods.length)]);let round=0,found=0,target=Math.floor(Math.random()*3);const paths=document.querySelectorAll(".path-button");function reset(){round=0;found=0;target=Math.floor(Math.random()*3);document.getElementById("treasureResult").textContent="Sunny is ready. Pick your first path!";document.getElementById("treasureProgress").textContent="Clues: 0 / 3";paths.forEach((b,i)=>{b.disabled=false;b.textContent=["🌸","⭐","🌙"][i]})}paths.forEach(b=>b.addEventListener("click",()=>{if(round>=3)return;if(Number(b.dataset.path)===target){found++;b.textContent="🐾"}document.getElementById("treasureResult").textContent="Round "+(round+1)+" complete! Sunny says keep going. 🐾";round++;document.getElementById("treasureProgress").textContent="Clues: "+found+" / 3";target=Math.floor(Math.random()*3);if(round===3){document.getElementById("treasureResult").textContent="Trail complete! You found "+found+" of 3 paw-prints. 🏆";paths.forEach(x=>x.disabled=true)}}));const resetBtn=document.getElementById("treasureReset");if(resetBtn)resetBtn.addEventListener("click",reset);

/* Games: independent, reset-safe game controllers */
const memoryBoard=document.getElementById("memoryBoard");
if(memoryBoard){
  const symbols=["🌻","🐾","🎀","🌈"];
  let deck=[],opened=[],matched=new Set(),moves=0,locked=false,hideTimer=null;
  const status=document.getElementById("memoryStatus"),result=document.getElementById("memoryResult");
  const cards=[...memoryBoard.querySelectorAll(".memory-card")];
  function shuffleDeck(items){for(let i=items.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[items[i],items[j]]=[items[j],items[i]];}return items;}
  function updateStatus(){status.textContent="Matches: "+(matched.size/2)+" / 4 · Moves: "+moves;}
  function resetMemory(){
    if(hideTimer!==null){clearTimeout(hideTimer);hideTimer=null;}
    deck=shuffleDeck([...symbols,...symbols]);opened=[];matched=new Set();moves=0;locked=false;
    cards.forEach((card,i)=>{card.disabled=false;card.classList.remove("revealed","matched");card.textContent="?";card.setAttribute("aria-label","Hidden card "+(i+1));});
    updateStatus();result.textContent="Every pair you find brings the garden to life. 🌼";
  }
  memoryBoard.addEventListener("click",event=>{
    const card=event.target.closest(".memory-card");
    if(!card||locked||card.disabled)return;
    const index=cards.indexOf(card);
    if(index<0||matched.has(index)||opened.includes(index))return;
    card.classList.add("revealed");card.textContent=deck[index];card.setAttribute("aria-label","Card "+(index+1)+": "+deck[index]);opened.push(index);
    if(opened.length!==2)return;
    moves++;updateStatus();
    const [first,second]=opened;
    if(deck[first]===deck[second]){
      matched.add(first);matched.add(second);
      [first,second].forEach(i=>{cards[i].classList.add("matched");cards[i].disabled=true;});
      opened=[];
      if(matched.size===cards.length)result.textContent="Garden complete! All four pairs found in "+moves+" moves. Brilliant memory! 🌸";
    }else{
      locked=true;result.textContent="Not a pair this time—remember their places!";
      hideTimer=setTimeout(()=>{
        [first,second].forEach(i=>{cards[i].classList.remove("revealed");cards[i].textContent="?";cards[i].setAttribute("aria-label","Hidden card "+(i+1));});
        opened=[];locked=false;hideTimer=null;
      },850);
    }
  });
  document.getElementById("memoryReset").addEventListener("click",resetMemory);
  resetMemory();
}

const wordCheck=document.getElementById("wordCheck");
if(wordCheck){
  const puzzles=[
    {word:"KIND",mix:"DINK",hint:"Treating people gently.",extra:"It starts with K."},
    {word:"BRAVE",mix:"VABRE",hint:"Trying even when something feels difficult.",extra:"It starts with B."},
    {word:"SMILE",mix:"LIMES",hint:"A happy expression.",extra:"It starts with S."},
    {word:"DREAM",mix:"MERAD",hint:"Something you hope to do or become.",extra:"It starts with D."}
  ];
  let index=0,solved=false,finished=false,hintLevel=0;
  const input=document.getElementById("wordAnswer"),hint=document.getElementById("wordHint"),result=document.getElementById("wordResult"),hintButton=document.getElementById("wordHintButton");
  function renderWord(){
    const puzzle=puzzles[index];solved=false;hintLevel=0;finished=false;
    document.getElementById("wordRound").textContent="Puzzle "+(index+1)+" of "+puzzles.length;
    document.getElementById("scrambledWord").textContent=puzzle.mix;
    hint.textContent="Hint: "+puzzle.hint;input.value="";input.disabled=false;wordCheck.disabled=false;wordCheck.textContent="Check word";hintButton.disabled=false;result.textContent="You've got this!";
  }
  function completeWords(){
    finished=true;input.disabled=true;wordCheck.disabled=true;hintButton.disabled=true;
    result.textContent="You solved all four words. Keep being kind, brave and curious! 🌷";
    document.getElementById("wordRound").textContent="All 4 puzzles complete ✓";
  }
  wordCheck.addEventListener("click",()=>{
    if(finished)return;
    if(solved){if(index===puzzles.length-1){completeWords();return;}index++;renderWord();return;}
    const answer=input.value.toUpperCase().replace(/\s+/g,"");
    if(answer!==puzzles[index].word){result.textContent="Not quite—try rearranging the letters. You can do it!";input.focus();return;}
    solved=true;input.disabled=true;hintButton.disabled=true;result.textContent="Correct! "+puzzles[index].word+" is a lovely word to keep close. ✨";
    wordCheck.textContent=index===puzzles.length-1?"Finish":"Next puzzle";
  });
  input.addEventListener("keydown",event=>{if(event.key==="Enter"){event.preventDefault();wordCheck.click();}});
  hintButton.addEventListener("click",()=>{
    if(hintLevel===0){hint.textContent="Hint: "+puzzles[index].extra;hintLevel=1;}
    else{hint.textContent="Hint: The word has "+puzzles[index].word.length+" letters. "+puzzles[index].extra;}
  });
  renderWord();
}

const choiceBox=document.getElementById("choiceOptions");
if(choiceBox){
  const situations=[
    {q:"A friend seems quiet today. What could you do?",a:[
      ["Ask gently if they'd like to talk.","A gentle check-in shows care while letting them choose whether to share.",true],
      ["Insist they tell you what's wrong.","People may need time. Asking is helpful; insisting can feel uncomfortable.",false],
      ["Give them space and check in later.","Giving space can be thoughtful too. You can still let them know you're there.",true]
    ]},
    {q:"You made a mistake on a school task. What's a helpful next step?",a:[
      ["Hide it and hope nobody notices.","Avoiding it can make it harder to fix.",false],
      ["See what went wrong and try to correct it.","Great approach! Mistakes can teach you what to try differently next time.",true],
      ["Decide you're just bad at the subject.","One mistake doesn't define what you can learn.",false]
    ]},
    {q:"Someone shares good news with you. How might you respond?",a:[
      ["Listen and celebrate with them.","Being happy for someone helps them feel heard and supported.",true],
      ["Change the topic quickly.","A little attention can make their moment feel valued.",false],
      ["Compare it with your own achievement.","You can share your news later; first, give them their moment.",false]
    ]},
    {q:"You have several things to do and feel overwhelmed. What's a sensible choice?",a:[
      ["Try to do everything at once.","Doing too much at once can make it harder to focus.",false],
      ["Pick one small task and begin there.","A manageable first step can make a big task feel easier.",true],
      ["Give up on the whole day.","A pause is okay. You can restart with one small step.",false]
    ]}
  ];
  let position=0,score=0,answered=false,complete=false;
  const feedback=document.getElementById("choiceFeedback"),next=document.getElementById("choiceNext"),progress=document.getElementById("choiceProgress");
  function renderChoice(){
    answered=false;complete=false;progress.textContent="Situation "+(position+1)+" of "+situations.length+" · Thoughtful choices: "+score;
    document.getElementById("choiceQuestion").textContent=situations[position].q;
    choiceBox.replaceChildren();
    situations[position].a.forEach((option,i)=>{
      const button=document.createElement("button");button.type="button";button.className="choice-option";button.dataset.choice=String(i);button.textContent=option[0];choiceBox.appendChild(button);
    });
    feedback.textContent="Choose the response that feels thoughtful to you.";next.disabled=true;next.textContent=position===situations.length-1?"See result":"Next situation";
  }
  choiceBox.addEventListener("click",event=>{
    const button=event.target.closest(".choice-option");if(!button||answered||complete)return;
    answered=true;const option=situations[position].a[Number(button.dataset.choice)];
    if(option[2])score++;
    feedback.textContent=option[1];choiceBox.querySelectorAll("button").forEach(b=>{b.disabled=true;});
    button.classList.add("chosen");progress.textContent="Situation "+(position+1)+" of "+situations.length+" · Thoughtful choices: "+score;next.disabled=false;
  });
  next.addEventListener("click",()=>{
    if(!answered)return;
    if(position===situations.length-1){
      if(!complete){complete=true;progress.textContent="Quest complete · "+score+" thoughtful choices";feedback.textContent="You explored all four situations and found "+score+" thoughtful responses. There can be more than one kind way forward. 💛";next.textContent="Play again";next.disabled=false;return;}
    }
    if(complete){position=0;score=0;}else position++;
    renderChoice();
  });
  renderChoice();
}

const makePlan=document.getElementById("makePlan");
if(makePlan){
  const picked={};const plan=document.getElementById("resetPlan");
  function updatePlanState(){makePlan.disabled=[0,1,2].some(step=>!picked[step]);}
  document.querySelectorAll(".reset-options button").forEach(button=>{
    button.addEventListener("click",()=>{
      const step=Number(button.dataset.step);picked[step]=button.dataset.value;
      document.querySelectorAll('.reset-options button[data-step="'+step+'"]').forEach(option=>option.classList.toggle("selected",option===button));
      plan.textContent="Step "+(step+1)+" selected ✓ Choose the remaining steps to build your plan.";
      updatePlanState();
    });
  });
  makePlan.addEventListener("click",()=>{
    if([0,1,2].some(step=>!picked[step]))return;
    const heading=document.createElement("strong");heading.textContent="Your little reset plan";
    const list=document.createElement("ol");
    [0,1,2].forEach(step=>{const item=document.createElement("li");item.textContent=picked[step];list.appendChild(item);});
    const note=document.createElement("p");note.textContent="That's a thoughtful little plan. Adjust it to what you need today. 🌱";
    plan.replaceChildren(heading,list,note);
  });
  document.getElementById("resetChoices").addEventListener("click",()=>{
    [0,1,2].forEach(step=>delete picked[step]);
    document.querySelectorAll(".reset-options button").forEach(button=>button.classList.remove("selected"));
    plan.textContent="Your plan will appear here when you've chosen all three.";updatePlanState();
  });
  updatePlanState();
}
