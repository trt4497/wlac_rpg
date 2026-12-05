// ===== 設定區 =====
// 通行字串：留空時，任何非空輸入都能通過（測試模式）。
// 確認答案後填入，例如 ["answer1","答案二"]；比對時會忽略大小寫與空白。
const ACCESS_CODES = ["WELCOME BACK TO THE MOON GATE"];

const STORY = [
 ["登月小組在登上月球後，便與自稱「守門人」的外星生命相遇。對方表示，為了衡量人類是否具備踏入月球、進而航向星際的資格，特地設下了一道謎題，並立下嚴酷的期限——若你們在月球停留七日後仍無法給出解答，人類將永遠被封鎖於地球之中。"],
 ["對當時集結了頂尖科學家的團隊而言，解開謎題本身並非難事；真正的困境，在於內部各方立場的分歧。在眾聲喧嘩與利益拉鋸下，團隊始終無法凝聚出唯一的答案。",
  "眼看七日之限步步逼近，沒有人願意承擔「一旦答錯，便成為斷送全人類星際未來的千古罪人」的沉重代價。最終，他們做出了驚人的決定：放棄在當下作答。",
  "既然守門人的規則並未限定必須由登月者親自回答，他們便選擇撤離並將這道難題留給後代——讓未來的命運，由未來的人自己抉擇。"],
 ["回到地球後，高層顧慮一旦公開真相，恐將引發社會動盪，甚至招致有心人士私自前往月球、觸發不可挽回的後果。於是，太空署選擇將一切深埋於機密之中，並親自監控所有與登月相關的動向與航行。"],
 ["直到五十年後的今天，這群知情者終於等到了他們心中的希望——一群兼具智慧與熱忱，更重要的是擁有緊密團隊精神的少年。他們暗中集結了當年的見證與線索，對這群高中生展開層層考驗；而少年們不負眾望，逐一跨越了難關。",
  "此刻，真相已然大白，通往月球與星辰的大門，正緩緩向他們敞開。"]
];
// ==================

const $ = id => document.getElementById(id);
const norm = s => s.trim().toLowerCase().replace(/\s+/g,"");

function check(){
  const v = $("code").value;
  const ok = ACCESS_CODES.length ? ACCESS_CODES.some(c => norm(c) === norm(v)) : norm(v).length > 0;
  if(ok){ unlock(); return; }
  $("msg").textContent = v.trim() ? "通行字串錯誤，存取被拒。" : "請先輸入通行字串。";
  const t = document.querySelector(".term");
  t.classList.remove("shake"); void t.offsetWidth; t.classList.add("shake");
}
$("go").addEventListener("click", check);
$("code").addEventListener("keydown", e => { if(e.key === "Enter") check(); });

const GLYPHS = "▓▒░█▌▐■□▪";
function scramble(el, text){
  if(matchMedia("(prefers-reduced-motion:reduce)").matches){ el.textContent = text; return; }
  let step = 0, total = 14;
  clearInterval(el._t);
  const timer = el._t = setInterval(() => {
    step++;
    const keep = Math.floor(text.length * step / total);
    el.textContent = text.slice(0, keep) + Array.from(text.slice(keep), ch =>
      /[，。、；：「」—？！\s]/.test(ch) ? ch : GLYPHS[Math.floor(Math.random()*GLYPHS.length)]).join("");
    if(step >= total){ clearInterval(timer); el.textContent = text; }
  }, 45);
}

function unlock(){
  $("gate").classList.add("hidden");
  $("site").classList.remove("hidden");
  window.scrollTo(0,0);
  renderStory();
}
let pageNo = 0, turning = false;
const REDUCE = matchMedia("(prefers-reduced-motion:reduce)").matches;
function showPage(n, dir){
  const pg = $("diary"), tx = $("dtext");
  const text = STORY[n].join("\n\n");
  const set = () => {
    pageNo = n;
    tx.textContent = text.replace(/[^\s，。、；：「」—？！]/g, "░");
    $("pg").textContent = (n + 1) + " / " + STORY.length;
    $("prev").disabled = n === 0; $("next").disabled = n === STORY.length - 1;
    scramble(tx, text);
  };
  if(!dir || REDUCE){ set(); return; }
  turning = true;
  const o = dir > 0 ? "out-next" : "out-prev", inn = dir > 0 ? "in-next" : "in-prev";
  pg.classList.add(o);
  setTimeout(() => {
    pg.classList.remove(o); set(); pg.classList.add(inn);
    setTimeout(() => { pg.classList.remove(inn); turning = false; }, 300);
  }, 280);
}
function turn(d){
  const n = pageNo + d;
  if(turning || n < 0 || n >= STORY.length) return;
  showPage(n, d);
}
function renderStory(){ showPage(0, 0); }
$("prev").addEventListener("click", () => turn(-1));
$("next").addEventListener("click", () => turn(1));
addEventListener("keydown", e => {
  if($("site").classList.contains("hidden")) return;
  if(e.key === "ArrowRight") turn(1); else if(e.key === "ArrowLeft") turn(-1);
});
let tx0 = null;
$("diary").addEventListener("touchstart", e => { tx0 = e.touches[0].clientX; }, {passive:true});
$("diary").addEventListener("touchend", e => {
  if(tx0 === null) return;
  const dx = e.changedTouches[0].clientX - tx0; tx0 = null;
  if(Math.abs(dx) > 50) turn(dx < 0 ? 1 : -1);
});

