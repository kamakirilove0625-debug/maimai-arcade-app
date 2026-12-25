const OFFICIAL_COURSES = [
  { id: "DAN1", title: "初段", desc: "4曲連続 (LIFE 350 / 回復+20)", life: 350, rec: 20, instant: false },
  { id: "DAN5", title: "五段", desc: "4曲連続 (LIFE 700 / 回復+50)", life: 700, rec: 50, instant: false },
  { id: "DAN8", title: "八段", desc: "4曲連続 (LIFE 700 / 回復+20)", life: 700, rec: 20, instant: false },
  { id: "DAN9", title: "九段", desc: "4曲連続 (LIFE 800 / 回復+30)", life: 800, rec: 30, instant: false },
  { id: "DAN10", title: "十段", desc: "4曲連続 (LIFE 900 / 回復+30)", life: 900, rec: 30, instant: false },
  { id: "SHIN10", title: "真十段", desc: "4曲連続 (LIFE 50 / 即閉店 / 回復+10)", life: 50, rec: 10, instant: true },
  { id: "SHINKAIDEN", title: "真皆伝", desc: "4曲連続 (LIFE 50 / 即閉店 / 回復+5)", life: 50, rec: 5, instant: true },
  { id: "URAKAIDEN", title: "裏皆伝", desc: "4曲連続 (LIFE 10 / 即閉店 / 回復0)", life: 10, rec: 0, instant: true },
  { id: "R_EXP_1", title: "ランダム [EXP] 初級", desc: "EXPERT Lv.7〜8+ 4曲 (LIFE 200 / 回復+20 / 即閉店)", life: 200, rec: 20, instant: true, rnd: "EXP Lv.7〜8+" },
  { id: "R_EXP_2", title: "ランダム [EXP] 中級", desc: "EXPERT Lv.9〜10+ 4曲 (LIFE 200 / 回復+20 / 即閉店)", life: 200, rec: 20, instant: true, rnd: "EXP Lv.9〜10+" },
  { id: "R_EXP_3", title: "ランダム [EXP] 上級", desc: "EXPERT Lv.11〜12 4曲 (LIFE 300 / 回復+20 / 即閉店)", life: 300, rec: 20, instant: true, rnd: "EXP Lv.11〜12" },
  { id: "R_EXP_4", title: "ランダム [EXP] 超上級", desc: "EXPERT Lv.12+〜13+ 4曲 (LIFE 100 / 回復+10 / 即閉店)", life: 100, rec: 10, instant: true, rnd: "EXP Lv.12+〜13+" },
  { id: "R_MAS_1", title: "ランダム [MAS] 初級", desc: "MASTER Lv.10〜11+ 4曲 (LIFE 200 / 回復+20 / 即閉店)", life: 200, rec: 20, instant: true, rnd: "MAS Lv.10〜11+" },
  { id: "R_MAS_2", title: "ランダム [MAS] 中級", desc: "MASTER Lv.12〜12+ 4曲 (LIFE 200 / 回復+20 / 即閉店)", life: 200, rec: 20, instant: true, rnd: "MAS Lv.12〜12+" },
  { id: "R_MAS_3", title: "ランダム [MAS] 上級", desc: "MASTER Lv.13〜13+ 4曲 (LIFE 300 / 回復+20 / 即閉店)", life: 300, rec: 20, instant: true, rnd: "MAS Lv.13〜13+" },
  { id: "R_MAS_4", title: "ランダム [MAS] 超上級", desc: "MASTER Lv.14〜14+ 4曲 (LIFE 100 / 回復+10 / 即閉店)", life: 100, rec: 10, instant: true, rnd: "MAS Lv.14〜14+" }
];

