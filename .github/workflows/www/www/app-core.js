const STATE_KEY = "maimai_arcade_save_v1";

let appState = {
  isAime: false,
  playerName: "GUEST",
  aimeCode: "00000000000000000000",
  serverUrl: "https://httpbin.org",
  rating: 0,
  mile: 600,
  multiTickets: 0,
  ticket2x: 1,
  ticket3x: 0,
  selectedMult: 1,
  playCount: 0,
  currentMode: "NORMAL",
  currentClass: "B5",
  cp: 0,
  sp: 0,
  selectedChiho: "でらっくすちほー",
  chihoKm: 0,
  clearedGates: [],
  unlockedMasterSongs: [],
  partnerId: "DERAKKUMA",
  friends: [
    { name: "ＫＡＮＡＤＥ (自動)", rating: 15840, ach: 100.8920, fav: "Xaleid◆scopiX", manual: false, rival: true, party: true },
    { name: "ＲＡＳ★７７ (自動)", rating: 14920, ach: 100.4150, fav: "居並ぶ穀物と溜息まじりの運送屋", manual: false, rival: true, party: false },
    { name: "ＳＡＬＴ＿Ｐ (自動)", rating: 13650, ach: 99.7800, fav: "系ぎて", manual: false, rival: true, party: false }
  ]
};

function loadState() {
  const raw = localStorage.getItem(STATE_KEY);
  if (raw) {
    try { appState = Object.assign(appState, JSON.parse(raw)); } catch (e) {}
  }
  updateHeaderUI();
}

function saveState() {
  localStorage.setItem(STATE_KEY, JSON.stringify(appState));
  updateHeaderUI();
}

function openScreen(id) {
  document.querySelectorAll(".screen").forEach(el => el.classList.remove("active"));
  const target = document.getElementById(id);
  if (target) target.classList.add("active");
}

function goAimeFromTitle() {
  openScreen("screen-aime");
}

function goCaution() {
  openScreen("screen-caution");
  if (window.speakPartner) window.speakPartner("login");
}

function scanAimeCard() {
  let code = "3000";
  for (let i = 0; i < 16; i++) code += Math.floor(Math.random() * 10);
  document.getElementById("inAimeCode").value = code;
  document.getElementById("aimeServerMsg").innerText = "Aimeカード読み取り完了！サーバーへ登録送信できます。";
}

async function registerAimeOnline() {
  const name = document.getElementById("inPlayerName").value.trim() || "ｍａｉｍａｉ";
  const code = (document.getElementById("inAimeCode").value.trim() + "00000000000000000000").slice(0, 20);
  const url = document.getElementById("inServerUrl").value.trim() || "https://httpbin.org";

  appState.isAime = true;
  appState.playerName = name;
  appState.aimeCode = code;
  appState.serverUrl = url;
  saveState();

  const msgEl = document.getElementById("aimeServerMsg");
  msgEl.innerText = "Connecting to ALL.Net / Aime Server... (通信中)";

  try {
    const endpoint = url.includes("firebaseio.com") ? `${url.replace(/\/$/, "")}/aime/${code}.json` : `${url.replace(/\/$/, "")}/anything/aime`;
    const res = await fetch(endpoint, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(appState)
    });
    if (res.ok) {
      msgEl.innerText = `[ONLINE 200 OK] サーバー登録・同期完了！ (${name})`;
    } else {
      msgEl.innerText = `[サーバー応答: ${res.status}] ローカル保存は完了しました`;
    }
  } catch (e) {
    msgEl.innerText = `[オフライン保存完了] サーバー未接続ですがデータは保存されました`;
  }
}

async function loadAimeOnline() {
  const code = (document.getElementById("inAimeCode").value.trim() + "00000000000000000000").slice(0, 20);
  const url = document.getElementById("inServerUrl").value.trim() || "https://httpbin.org";
  const msgEl = document.getElementById("aimeServerMsg");
  msgEl.innerText = "サーバーからAimeデータを検索中...";

  try {
    const endpoint = url.includes("firebaseio.com") ? `${url.replace(/\/$/, "")}/aime/${code}.json` : `${url.replace(/\/$/, "")}/anything/aime`;
    const res = await fetch(endpoint);
    const data = await res.json();
    if (data && data.playerName) {
      appState = Object.assign(appState, data);
      appState.isAime = true;
      saveState();
      msgEl.innerText = `[引き継ぎ成功] ようこそ ${appState.playerName} さん！`;
    } else {
      msgEl.innerText = "サーバー上にデータが見つかりませんでした。";
    }
  } catch (e) {
    msgEl.innerText = "通信エラーが発生しました。URLを確認してください。";
  }
}

function getRatingColor(r) {
  if (r >= 15000) return "linear-gradient(90deg, #ff4081, #7c4dff, #00e5ff)";
  if (r >= 14500) return "#ffd54f";
  if (r >= 14000) return "#ffb300";
  if (r >= 13000) return "#b0bec5";
  if (r >= 12000) return "#a1887f";
  if (r >= 10000) return "#8e24aa";
  if (r >= 7000)  return "#e53935";
  if (r >= 4000)  return "#fdd835";
  if (r >= 2000)  return "#43a047";
  if (r >= 1000)  return "#1e88e5";
  return "#607d8b";
}

function updateHeaderUI() {
  const nameEl = document.getElementById("uiPlayerName");
  const codeEl = document.getElementById("uiAimeCode");
  const rateEl = document.getElementById("uiRatingBadge");
  if (!nameEl) return;

  nameEl.innerText = appState.isAime ? `${appState.playerName} [ONLINE]` : "GUEST (タップしてAime認証)";
  codeEl.innerText = appState.isAime ? `ID: ${appState.aimeCode.slice(0, 4)} **** ${appState.aimeCode.slice(16, 20)}` : "未登録";
  rateEl.innerText = `RATING: ${appState.rating}`;
  rateEl.style.background = getRatingColor(appState.rating);
}

function calcAndAddRating(songTitle, constant, ach, diffName) {
  const capped = Math.min(100.5000, Math.max(0, ach));
  let factor = 16.8;
  if (capped >= 100.5) factor = 22.4;
  else if (capped >= 100.0) factor = 21.6;
  else if (capped >= 99.5) factor = 21.1;
  else if (capped >= 99.0) factor = 20.8;
  else if (capped >= 98.0) factor = 20.3;
  else if (capped >= 97.0) factor = 20.0;

  const gained = Math.floor(constant * (capped / 100) * factor);
  appState.rating += gained;
  appState.playCount += 1;

  let unlockedMaster = false;
  if ((diffName === "EXPERT" || diffName === "MASTER") && ach >= 97.0000) {
    if (!appState.unlockedMasterSongs.includes(songTitle)) {
      appState.unlockedMasterSongs.push(songTitle);
      unlockedMaster = true;
    }
  }
  saveState();
  return { gained, unlockedMaster };
}

window.addEventListener("DOMContentLoaded", loadState);
