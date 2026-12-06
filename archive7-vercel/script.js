// ===== 設定區 =====
// 通行字串：留空時，任何非空輸入都能通過（測試模式）。
// 確認答案後填入，例如 ["answer1","答案二"]；比對時會忽略大小寫與空白。
const ACCESS_CODES = ["WELCOME BACK TO THE MOON GATE"];

const STORY = [
 {t:"登陸第 1 日｜月面基地「寧靜海」",p:["我們成功了。當登月艙的起落架穩穩觸及這片灰白荒原時，休士頓控制中心與全世界的歡呼聲彷彿穿透了三十八萬公里的真空傳進耳機。這不僅是科技的巔峰，更是人類文明邁向深空的第一步。所有科學儀器運作正常，團隊士氣高昂，我原以為接下來的任務只會是一場載入史冊的勝利巡禮。"]},
 {t:"登陸第 2 日｜無法解釋的接觸",p:["凌晨例行巡檢時，雷達在環形山陰影處偵測到非自然的幾何結構與高頻脈衝。當小隊靠近時，我們見到了自稱「守門人」的存在——那並非血肉之軀，而是一座跨越星海而來的外星文明監測裝置。",
  "它向我們的通訊頻道投射了一道純粹的訊息，沒有敵意，卻帶著不容置疑的威嚴：為了衡量人類是否具備踏入月球、進而航向星際的資格，它立下了一道考驗；若我們在月球停留滿七日後仍無法給出唯一解答，人類將永遠被封鎖於地球之內。",
  "我們立刻切斷了對外公開直播的影像備份，將訊息列為最高機密傳回地球高層。"]},
 {t:"登陸第 4 日｜無聲的僵局",p:["這道謎題本身，對集結了全球頂尖科學家的團隊而言其實並非無解；真正的困境，出在我們自己身上。",
  "兩天來，月面小組與地球指揮部透過加密頻道爆發了無數次激烈爭執。不同國家、不同學派的顧問團各有盤算——有人想趁機獨占外星數據，有人懷疑這是某種精神陷阱，也有人堅持採用截然不同的推導路徑。在眾聲喧嘩與利益拉鋸下，我們始終無法凝聚出唯一的共識。"]},
 {t:"登陸第 6 日｜撤退與抉擇",p:["距離「七日之限」只剩最後二十四小時，內部依然吵得不可開交。我看著螢幕上跳動的倒數計時，突然明白了一件事：沒有人願意承擔「一旦答錯，便成為斷送全人類星際未來的千古罪人」的歷史責任。",
  "既然守門人的規則並未限定「必須由首批登月者親自回答」，我身為總指揮官，做出了這輩子最痛苦卻也最冷靜的決定——放棄在當下作答，全體即刻撤離。",
  "我們對外製造了「通訊設備突發故障、任務提前中止」的假象，在死線降臨前的最後一刻點燃推進器，將那道未解的難題留在身後，留給未來的後代去抉擇。"]},
 {t:"任務結束後 第 30 日｜地球・地下檔案室",p:["全員平安返航，但真正的重擔才剛開始。",
  "高層一致認為，一旦將守門人與七日封鎖的真相公諸於世，勢必引發全球恐慌，甚至招致有心人士私自籌組船隊登月、在毫無準備下答錯題目，徹底斷送人類的未來。因此，我親自簽署了最高等級的封口令——無限期擱置所有登月計畫，抹除一切異常紀錄，親自監控所有與登月相關的航行與動向，任由民間的陰謀論在世間肆意滋長。"]},
 {t:"五十年後｜寫在手札末頁的寄語",p:["半個世紀過去了，當年的知情者都已白髮蒼蒼，但我們從未放棄希望。這些年來，我們在暗中集結了當年的見證與線索，靜靜守望著下一代的成長——我們在等一群不被立場與算計束縛、兼具智慧與熱忱，更重要的是擁有緊密團隊精神與毫無保留信任的年輕人出現。",
  "如果你們正在讀這行字，代表你們已經跨越了我們設下的層層考驗。通往月球與星辰的大門正緩緩開啟，現在，那道塵封了五十年的考題與人類的未來，正式交到你們手上了。"]}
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
  const text = STORY[n].p.join("\n\n");
  const set = () => {
    pageNo = n;
    $("dt").textContent = STORY[n].t;
    tx.textContent = text.replace(/[^\s，。、；：「」—？！]/g, "░");
    $("pg").textContent = (n + 1) + " / " + STORY.length;
    $("prev").disabled = n === 0;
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
  if(turning) return;
  if(d > 0 && pageNo === STORY.length - 1){ showFinal(); return; }
  const n = pageNo + d;
  if(n < 0 || n >= STORY.length) return;
  showPage(n, d);
}
function renderStory(){ showPage(0, 0); }

// ===== 最終謎題 =====
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function typeInto(el, text, sp){
  el.textContent = "";
  for(const ch of text){ el.textContent += ch; await sleep(sp); }
}
// ok：可接受的旋轉角度（度，0–359）。工：左或右 90°；山：右 90°；ㄇ：180°
const GROUPS = [
  [{c:"山"},{c:"工",ok:[90,270]},{a:"L"},{c:"口"}],
  [{c:"凡"},{c:"尺"},{c:"山",ok:[90]},{a:"R"}],
  [{c:"ㄐ"},{c:"口"},{c:"ㄇ",ok:[180]},{a:"U"}]
];
const SV = d => '<svg viewBox="0 0 44 48" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="square"><path d="' + d + '"/></svg>';
const ARROW = {R:SV("M6 12H32V38M22 28L32 38L42 28"), L:SV("M38 12H12V38M22 28L12 38L2 28"), U:SV("M6 8H34V32H12M21 23L12 32L21 41")};
const RG = [];
let ready = false, solved = false, finalStarted = false;
function buildGlyphs(){
  const box = $("glyphs"); box.innerHTML = "";
  GROUPS.forEach(gr => {
    const g = document.createElement("div"); g.className = "grp";
    gr.forEach(o => {
      if(o.a){ const a = document.createElement("span"); a.className = "it ar"; a.innerHTML = ARROW[o.a]; a.setAttribute("aria-hidden", "true"); g.appendChild(a); return; }
      const b = document.createElement("button"); b.type = "button"; b.className = "it gb"; b.setAttribute("aria-label", "訊號字符");
      const i = document.createElement("span"); i.className = "gl"; i.textContent = o.c; b.appendChild(i);
      const st = {el:i, btn:b, ang:0, ok:o.ok || null};
      if(o.ok) RG.push(st);
      b.addEventListener("click", e => rot(st, e.shiftKey ? -90 : 90));
      b.addEventListener("contextmenu", e => { e.preventDefault(); rot(st, -90); });
      g.appendChild(b);
    });
    box.appendChild(g);
  });
}
function rot(st, d){
  if(!ready || solved) return;
  if(!st.ok){ st.btn.classList.remove("nope"); void st.btn.offsetWidth; st.btn.classList.add("nope"); return; }
  st.ang += d; st.el.style.transform = "rotate(" + st.ang + "deg)";
  if(RG.every(r => r.ok.includes(((r.ang % 360) + 360) % 360))) solve();
}
async function solve(){
  solved = true;
  await sleep(800);
  const box = $("glyphs");
  box.classList.add("merge");
  await sleep(1000);
  box.classList.add("fade");
  await sleep(450);
  box.innerHTML = ""; box.className = "glyphs words";
  const letters = [];
  "WHO ARE YOU".split(" ").forEach(w => {
    const wd = document.createElement("div"); wd.className = "word";
    [...w].forEach(ch => { const s = document.createElement("span"); s.className = "it"; s.textContent = ch; wd.appendChild(s); letters.push(s); });
    box.appendChild(wd);
  });
  await sleep(50);
  for(const s of letters){ s.classList.add("on"); await sleep(130); }
  $("hint").classList.remove("on");
  $("stt").textContent = "SIGNAL DECODED";
  await sleep(1100);
  $("s-out").classList.add("on");
  await typeInto($("t-out"), "WHO...ARE...YOU...", 170);
}
async function runFinal(){
  if(finalStarted) return; finalStarted = true;
  const on = id => $(id).classList.add("on");
  buildGlyphs();
  on("s-head"); await sleep(700);
  on("s-hello"); await typeInto($("t-hello"), "Hello?", 100); await sleep(700);
  on("s-m1"); await typeInto($("t-m1"), "原是西土來客的言語", 120); await sleep(800);
  on("s-m2"); await typeInto($("t-m2"), "你們的字我寫不得\n卻可依樣描來", 120); await sleep(900);
  on("s-sig");
  for(const g of document.querySelectorAll("#glyphs .it")){ g.classList.add("on"); await sleep(160); }
  await sleep(300);
  on("hint"); ready = true;
}
function showFinal(){
  turning = true;
  const en = () => {
    $("book").classList.add("hidden"); $("final").classList.remove("hidden");
    turning = false; window.scrollTo(0, 0); runFinal();
  };
  if(REDUCE){ en(); return; }
  $("diary").classList.add("out-next");
  setTimeout(() => { $("diary").classList.remove("out-next"); en(); }, 280);
}
$("back").addEventListener("click", () => {
  $("final").classList.add("hidden"); $("book").classList.remove("hidden");
  showPage(STORY.length - 1, 0);
});
$("prev").addEventListener("click", () => turn(-1));
$("next").addEventListener("click", () => turn(1));
addEventListener("keydown", e => {
  if($("site").classList.contains("hidden") || !$("final").classList.contains("hidden")) return;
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