const CHIHO_LIST = [
  { era: "でらっくす", name: "でらっくすちほー", goal: 500, pcKm: 300, pcLife: 50, pcSong: "でらっくすボス曲" },
  { era: "SPLASH", name: "スカイストリートちほー", goal: 600, pcKm: 600, pcLife: 30, pcSong: "スカイストリート完走曲" },
  { era: "UNiVERSE", name: "メトロポリスちほー", goal: 750, pcKm: 750, pcLife: 10, pcSong: "メトロポリス完走曲" },
  { era: "FESTiVAL", name: "天界ちほー", goal: 800, pcKm: 800, pcLife: 10, pcSong: "天界ボス曲" },
  { era: "BUDDiES", name: "ブラックローズちほー", goal: 900, pcKm: 900, pcLife: 1, pcSong: "ブラックローズ完走曲" },
  { era: "PRiSM", name: "ドラゴンちほー", goal: 1000, pcKm: 1000, pcLife: 1, pcSong: "ドラゴン最終曲" },
  { era: "CiRCLE/MAGiCAL", name: "マジカルちほー", goal: 1200, pcKm: 1200, pcLife: 1, pcSong: "マジカル最終ボス曲" }
];

let activeSession = {
  mode: "NORMAL",
  trackNum: 1,
  maxTracks: 3,
  life: 0,
  maxLife: 0,
  recovery: 0,
  courseTitle: "",
  freedomSec: 600,
  freedomInterval: null
};

function initModesUI() {
  const hub = document.getElementById("homeModules");
  if (!hub) return;

  hub.innerHTML = `
    <button class="btn btn-blue" onclick="selectNormalMode()">① ノーマルモード (1人:3曲 / マルチ:4曲・宴会場カテゴリー対応)</button>
    <button class="btn btn-pink" onclick="selectOtomodachiMode()">② オトモダチ対戦 シーズン29 (レート10000以上開放)</button>
    <button class="btn btn-orange" onclick="openScreen('screen-course')">③ 段位認定 ＆ ランダム段位 [EXP/MAS] (4曲連続)</button>
    <button class="btn btn-green" onclick="selectFreedomMode(false)">④ フリーダムモード 10分 (1人専用・クイックリトライ可)</button>
    <button class="btn btn-purple" onclick="openKaleidxScreen()">⑤ カレイドスコープモード (万華鏡6扉・希望の扉・Xaleid◆scopiX)</button>
    <button class="btn btn-blue" onclick="openScreen('screen-chiho')">⑥ 走行ちほーターゲット設定 ＆ パーフェクトチャレンジ</button>
    <div id="socialQuickArea"></div>
  `;

  // 段位認定画面生成
  const cSec = document.createElement("div");
  cSec.id = "screen-course";
  cSec.className = "screen";
  let cHtml = `<h3 style="color:#ffeb3b;">◆ 段位認定 ＆ ランダム段位(EXP/MAS) ◆</h3>`;
  OFFICIAL_COURSES.forEach((c, idx) => {
    const bg = c.rnd ? (c.rnd.startsWith("EXP") ? "#c62828" : "#6a1b9a") : "#ef6c00";
    cHtml += `<div class="card" style="border-color:${bg};" onclick="startOfficialCourse(${idx})">
      <div style="font-weight:bold;color:#ffeb3b;">【${c.title}】</div>
      <div style="font-size:12px;">${c.desc}</div>
    </div>`;
  });
  cHtml += `<button class="btn btn-gray" onclick="openScreen('screen-home')">戻る</button>`;
  cSec.innerHTML = cHtml;
  document.body.appendChild(cSec);

  // ちほー選択画面生成
  const chSec = document.createElement("div");
  chSec.id = "screen-chiho";
  chSec.className = "screen";
  let chHtml = `<h3 style="color:#4fc3f7;">◆ 歴代〜最新ちほー選択・パフェチャレ ◆</h3>`;
  CHIHO_LIST.forEach((ch, idx) => {
    chHtml += `<div class="card" onclick="selectChihoStage(${idx})">
      <div style="font-weight:bold;color:#80d8ff;">[${ch.era}] ${ch.name}</div>
      <div style="font-size:12px;">完走: ${ch.goal}km / パフェチャレ発生: ${ch.pcKm}km (${ch.pcSong} / LIFE:${ch.pcLife})</div>
    </div>`;
  });
  chHtml += `<button class="btn btn-gray" onclick="openScreen('screen-home')">戻る</button>`;
  chSec.innerHTML = chHtml;
  document.body.appendChild(chSec);
}