// ===== 電腦模擬系統（D-N1）=====
const FILES = [
 {n:"Cable.log",d:"通訊線路紀錄",req:[],t:"[LINE-01] 月面基地 ↔ 地球 主線路連線中\n[LINE-02] 線路持續穩定，未見斷訊紀錄\n[LINE-03] 紀錄結束"},
 {n:"Beacon.dat",d:"訊號接收資料",req:["Cable.log"],t:"[BEACON] 接收到週期性訊號\n[BEACON] 頻率穩定，來源：月面中繼站\n[BEACON] 訊號強度正常"},
 {n:"Tower.cfg",d:"中繼站設定",req:["Beacon.dat"],t:"relay.mode = forward\nrelay.target = EARTH\nrelay.status = ONLINE\n# 設定未見任何故障旗標"},
 {n:"Echo.tmp",d:"回聲比對資料",req:["Cable.log","Tower.cfg"],t:"[ECHO] 比對線路紀錄與中繼站設定\n[ECHO] 兩者吻合，通訊設備運作正常\n[ECHO] 暫存資料即將過期"},
{n:"Node.bak",d:"節點備份",req:["Echo.tmp"],t:"[NODE-BACKUP] 還原節點 07\n[NODE-BACKUP] 備份完整\n[NODE-BACKUP] 入口紀錄已重建"},
 {n:"Entry.txt",d:"最終入口紀錄",req:["Node.bak"],t:"入口紀錄已重建完成。\n\n要開啟入口，請輸入六碼金鑰。",entry:true}
];
const done = new Set();
const COOLDOWN = 10; // 點錯檔案後的冷卻秒數
let lockUntil = 0, cdTimer = null;
function startCooldown(msg){
  clearInterval(cdTimer);
  const tick = () => {
    const left = Math.ceil((lockUntil - Date.now()) / 1000);
    if(left > 0){ logMsg(msg + " 進度已重置，冷卻中：" + left + " 秒", "deny"); return; }
    clearInterval(cdTimer);
    logMsg("系統已重新啟動，請重新選擇檔案。", "ok");
    renderFiles();
  };
  tick(); cdTimer = setInterval(tick, 250);
}
const KEY = "CBTENE";

function logMsg(text, cls){ const l = $("log"); l.innerHTML = ""; const s = document.createElement("span"); s.className = cls||""; s.textContent = text; l.appendChild(s); }

const POS = {"Cable.log":[62,6],"Beacon.dat":[6,58],"Tower.cfg":[34,34],"Echo.tmp":[66,56],"Node.bak":[38,78],"Entry.txt":[4,10]};
const SHUFFLE = ["Echo.tmp","Entry.txt","Beacon.dat","Cable.log","Node.bak","Tower.cfg"];
function renderFiles(){
  const box = $("files"); box.innerHTML = "";
  SHUFFLE.map(n => FILES.find(f => f.n === n)).forEach(f => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "file" + (done.has(f.n) ? " done" : "");
    b.disabled = Date.now() < lockUntil; b.style.left = POS[f.n][0] + "%"; b.style.top = POS[f.n][1] + "%";
    const ic = document.createElement("i"); ic.className = "ico";
    const small = document.createElement("small"); small.textContent = f.d;
    b.append(ic, document.createTextNode(f.n), small);
    b.addEventListener("click", () => openFile(f));
    box.appendChild(b);
  });
  $("cnt").textContent = done.size + "/6 已讀取";
}

