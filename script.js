const stages = [
 {kicker:"STAGE 01 · PREPARATION",title:"Prepare your ingredients",description:"Sebelum mulai, pastikan semua bahan sudah ditimbang dan siap digunakan.",emoji:"🧺",caption:"MEASURE WITH CARE",question:"Apa yang sebaiknya dilakukan sebelum mencampur adonan?",choices:["Menimbang dan menyiapkan semua bahan","Langsung memasukkan semua bahan ke loyang","Memanaskan minyak di wajan"],answer:0,hint:"Mise en place berarti menyiapkan dan mengukur bahan sebelum mulai memasak.",success:"Bagus! Semua bahan sudah siap. Sekarang kita mulai mengolah pisang."},
 {kicker:"STAGE 02 · MASH",title:"Mash the bananas",description:"Pisang matang memberi rasa manis dan aroma alami pada kue.",emoji:"🍌",caption:"MASH UNTIL SMOOTH",question:"Bagaimana cara menyiapkan pisang untuk adonan?",choices:["Haluskan dengan garpu sampai lembut","Potong menjadi dadu besar","Masukkan pisang utuh"],answer:0,hint:"Pisang yang dihaluskan akan lebih mudah menyatu dengan bahan basah.",success:"Perfect! Pisang halus siap dicampurkan."},
 {kicker:"STAGE 03 · MIX",title:"Mix the wet ingredients",description:"Campurkan telur dan gula, lalu masukkan pisang halus serta minyak.",emoji:"🥣",caption:"MIX IT GENTLY",question:"Urutan yang tepat untuk bahan basah adalah…",choices:["Tepung lalu pisang utuh","Telur dan gula, kemudian pisang dan minyak","Baking powder dan minyak saja"],answer:1,hint:"Campurkan bahan basah terlebih dahulu sebelum memasukkan campuran tepung.",success:"Adonan basah siap! Berikutnya, masukkan bahan kering."},
 {kicker:"STAGE 04 · FOLD",title:"Fold in the dry ingredients",description:"Ayak tepung, baking powder, dan garam. Aduk perlahan sampai tidak ada tepung kering.",emoji:"🥄",caption:"FOLD, DON'T OVERMIX",question:"Bagaimana cara mengaduk setelah tepung masuk?",choices:["Aduk perlahan sampai baru tercampur rata","Kocok sekuat mungkin selama 10 menit","Terus tambahkan tepung sampai kental"],answer:0,hint:"Mengaduk berlebihan dapat membuat tekstur cake lebih padat.",success:"Lovely! Adonan sudah tercampur. Siapkan loyang dan kukusan."},
 {kicker:"STAGE 05 · STEAM",title:"Steam your banana cake",description:"Tuang adonan ke loyang yang sudah diolesi minyak. Kukusan harus sudah panas.",emoji:"🧁",caption:"LET THE MAGIC HAPPEN",question:"Berapa lama perkiraan waktu mengukus cake ini?",choices:["Sekitar 5 menit","Sekitar 30–35 menit","Sekitar 2 jam"],answer:1,hint:"Kukus dengan api sedang. Bungkus tutup kukusan dengan kain bersih agar uap air tidak menetes ke kue. Periksa kematangan dengan tusuk gigi.",success:"Cake selesai dikukus! Minta bantuan orang dewasa saat menangani kukusan panas."},
 {kicker:"STAGE 06 · DECORATE",title:"Decorate & serve",description:"Biarkan cake cukup dingin, lalu tambahkan topping pilihanmu.",emoji:"🍰",caption:"A SWEET FINISH",question:"Kapan waktu yang tepat untuk menghias cake?",choices:["Saat masih sangat panas","Setelah cake cukup dingin","Sebelum adonan dikukus"],answer:1,hint:"Cake yang sudah dingin lebih mudah dihias dan topping tidak cepat meleleh.",success:"Your cake is ready! Kamu berhasil menyelesaikan resep."}
];
let current=0,selected=null,score=0,started=false;
const $=id=>document.getElementById(id);
function start(){started=true;current=0;selected=null;score=0;render();$("game").scrollIntoView({behavior:"smooth",block:"start"});}
function render(){
 const pct=Math.round(current/6*100);$("progressBar").style.width=pct+"%";$("progressPercent").textContent=pct+"%";$("scoreText").textContent=`${score} / 600 points`;
 if(!started){$("progressText").textContent="Ready when you are";return;}
 if(current>=stages.length){finish();return;}
 const s=stages[current];$("progressText").textContent=`Stage ${current+1} of 6`;
 $("stageKicker").textContent=s.kicker;$("stageTitle").textContent=s.title;$("stageDescription").textContent=s.description;
 $("stageVisual").innerHTML=`<span class="visual-emoji">${s.emoji}</span><span class="visual-caption">${s.caption}</span>`;
 $("stageBody").innerHTML=`<div class="question">${s.question}</div><div class="choices">${s.choices.map((c,i)=>`<button class="choice ${selected===i?"selected":""}" data-choice="${i}"><span>${String.fromCharCode(65+i)}.</span> ${c}<span class="choice-check">✓</span></button>`).join("")}</div><div class="hint"><b>✦ Baker's tip</b><br>${s.hint}</div><div id="feedback"></div><button class="primary-btn full" id="confirmBtn" ${selected===null?"disabled":""}>Check my answer <span>→</span></button>`;
 document.querySelectorAll("[data-choice]").forEach(btn=>btn.addEventListener("click",()=>{selected=Number(btn.dataset.choice);render();}));
 $("confirmBtn").addEventListener("click",checkAnswer);
}
function checkAnswer(){
 const s=stages[current],feedback=$("feedback");
 if(selected===s.answer){score+=100;feedback.className="feedback good";feedback.textContent="✓ "+s.success;$("scoreText").textContent=`${score} / 600 points`;const btn=$("confirmBtn");btn.textContent=current===5?"See your result ♡":"Next stage →";btn.onclick=()=>{current++;selected=null;render();};}
 else{feedback.className="feedback bad";feedback.textContent="Not quite! Coba baca petunjuknya sekali lagi, lalu pilih jawaban yang paling tepat.";}
}
function finish(){
 $("progressBar").style.width="100%";$("progressPercent").textContent="100%";$("progressText").textContent="Recipe completed!";
 $("stageKicker").textContent="A LITTLE BAKING ACHIEVEMENT";$("stageTitle").textContent="You did it, little baker!";$("stageDescription").textContent="Kamu sudah menyelesaikan semua tahap steamed banana cake. Semoga jadi inspirasi untuk mencoba resep aslinya di rumah.";
 $("stageVisual").innerHTML='<span class="visual-emoji">🎂</span><span class="visual-caption">FRESHLY BAKED WITH LOVE</span>';
 $("stageBody").innerHTML=`<div class="recipe-mini"><span>🏆</span><div><b>Sweet baker achievement</b><small>Perfect score · ${score} points earned</small></div></div><button class="primary-btn full" id="againBtn">Bake another round <span>♡</span></button>`;
 $("againBtn").addEventListener("click",start);$("scoreText").textContent=`${score} / 600 points`;
}
$("startBtn").addEventListener("click",start);$("beginBtn").addEventListener("click",()=>{started=true;render();});