function selectNormalMode() {
  stopFreedomTimer();
  const isMulti = window.isMultiPlayActive || false;
  activeSession = { mode: "NORMAL", trackNum: 1, maxTracks: isMulti ? 4 : 3, life: 0, maxLife: 0, recovery: 0, courseTitle: "" };
  updateCreditBar();
  openSongSelectScreen();
}

function selectOtomodachiMode() {
  if (appState.rating < 10000) {
    alert(`オトモダチ対戦は でらっくすレーティング 10000 以上で開放されます！(現在: ${appState.rating})`);
    return;
  }
  stopFreedomTimer();
  const isMulti = window.isMultiPlayActive || false;
  activeSession = { mode: "OTOMODACHI", trackNum: 1, maxTracks: isMulti ? 4 : 3, life: 0, maxLife: 0, recovery: 0, courseTitle: "SEASON 29" };
  updateCreditBar();
  openSongSelectScreen();
}

function startOfficialCourse(idx) {
  stopFreedomTimer();
  const c = OFFICIAL_COURSES[idx];
  activeSession = { mode: "COURSE", trackNum: 1, maxTracks: 4, life: c.life, maxLife: c.life, recovery: c.rec, courseTitle: c.title };
  if (c.rnd) {
    alert(`★ ${c.title} 課題曲抽選完了！ ★\n対象: ${c.rnd}\n初期LIFE: ${c.life} (0で即閉店)`);
  }
  updateCreditBar();
  openSongSelectScreen();
}

function selectFreedomMode(usePass) {
  if (window.isMultiPlayActive) {
    alert("フリーダムモードは1人プレイ専用です！マルチプレイを解除してから選択してください。");
    return;
  }
  stopFreedomTimer();
  activeSession = { mode: "FREEDOM", trackNum: 1, maxTracks: 99, life: 0, maxLife: 0, recovery: 0, courseTitle: "", freedomSec: usePass ? 720 : 600 };
  activeSession.freedomInterval = setInterval(() => {
    if (activeSession.freedomSec > 0) activeSession.freedomSec--;
    updateCreditBar();
  }, 1000);
  updateCreditBar();
  openSongSelectScreen();
}

function stopFreedomTimer() {
  if (activeSession.freedomInterval) {
    clearInterval(activeSession.freedomInterval);
    activeSession.freedomInterval = null;
  }
}

function selectChihoStage(idx) {
  const ch = CHIHO_LIST[idx];
  appState.selectedChiho = ch.name;
  saveState();
  alert(`走行ちほーを「${ch.name}」にセットしました！\n現在距離: ${appState.chihoKm.toFixed(1)} km`);
  openScreen("screen-home");
}

function updateCreditBar() {
  const el = document.getElementById("creditStatus");
  if (!el) return;
  if (activeSession.mode === "FREEDOM") {
    const m = Math.floor(activeSession.freedomSec / 60);
    const s = activeSession.freedomSec % 60;
    el.innerText = `FREEDOM ${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  } else if (activeSession.mode === "COURSE" || activeSession.mode === "KALEIDX") {
    el.innerText = `TRACK ${activeSession.trackNum}/${activeSession.maxTracks} | LIFE:${activeSession.life}`;
  } else {
    el.innerText = `TRACK ${activeSession.trackNum}/${activeSession.maxTracks} | CREDIT(S) 1`;
  }
}

window.addEventListener("DOMContentLoaded", initModesUI);