function openFile(f){
  if(Date.now() < lockUntil) return;
  if(!f.req.every(r => done.has(r))){
    done.clear();
    lockUntil = Date.now() + COOLDOWN * 1000;
    renderFiles();
    startCooldown("存取拒絕：" + f.n + " 需先讀取 " + f.req.join(" 與 ") + "。");
    return;
  }
  done.add(f.n);
  $("wt").textContent = f.n;
  $("wb").textContent = f.t;
  $("keyrow").classList.toggle("hidden", !f.entry);
  $("kmsg").textContent = ""; $("key").value = "";
  $("winbox").classList.remove("hidden");
  logMsg("已讀取 " + f.n + "。", "ok");
  renderFiles();
  if(f.entry) setTimeout(() => $("key").focus(), 50);
}
$("wc").addEventListener("click", () => $("winbox").classList.add("hidden"));

function checkKey(){
  const v = $("key").value.trim().toUpperCase();
  if(v === KEY){
    $("kmsg").style.color = "var(--acc)";
    $("kmsg").textContent = "金鑰驗證通過，正在解密檔案庫…";
    setTimeout(() => {
      $("winbox").classList.add("hidden");
      $("os").classList.add("hidden");
      $("gate").classList.remove("hidden");
      $("code").focus();
    }, 1200);
  } else {
    $("kmsg").style.color = "var(--warn)";
    $("kmsg").textContent = v ? "金鑰錯誤，入口未開啟。" : "請先輸入金鑰。";
  }
}
$("kgo").addEventListener("click", checkKey);
$("key").addEventListener("keydown", e => { if(e.key === "Enter") checkKey(); });
renderFiles();

const lb = $("lb");
$("sig").addEventListener("click", () => { lb.querySelector("img").src = $("sig").src; lb.classList.remove("hidden"); });
lb.addEventListener("click", () => lb.classList.add("hidden"));

// ===== 背景像素動畫 =====
(function(){
  if(matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const cv = $("bg"), cx = cv.getContext("2d");
  const CW = 20, CH = 26, BL = "░▒▓█▌▐▄▀";
  const WORDS = ["RX / LUNAR RELAY","SIGNAL","READING SIGNAL","UNKNOWN / IN","NO CARRIER","SYNC"];
  let cols, rows, A, T, G, L, R, E, nextWord = 0, last = 0;
  function size(){
    const d = Math.min(devicePixelRatio || 1, 1.5);
    cv.width = innerWidth * d; cv.height = innerHeight * d; cx.setTransform(d,0,0,d,0,0);
    cols = Math.ceil(innerWidth / CW); rows = Math.ceil(innerHeight / CH);
    const n = cols * rows;
    A = new Float32Array(n); T = new Float32Array(n); G = new Uint8Array(n);
    L = new Array(n).fill(""); R = new Float64Array(n); E = new Float64Array(n);
  }
  function placeWord(now){
    const w = WORDS[(Math.random() * WORDS.length) | 0];
    if(w.length + 2 > cols) return;
    const row = (Math.random() * rows) | 0, col = (Math.random() * (cols - w.length)) | 0;
    for(let j = 0; j < w.length; j++){
      if(w[j] === " ") continue;
      const i = row * cols + col + j;
      L[i] = w[j]; T[i] = .2; R[i] = now + 500 + j * 160; E[i] = now + 8000; G[i] = (Math.random() * BL.length) | 0;
    }
  }
  function frame(now){
    requestAnimationFrame(frame);
    if(now - last < 80) return;
    last = now;
    const n = cols * rows;
    for(let k = 0; k < Math.ceil(n / 350); k++){
      const i = (Math.random() * n) | 0;
      if(A[i] < .01 && T[i] === 0 && !L[i]){ T[i] = .05 + Math.random() * .1; G[i] = (Math.random() * BL.length) | 0; }
    }
    if(now > nextWord){ placeWord(now); nextWord = now + 4000 + Math.random() * 4000; }
    cx.clearRect(0, 0, innerWidth, innerHeight);
    cx.font = "18px DotGothic16, monospace"; cx.textBaseline = "top";
    for(let i = 0; i < n; i++){
      if(L[i] && now > E[i]) T[i] = 0;
      if(A[i] < T[i]) A[i] = Math.min(T[i], A[i] + .012);
      else if(A[i] > T[i]) A[i] = Math.max(T[i], A[i] - .012);
      else if(T[i] > 0 && !L[i] && Math.random() < .02) T[i] = 0;
      if(A[i] <= .005){ if(T[i] === 0) L[i] = ""; continue; }
      const ch = (L[i] && now >= R[i]) ? L[i] : BL[L[i] ? (Math.random() * BL.length) | 0 : G[i]];
      cx.fillStyle = "rgba(157,255,176," + A[i].toFixed(3) + ")";
      cx.fillText(ch, (i % cols) * CW, ((i / cols) | 0) * CH);
    }
  }
  size(); addEventListener("resize", size);
  requestAnimationFrame(frame);
})();
