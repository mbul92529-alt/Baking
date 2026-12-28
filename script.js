const $=id=>document.getElementById(id);
const recipes=[
 {name:"Steamed banana cake",time:"50 min",emoji:"🍌",ingredients:[["🍌","Pisang matang","300 g"],["🥚","Telur","2 pcs"],["🍚","Gula pasir","100 g"],["🌾","Tepung terigu","150 g"],["🫗","Minyak sayur","60 ml"],["✨","Baking powder","1 sdt"],["🧂","Garam","Sejumput"]]}
];
let stage=0,score=0,completed=[],timer=null,stirCount=0,cutCount=0,oven=0,toppings=[];
const steps=[
 {title:"Prepare ingredients",sub:"Tap semua bahan untuk memasukkannya ke meja kerja.",emoji:"🧺"},
 {title:"Mash the bananas",sub:"Klik pisang 8 kali sampai halus.",emoji:"🍌"},
 {title:"Mix the batter",sub:"Gerakkan mouse atau jari memutar di dalam mangkuk sampai adonan tercampur.",emoji:"🥣"},
 {title:"Measure & pour",sub:"Pilih takaran bahan kering yang tepat, lalu tuang ke mangkuk.",emoji:"🌾"},
 {title:"Steam the cake",sub:"Jaga proses kukus sampai matang. Tekan tombol mulai dan tunggu indikator selesai.",emoji:"♨️"},
 {title:"Decorate your cake",sub:"Pilih topping favorit untuk menyelesaikan kue.",emoji:"🍓"}
];
function updateProgress(){let p=Math.round(stage/6*100);$("progressBar").style.width=p+"%";$("progressPercent").textContent=p+"%";$("progressText").textContent=stage===6?"Recipe completed!":`Stage ${stage+1} of 6`;$("scoreText").textContent=`${score} / 600 points`;}
function start(){stage=0;score=0;completed=[];stirCount=0;cutCount=0;oven=0;toppings=[];clearInterval(timer);render();$("game").scrollIntoView({behavior:"smooth",block:"start"});}
function shell(body){const s=steps[stage];$("stageKicker").textContent=`MINI GAME 0${stage+1} · ${["PREPARE","MASH","MIX","MEASURE","STEAM","DECORATE"][stage]}`;$("stageTitle").textContent=s.title;$("stageDescription").textContent=s.sub;$("stageVisual").innerHTML=`<span class="visual-emoji">${s.emoji}</span><span class="visual-caption">LET'S MAKE SOMETHING SWEET</span>`;$("stageBody").innerHTML=body;updateProgress();}
function next(points=100){score+=points;stage++;render();}
function render(){
 clearInterval(timer);
 if(stage>=6){finish();return;}
 if(stage===0)prepare();if(stage===1)mash();if(stage===2)mix();if(stage===3)measure();if(stage===4)steam();if(stage===5)decorate();
}
function prepare(){
 const items=recipes[0].ingredients;
 shell(`<div class="mini-progress"><span id="taskCount">0 / 7 bahan</span><div class="mini-track"><i id="taskBar"></i></div></div><div class="ingredient-pick-grid">${items.map((x,i)=>`<button class="ingredient-pick" data-ing="${i}"><span>${x[0]}</span><b>${x[1]}</b><small>${x[2]}</small><em>＋</em></button>`).join("")}</div><div class="feedback" id="taskFeedback">Pilih semua bahan untuk mulai baking.</div>`);
 const picked=new Set();document.querySelectorAll("[data-ing]").forEach(b=>b.onclick=()=>{const i=+b.dataset.ing;if(picked.has(i))return;picked.add(i);b.classList.add("picked");b.querySelector("em").textContent="✓";$("taskCount").textContent=`${picked.size} / 7 bahan`;$("taskBar").style.width=picked.size/7*100+"%";if(picked.size===7){$("taskFeedback").textContent="Hebat! Semua bahan sudah siap di meja.";setTimeout(()=>next(),650);}});
}
function mash(){
 shell(`<div class="play-area mash-area"><button class="big-food" id="mashBtn" aria-label="Mash banana">🍌</button><div class="mini-progress"><span id="mashCount">0 / 8</span><div class="mini-track"><i id="mashBar"></i></div></div><p class="muted">Klik pisang untuk menumbuknya. Teruskan sampai lembut!</p></div>`);
 $("mashBtn").onclick=()=>{cutCount++;$("mashCount").textContent=`${cutCount} / 8`;$("mashBar").style.width=cutCount/8*100+"%";$("mashBtn").textContent=cutCount>=8?"🍌":"🍌";$("mashBtn").classList.add("squash");setTimeout(()=>$("mashBtn")?.classList.remove("squash"),120);if(cutCount>=8){$("mashBtn").textContent="🥣";setTimeout(()=>next(),550);}};
}
function mix(){
 shell(`<div class="play-area"><div class="mix-bowl" id="mixBowl"><span>🥣</span><i id="mixSpoon">🥄</i></div><div class="mini-progress"><span id="mixCount">0 / 12 putaran</span><div class="mini-track"><i id="mixBar"></i></div></div><p class="muted">Putar mouse atau jari di area mangkuk untuk mengaduk.</p></div>`);
 const bowl=$("mixBowl");let last=0; bowl.addEventListener("pointermove",e=>{if(!(e.buttons||e.pointerType==="touch"))return;let a=Math.atan2(e.clientY-bowl.getBoundingClientRect().top-bowl.clientHeight/2,e.clientX-bowl.getBoundingClientRect().left-bowl.clientWidth/2);if(last&&Math.abs(a-last)>0.45){stirCount++;$("mixCount").textContent=`${Math.min(stirCount,12)} / 12 putaran`;$("mixBar").style.width=Math.min(stirCount/12*100,100)+"%";$("mixSpoon").style.transform=`rotate(${stirCount*55}deg)`;if(stirCount>=12)setTimeout(()=>next(),500);}last=a;});
}
function measure(){
 shell(`<div class="measure-list"><div class="measure-row"><span>🌾 Tepung terigu</span><div><button data-measure="wrong">100 g</button><button data-measure="right">150 g</button><button data-measure="wrong">250 g</button></div></div><div class="measure-row"><span>🍚 Gula pasir</span><div><button data-measure="wrong">50 g</button><button data-measure="right">100 g</button><button data-measure="wrong">200 g</button></div></div><div class="measure-row"><span>✨ Baking powder</span><div><button data-measure="right">1 sdt</button><button data-measure="wrong">1 sdm</button><button data-measure="wrong">3 sdm</button></div></div></div><div class="feedback" id="measureFeedback">Pilih takaran yang sesuai resep pada ketiga bahan.</div>`);
 let done=new Set();document.querySelectorAll("[data-measure]").forEach(b=>b.onclick=()=>{let row=b.closest(".measure-row"),idx=[...document.querySelectorAll(".measure-row")].indexOf(row);if(b.dataset.measure==="right"){if(done.has(idx))return;done.add(idx);b.classList.add("correct");row.querySelectorAll("button").forEach(x=>x.disabled=true);$("measureFeedback").textContent=`${done.size} dari 3 takaran sudah benar.`;if(done.size===3)setTimeout(()=>next(),650);}else{b.classList.add("wrong-answer");$("measureFeedback").textContent="Takaran belum tepat. Coba cek recipe card di samping!";setTimeout(()=>b.classList.remove("wrong-answer"),450);}});
}
function steam(){
 shell(`<div class="play-area steam-area"><div class="steamer">♨️<span id="steamCake">🧁</span></div><div class="mini-progress"><span id="steamLabel">Kukusan belum dimulai</span><div class="mini-track"><i id="steamBar"></i></div></div><button class="primary-btn full" id="steamBtn">Mulai mengukus</button><p class="muted">Simulasi waktu memasak. Di dapur sungguhan, minta bantuan orang dewasa saat memakai kukusan panas.</p></div>`);
 $("steamBtn").onclick=()=>{let btn=$("steamBtn");btn.disabled=true;btn.textContent="Sedang mengukus…";let t=0;timer=setInterval(()=>{t++;$("steamBar").style.width=t/8*100+"%";$("steamLabel").textContent=`Proses mengukus ${Math.round(t/8*100)}%`;if(t>=8){clearInterval(timer);$("steamCake").textContent="🎂";$("steamLabel").textContent="Matang sempurna!";btn.disabled=false;btn.textContent="Angkat kue →";btn.onclick=()=>next();}},450);};
}
function decorate(){
 const opts=[["🍓","Strawberry"],["🍫","Chocolate"],["🍒","Cherry"],["🥥","Coconut"],["🫐","Blueberry"],["🍯","Honey"]];
 shell(`<div class="cake-preview" id="cakePreview">🎂<div id="cakeToppings"></div></div><p class="muted">Pilih minimal 2 topping untuk menghias cake-mu.</p><div class="topping-grid">${opts.map((x,i)=>`<button class="topping" data-top="${i}"><span>${x[0]}</span><small>${x[1]}</small></button>`).join("")}</div><button class="primary-btn full" id="serveBtn" disabled>Sajikan kue ♡</button>`);
 document.querySelectorAll("[data-top]").forEach(b=>b.onclick=()=>{let i=+b.dataset.top;if(toppings.includes(i)){toppings=toppings.filter(x=>x!==i);b.classList.remove("picked");}else{toppings.push(i);b.classList.add("picked");} $("cakeToppings").textContent=toppings.map(i=>opts[i][0]).join(" ");$("serveBtn").disabled=toppings.length<2;});
 $("serveBtn").onclick=()=>{score+=Math.min(toppings.length,4)*10;finish();};
}
function finish(){
 clearInterval(timer);$("progressBar").style.width="100%";$("progressPercent").textContent="100%";$("progressText").textContent="Recipe completed!";$("scoreText").textContent=`${score} / 640 points`;$("stageKicker").textContent="SWEET BAKER · RECIPE COMPLETE";$("stageTitle").textContent="You made it, little baker!";$("stageDescription").textContent="Steamed banana cake selesai dibuat. Setiap langkah berhasil kamu selesaikan!";$("stageVisual").innerHTML='<span class="visual-emoji">🎂</span><span class="visual-caption">FRESHLY BAKED WITH LOVE</span>';$("stageBody").innerHTML=`<div class="result-card"><div class="result-stars">★★★★★</div><b>Sweet Bakery Master</b><p>${score} points · 6 mini games completed</p><small>Steamed banana cake · 8 slices</small></div><button class="primary-btn full" id="againBtn">Play again <span>♡</span></button>`;$("againBtn").onclick=start;
}
$("startBtn").addEventListener("click",start);$("beginBtn").addEventListener("click",start);
