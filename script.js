const $=id=>document.getElementById(id);let step=0,score=0,selected=new Set(),mix=0,steamTimer=null,soundOn=true;
const stages=[["GET READY!","👩🏻‍🍳","Welcome to your bakery!","Hi baker! Let's make something yummy!","Siapkan bahan-bahan untuk membuat steamed banana cake."],["PREPARE!","🧺","Collect your ingredients!","Great! Tap every ingredient and put it on the counter.","Tap all 6 ingredients to prepare your cooking station."],["MASH!","🍌","Mash the bananas!","Mash, mash, mash! Make it nice and smooth!","Klik pisang berulang kali sampai berubah menjadi puree."],["MIX!","🥣","Mix the batter!","Keep stirring! You're doing great!","Gerakkan mouse atau jari memutar di dalam mangkuk."],["MEASURE!","🥄","Add the right amount!","A perfect recipe needs perfect measurements!","Pilih takaran yang benar untuk setiap bahan."],["STEAM!","♨️","Steam your cake!","Almost there! Let's cook it until fluffy!","Tekan tombol steam dan tunggu sampai kue matang."],["DECORATE!","🍓","Make it beautiful!","Wow! Time to add your own sweet touch!","Pilih topping untuk menghias banana cake." ]];
function sound(){if(!soundOn)return;try{let c=new(window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=660;g.gain.setValueAtTime(.04,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.12);o.start();o.stop(c.currentTime+.12)}catch(e){}}
function hud(){let p=Math.round(Math.max(0,step-1)/6*100);$("progressFill").style.width=p+"%";$("progressCount").textContent=p+"%";$("stageNo").textContent="DAY 1 · STEP "+Math.min(step+1,6)+"/6";$("score").textContent=String(score).padStart(3,"0")}
function setStage(){clearInterval(steamTimer);selected.clear();let s=stages[step];$("stageName").textContent=s[0];$("instructionIcon").textContent=s[1];$("title").textContent=s[2];$("description").textContent=s[4];$("speech").textContent=s[3];$("stepLabel").textContent="COOKING MISSION · "+(step+1);$("taskProgress").textContent="STEP "+(step+1)+" / 6";hud();$("propLeft").textContent=["🧺","🍌","🥄","🥚","🌾","♨️"][Math.min(step,5)];$("propRight").textContent=["🥣","🥣","🥣","🥣","🥣","🧁"][Math.min(step,5)];$("mainProp").textContent=["🍌","🧺","🍌","🥣","🌾","♨️","🎂"][step];if(step===0)intro();if(step===1)prepare();if(step===2)mash();if(step===3)mixing();if(step===4)measure();if(step===5)steam();if(step===6)decorate()}
function intro(){$("interaction").innerHTML='<button type="button" class="big-button" id="go" onclick="window.startSweetBakery()">LET\'S COOK! <span>➜</span></button>';$("hint").textContent="Selesaikan enam mini game untuk menjadi master baker."}
function prepare(){let data=[["🍌","Pisang","300 g"],["🥚","Telur","2 pcs"],["🍚","Gula","100 g"],["🌾","Tepung","150 g"],["🫗","Minyak","60 ml"],["✨","Baking powder","1 sdt"]];$("interaction").innerHTML='<div class="taskbar"><i id="bar"></i></div><div class="ingredient-grid">'+data.map((x,i)=>'<button class="ingredient" data-i="'+i+'"><span>'+x[0]+'</span>'+x[1]+'<small>'+x[2]+'</small></button>').join("")+'</div>';$("hint").textContent="Tap each ingredient to place it on the counter.";document.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{let i=+b.dataset.i;if(selected.has(i))return;selected.add(i);b.classList.add("done");b.innerHTML=b.innerHTML.replace("</button>",'');$("bar").style.width=selected.size/6*100+"%";sound();if(selected.size===6)setTimeout(()=>advance(100),500)})}
function mash(){$("interaction").innerHTML='<div class="action-row"><button class="round-action" id="mashBtn">🍌</button><div style="align-self:center;text-align:left"><b id="count">0 / 8</b><div class="meter"><i id="bar"></i></div><small>Tap to mash!</small></div></div>';$("hint").textContent="Klik pisang sampai halus.";let n=0;$("mashBtn").onclick=()=>{n++;$("count").textContent=Math.min(n,8)+" / 8";$("bar").style.width=n/8*100+"%";$("mashBtn").textContent=n>=8?"🥣":"🍌";$("mainProp").classList.add("pop");setTimeout(()=>$("mainProp").classList.remove("pop"),130);sound();if(n>=8)setTimeout(()=>advance(100),350)}}
function mixing(){$("interaction").innerHTML='<div class="mix-target" id="bowl" aria-label="Stir the batter">🥣</div><div class="meter"><i id="bar"></i></div><div style="text-align:center;font-size:10px;font-weight:900;color:#ad8878" id="count">0 / 12 STIRS</div>';$("hint").textContent="Drag around the bowl in circles with your mouse or finger.";mix=0;let last=0;let bowl=$("bowl");bowl.addEventListener("pointermove",e=>{if(!(e.buttons||e.pointerType==="touch"))return;let r=bowl.getBoundingClientRect(),a=Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2);if(last&&Math.abs(a-last)>.45){mix++;$("count").textContent=Math.min(mix,12)+" / 12 STIRS";$("bar").style.width=Math.min(100,mix/12*100)+"%";bowl.style.transform="rotate("+mix*9+"deg)";sound();if(mix>=12)setTimeout(()=>advance(100),350)}last=a})}
function measure(){let q=[["Flour","150 g",["100 g","150 g","250 g"]],["Sugar","100 g",["50 g","100 g","200 g"]],["Baking powder","1 tsp",["1 tbsp","1 tsp","3 tsp"]]];$("interaction").innerHTML=q.map((x,i)=>'<div style="text-align:center;margin:8px"><b style="font-size:11px">'+x[0]+'</b><div class="measure-options">'+x[2].map((v,j)=>'<button data-q="'+i+'" data-a="'+(v===x[1]?1:0)+'">'+v+'</button>').join("")+'</div></div>').join("")+'<div id="measureMsg" style="text-align:center;font-size:10px;color:#ad8878">Choose the correct measurement for all ingredients.</div>';$("hint").textContent="Pilih takaran sesuai resep.";document.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{let i=+b.dataset.q;if(selected.has(i))return;if(b.dataset.a==="1"){selected.add(i);b.classList.add("good");document.querySelectorAll('[data-q="'+i+'"]').forEach(x=>x.disabled=true);$("measureMsg").textContent=selected.size+" / 3 correct";sound();if(selected.size===3)setTimeout(()=>advance(120),500)}else{$("measureMsg").textContent="Oops! Check the recipe and try again.";b.style.borderColor="#e58f91"}})}
function steam(){$("interaction").innerHTML='<div class="steam-control"><div class="steam-pot">♨️<div style="font-size:12px;text-align:center">STEAMER</div></div><div class="temperature"><b id="steamLabel">READY TO STEAM</b><div class="meter"><i id="bar"></i></div><button class="big-button" id="steamBtn">START STEAMING</button></div></div>';$("hint").textContent="Let the cake steam until the progress bar is full.";let n=0;$("steamBtn").onclick=()=>{$("steamBtn").disabled=true;$("steamBtn").textContent="COOKING...";steamTimer=setInterval(()=>{n++;$("bar").style.width=n/8*100+"%";$("steamLabel").textContent="STEAMING "+Math.round(n/8*100)+"%";if(n>=8){clearInterval(steamTimer);$("steamLabel").textContent="PERFECTLY COOKED!";$("steamBtn").disabled=false;$("steamBtn").textContent="TAKE OUT CAKE";$("steamBtn").onclick=()=>advance(120)}},450)}}
function decorate(){let t=[["🍓","Strawberry"],["🍫","Chocolate"],["🍒","Cherry"],["🫐","Blueberry"],["🥥","Coconut"],["🍯","Honey"]];$("interaction").innerHTML='<div style="text-align:center;font-size:58px;margin-bottom:10px" id="cake">🎂<div id="garnish" style="font-size:22px;letter-spacing:5px;min-height:28px"></div></div><div class="toppings">'+t.map((x,i)=>'<button class="topping" data-t="'+i+'" title="'+x[1]+'">'+x[0]+'</button>').join("")+'</div><div style="text-align:center;margin-top:12px"><button class="big-button" id="serve" disabled>SERVE MY CAKE ♡</button></div>';$("hint").textContent="Pilih minimal dua topping untuk menghias kue.";document.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{let i=+b.dataset.t;if(selected.has(i)){selected.delete(i);b.classList.remove("selected")}else{selected.add(i);b.classList.add("selected")}$("garnish").textContent=[...selected].map(x=>t[x][0]).join(" ");$("serve").disabled=selected.size<2;sound()});$("serve").onclick=()=>{score+=selected.size*10;complete()}}
function advance(points){score+=points;step++;setStage()}
// Explicit public entry point for the independent start-button fallback.
window.startSweetBakery=function(){
 try{
  if(step!==0)return false;
  score+=10;step=1;setStage();
  return true;
 }catch(err){
  const box=document.getElementById("description");
  if(box)box.textContent="Game error: "+(err&&err.message?err.message:String(err));
  console.error("Sweet Bakery start error:",err);
  return false;
 }
};
// Capture start activation even when the button is recreated by the game UI.
document.addEventListener("click",function(e){
 const button=e.target&&e.target.closest?e.target.closest("#go,#startBtn"):null;
 if(!button)return;
 e.preventDefault();
 e.stopPropagation();
 window.startSweetBakery();
},true);
let customersServed=0,coins=0,queue=[],patienceTimer=null;
const products=[["🍰","Banana Cake",35],["🧁","Cupcake",20],["🍩","Donut",18],["🥐","Croissant",25],["🍪","Cookies",15],["☕","Coffee",12]];
const guests=[["👩🏻","Mia"],["👨🏽","Leo"],["👵🏻","Nana"],["👩🏾","Ayu"],["👨🏻","Ben"],["👩🏼","Lily"],["👨🏾","Kai"],["👩🏻‍🦰","Emma"],["🧔🏻","Noah"],["👩🏽","Zara"],["👨🏼","Evan"],["👩🏿","Nia"]];
function openShop(){ $("modal").classList.add("hidden");queue=Array.from({length:10},(_,i)=>{let g=guests[i%guests.length],p=products[(i*3+Math.floor(i/2))%products.length];return {name:g[1],face:g[0],product:p[1],emoji:p[0],price:p[2],patience:100}});customersServed=0;coins=0;showCustomer();$("customerQueue").scrollIntoView({behavior:"smooth",block:"center"});}
function drawQueue(){let visible=queue.slice(0,8);$("waitingCount").textContent=queue.length;$("queuePeople").innerHTML=visible.length?visible.map((c,i)=>'<div class="queue-person '+(i===0?"current":"")+'"><span class="avatar">'+c.face+'</span><small>'+(i===0?"NOW":c.name)+'</small></div>').join(""):'<span class="queue-empty">🎉 All customers served! The line is empty.</span>';}
function showCustomer(){clearInterval(patienceTimer);hud();drawQueue();$("stageName").textContent="CUSTOMER RUSH";$("stageNo").textContent="BAKERY · SERVICE";$("progressFill").style.width=(customersServed/10*100)+"%";$("progressCount").textContent=customersServed+"/10";$("instructionIcon").textContent="🛎️";$("stepLabel").textContent="CUSTOMER SERVICE";if(!queue.length){finishShop();return;}let c=queue[0];$("title").textContent="Serve "+c.name+"!";$("description").textContent=c.face+" "+c.name+" is waiting at the counter. Find the correct order!";$("speech").textContent="Hello! I'd like "+c.product+" please!";$("mainProp").textContent=c.emoji;$("propLeft").textContent="🛍️";$("propRight").textContent="💰";$("taskProgress").textContent="CUSTOMER "+(customersServed+1)+" / 10";$("hint").textContent="Serve the correct product before the customer gets impatient."; $("interaction").innerHTML='<div class="shop-stats"><span>🪙 '+coins+' coins</span><span>😊 '+customersServed+' served</span><span>🧍 '+queue.length+' waiting</span></div><div class="customer-order"><div class="order-emoji">'+c.face+'</div><b>'+c.name+' orders '+c.product+'</b><small>Reward: '+c.price+' coins · Serve the matching item</small><div class="patience"><i id="patienceBar"></i></div></div><div class="product-grid">'+products.map((p,i)=>'<button class="product-choice" data-product="'+i+'"><span>'+p[0]+'</span>'+p[1]+'<small>'+p[2]+' coins</small></button>').join("")+'</div><div class="order-feedback" id="orderFeedback">Choose the customer's order above.</div>';$("interaction").querySelectorAll("[data-product]").forEach(b=>b.onclick=()=>{let p=products[+b.dataset.product];if(p[1]===c.product){coins+=c.price;score+=25;customersServed++;queue.shift();sound();$("speech").textContent="Yummy! Thank you so much!";showCustomer();}else{$("orderFeedback").textContent="Oops! That's not what "+c.name+" ordered. Try again!";$("orderFeedback").style.color="#d77d84";c.patience=Math.max(0,c.patience-12);$("patienceBar").style.width=c.patience+"%";sound();}});let remaining=100;patienceTimer=setInterval(()=>{remaining-=2;c.patience=remaining;let bar=$("patienceBar");if(bar)bar.style.width=remaining+"%";if(remaining<=0){clearInterval(patienceTimer);queue.shift();$("speech").textContent="Oh, I have waited too long!";showCustomer();}},900);}
function finishShop(){clearInterval(patienceTimer);$("stageName").textContent="BAKERY SUCCESS!";$("title").textContent="Your bakery is a hit!";$("description").textContent="All customers have left happy. Great job, baker!";$("speech").textContent="Thank you for serving everyone!";$("mainProp").textContent="🏆";$("interaction").innerHTML='<div class="result-card"><div class="result-stars">★★★★★</div><h2>SHOP CLOSED</h2><p>Customers served: '+customersServed+' / 10</p><p>Coins earned: 🪙 '+coins+'</p><p>Total score: '+score+'</p></div><button class="big-button" id="newDay">OPEN AGAIN ↻</button>';$("newDay").onclick=restart;$("taskProgress").textContent="ALL DONE";$("progressFill").style.width="100%";$("progressCount").textContent="100%";drawQueue();}
function complete(){clearInterval(steamTimer);hud();$("progressFill").style.width="100%";$("progressCount").textContent="100%";$("taskProgress").textContent="CAKE READY";$("modalEmoji").textContent="🎂";$("modalTitle").textContent="Your cake is ready!";$("modalText").textContent="Now open your bakery and serve the long line of hungry customers."; $("playAgain").textContent="OPEN CUSTOMER COUNTER 🛎️";$("playAgain").onclick=openShop;$("modal").classList.remove("hidden");}
function restart(){clearInterval(steamTimer);clearInterval(patienceTimer);step=0;score=0;coins=0;customersServed=0;queue=[];$("playAgain").textContent="PLAY AGAIN ↻";$("playAgain").onclick=restart;drawQueue();setStage();$("modal").classList.add("hidden")}

$("restartBtn").onclick=restart;$("playAgain").onclick=restart;$("soundBtn").onclick=()=>{soundOn=!soundOn;$("soundBtn").textContent=soundOn?"🔊":"🔇"};setStage();

/* Character movement and interaction */
let playerX=39,playerY=39;
const player=$("character"),kitchen=$("kitchen");
function placePlayer(){player.style.left=playerX+"%";player.style.top=playerY+"%";}
function movePlayer(dx,dy){
 playerX=Math.max(2,Math.min(75,playerX+dx));
 playerY=Math.max(10,Math.min(56,playerY+dy));
 placePlayer();player.classList.add("walking");
 clearTimeout(window.playerWalkStop);
 window.playerWalkStop=setTimeout(()=>player.classList.remove("walking"),150);
}
function interact(){
 const active=$("interaction");
 const action=active.querySelector("#go:not(:disabled),#serve:not(:disabled),#steamBtn:not(:disabled),#newDay:not(:disabled)");
 if(action){action.click();return;}
 const target=active.querySelector(".ingredient:not(.done),.round-action,.product-choice,.measure-options button:not(:disabled),.topping:not(.selected)");
 if(target){target.click();return;}
 $("speech").textContent="Pilih aktivitas yang tersedia di panel bawah.";
}
const keyDirections={w:[0,-2.2],arrowup:[0,-2.2],s:[0,2.2],arrowdown:[0,2.2],a:[-2.2,0],arrowleft:[-2.2,0],d:[2.2,0],arrowright:[2.2,0]};
window.addEventListener("keydown",e=>{
 const key=e.key.toLowerCase();
 if(key==="e"||key===" "){e.preventDefault();if(!e.repeat)interact();return;}
 const dir=keyDirections[key];if(!dir)return;
 if(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement || e.target.isContentEditable)return;
 e.preventDefault();movePlayer(dir[0],dir[1]);
});
kitchen.addEventListener("click",e=>{
 if(e.target.closest("button")||e.target.closest(".mobile-pad"))return;
 const r=kitchen.getBoundingClientRect();
 playerX=Math.max(2,Math.min(75,(e.clientX-r.left)/r.width*100-5));
 playerY=Math.max(10,Math.min(56,(e.clientY-r.top)/r.height*100-12));
 placePlayer();player.classList.add("walking");
 clearTimeout(window.playerWalkStop);window.playerWalkStop=setTimeout(()=>player.classList.remove("walking"),160);
});
document.querySelectorAll(".mobile-pad [data-dir]").forEach(button=>{
 const directions={up:[0,-2.5],down:[0,2.5],left:[-2.5,0],right:[2.5,0]};
 let timer=null;
 const move=()=>{const d=directions[button.dataset.dir];movePlayer(d[0],d[1]);};
 const start=e=>{e.preventDefault();if(timer)return;move();timer=setInterval(move,110);};
 const stop=e=>{if(e)e.preventDefault();clearInterval(timer);timer=null;player.classList.remove("walking");};
 button.addEventListener("pointerdown",start);button.addEventListener("pointerup",stop);button.addEventListener("pointercancel",stop);button.addEventListener("pointerleave",stop);
});
$("mobileInteract").addEventListener("click",interact);
placePlayer();
