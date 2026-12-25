const PARTNER_VOICES = [
  { id: "DERAKKUMA", name: "でらっくま", cv: "三森すずこ", login: "大変なことになっちゃったマ～イ！", select: "楽曲を選ぶマイ！", start: "準備が出来たら、トラックスタート！", clear: "でらでらでら～っくす！神様降臨マーイ！", touch: "叩いちゃだめマーイ" },
  { id: "KANADERA", name: "カナデラ", cv: "結川あさき", login: "特別にカナデラと呼ぶことを許すぞ！", select: "遊ぶ曲、選べるかな？", start: "準備、できたかな？", clear: "このスコア、王国中が驚くよ！王国一の腕前に違いない！", touch: "いたずらはお手の物だぞ！" },
  { id: "RAS", name: "ラズ", cv: "佐倉綾音", login: "カデコリーを選んでね！", select: "遊ぶ曲を選んでね！", start: "これでいいかな？", clear: "すっっごいよぉ！！神ワザすぎる～！", touch: "今日も元気にいってみよー！" },
  { id: "OTOHIME", name: "乙姫", cv: "浅川悠", login: "先客万来じゃー！！", select: "遊ぶ曲を選ぶのじゃ", start: "これで良いのかのう？", clear: "素敵！また舞い踊ってね！", touch: "いつもよりおおくまわっておるのじゃぁ～！！！！" },
  { id: "MILK", name: "みるく", cv: "伊藤あすか", login: "よく来たにゃ～！", select: "遊ぶ曲を選ぶにゃ！", start: "これでいいのかにゃ？", clear: "にゃにゃ！？すごすぎるにゃー！！", touch: "これでたっくさんおおっきくなるにゃー！" },
  { id: "SALT", name: "ソルト", cv: "五十嵐裕美", login: "うむ...頑張るです", select: "パン食べるです？", start: "いい匂い、するです。。。", clear: "……完璧。よくやったね", touch: "く...くすぐったいです...! にゃにゃ～ん ごろごろ～" },
  { id: "SHAMA", name: "しゃま", cv: "種﨑敦美", login: "あら、いらっしゃい", select: "私でいいのかしら？", start: "案内してあげるわね", clear: "お姉さん、本気にしちゃっていいのかしら？", touch: "うふ、だめよ？触っちゃ、だーめ！" },
  { id: "CHIFFON", name: "シフォン", cv: "MAKO", login: "ごきげんよう、準備はよろしいですか？", select: "どの楽曲をお選びになりますか？", start: "それでは、参りましょう！", clear: "完璧なハーモニーです！", touch: "こらこら、まだ食べちゃメッですよ？" },
  { id: "RIZ", name: "リズ (7sRef)", cv: "KALEIDXSCOPE制覇", login: "7sRefの世界へようこそ。私が案内するね", select: "どの記憶の扉を開こうか？", start: "私たちの旋律を響かせよう！", clear: "これが私たちの紡いだ奇跡だね！", touch: "光と音の交差する場所で、また会えたね" }
];

window.isMultiPlayActive = false;
window.isManualFriendParty = false;

window.speakPartner = function(type) {
  const p = PARTNER_VOICES.find(x => x.id === appState.partnerId) || PARTNER_VOICES[0];
  const line = p[type] || p.login;
  let box = document.getElementById("partnerSubBox");
  if (!box) {
    box = document.createElement("div");
    box.id = "partnerSubBox";
    box.style.cssText = "position:fixed;bottom:10px;left:5%;width:90%;background:rgba(15,20,45,0.95);border:2px solid #ff4081;border-radius:12px;padding:10px;z-index:9999;text-align:center;";
    box.onclick = () => window.speakPartner("touch");
    document.body.appendChild(box);
  }
  box.innerHTML = `<div style="font-size:11px;color:#ffeb3b;">◆ ${p.name} (CV: ${p.cv}) ◆</div><div style="font-size:13px;font-weight:bold;margin-top:3px;">「${line}」</div>`;
  box.style.display = "block";
  clearTimeout(window._partnerTimer);
  window._partnerTimer = setTimeout(() => { box.style.display = "none"; }, 4000);
};
function initSocialModules() {
  const area = document.getElementById("socialQuickArea");
  if (!area) return;

  area.innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;">
      <button class="btn btn-orange" onclick="openShopAndFriendScreen()">MILEショップ・2倍/3倍券<br>フレンド・マルチ設定</button>
      <button class="btn btn-pink" onclick="openPartnerSelectScreen()">PARTNER 変更<br>(ボイス・セリフ確認)</button>
    </div>
  `;

  // パートナー選択画面
  const pSec = document.createElement("div");
  pSec.id = "screen-partner";
  pSec.className = "screen";
  let pHtml = `<h3 style="color:#ff80ab;">◆ ナビゲートパートナー選択 ◆</h3>`;
  PARTNER_VOICES.forEach(p => {
    pHtml += `<div class="card" onclick="selectPartner('${p.id}')">
      <div style="font-weight:bold;color:#ffeb3b;">${p.name} <span style="font-size:11px;color:#80d8ff;">(CV: ${p.cv})</span></div>
      <div style="font-size:12px;">「${p.login}」</div>
    </div>`;
  });
  pHtml += `<button class="btn btn-gray" onclick="openScreen('screen-home')">戻る</button>`;
  pSec.innerHTML = pHtml;
  document.body.appendChild(pSec);
}

function openPartnerSelectScreen() {
  openScreen("screen-partner");
}

function selectPartner(id) {
  appState.partnerId = id;
  saveState();
  openScreen("screen-home");
  window.speakPartner("login");
}

function openShopAndFriendScreen() {
  let sec = document.getElementById("screen-social");
  if (!sec) {
    sec = document.createElement("div");
    sec.id = "screen-social";
    sec.className = "screen";
    document.body.appendChild(sec);
  }

  let html = `<h3 style="color:#ffeb3b;">◆ MILEショップ・2倍/3倍券・フレンドマルチ ◆</h3>
    <div class="card" style="text-align:center;">
      <div style="color:#4fc3f7;font-weight:bold;">所持MILE: ${appState.mile} MILE | マルチ参加券: ${appState.multiTickets} 枚</div>
      <div style="font-size:12px;margin-top:4px;">ちほー倍チケット所持: [2倍: ${appState.ticket2x}枚 / 3倍: ${appState.ticket3x}枚] (セット中: ${appState.selectedMult}倍)</div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;">
      <button class="btn btn-blue" style="font-size:12px;padding:10px;" onclick="buyShopItem('MULTI', 500)">マルチ参加券<br>(500 MILE)</button>
      <button class="btn btn-green" style="font-size:12px;padding:10px;" onclick="buyShopItem('2X', 200)">ちほー2倍券<br>(200 MILE)</button>
      <button class="btn btn-orange" style="font-size:12px;padding:10px;" onclick="buyShopItem('3X', 300)">ちほー3倍券<br>(300 MILE)</button>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
      <button class="btn btn-gray" style="font-size:12px;padding:8px;" onclick="setMultTicket(2)">2倍チケットをセット</button>
      <button class="btn btn-gray" style="font-size:12px;padding:8px;" onclick="setMultTicket(3)">3倍チケットをセット</button>
    </div>
    <div class="card">
      <div style="font-weight:bold;color:#80d8ff;margin-bottom:6px;">■ 身内・知り合いフレンド手動追加</div>
      <input id="inManualFriendName" placeholder="身内・知り合いのプレイヤー名を入力">
      <button class="btn btn-green" style="padding:10px;font-size:14px;" onclick="addManualFriend()">＋ 手動フレンド追加 (フリー選曲対応)</button>
    </div>
    <h4 style="color:#4fc3f7;margin:8px 0;">■ フレンドリスト (ライバル最大3人・マルチ同行)</h4>`;

  appState.friends.forEach((f, idx) => {
    const ruleTxt = f.manual ? "【身内・知り合い：どちらが選曲してもOK】" : "【自動フレンド：選曲順ランダム】";
    html += `<div class="card">
      <div style="font-weight:bold;">${f.name} <span style="font-size:12px;color:#ffeb3b;">Rating:${f.rating} (${f.ach.toFixed(4)}%)</span></div>
      <div style="font-size:11px;color:#80d8ff;margin:4px 0;">${ruleTxt}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
        <button class="btn ${f.rival ? 'btn-orange' : 'btn-gray'}" style="padding:8px;font-size:12px;" onclick="toggleRival(${idx})">${f.rival ? '★ライバル登録中' : 'ライバル登録'}</button>
        <button class="btn ${f.party ? 'btn-pink' : 'btn-blue'}" style="padding:8px;font-size:12px;" onclick="toggleParty(${idx})">${f.party ? '♥マルチ同行中' : 'マルチに誘う'}</button>
      </div>
    </div>`;
  });

  html += `<button class="btn btn-pink" onclick="startMultiPlaySession()">★ 選択中のフレンドとマルチ開始 (参加券1枚消費) ★</button>
    <button class="btn btn-gray" onclick="openScreen('screen-home')">戻る</button>`;

  sec.innerHTML = html;
  openScreen("screen-social");
}

function buyShopItem(type, cost) {
  if (appState.mile < cost) { alert(`MILEが不足しています！(必要: ${cost} MILE)`); return; }
  appState.mile -= cost;
  if (type === "MULTI") appState.multiTickets++;
  else if (type === "2X") appState.ticket2x++;
  else if (type === "3X") appState.ticket3x++;
  saveState();
  openShopAndFriendScreen();
}

function setMultTicket(m) {
  if ((m === 2 && appState.ticket2x <= 0) || (m === 3 && appState.ticket3x <= 0)) {
    alert(`${m}倍チケットを所持していません！ショップで交換してください。`);
    return;
  }
  appState.selectedMult = m;
  saveState();
  openShopAndFriendScreen();
}

function addManualFriend() {
  const inp = document.getElementById("inManualFriendName");
  const name = (inp && inp.value.trim()) ? inp.value.trim() : "身内フレンド";
  appState.friends.push({ name: `${name} (身内)`, rating: 14500, ach: 100.2500, fav: "お気に入り曲", manual: true, rival: false, party: true });
  saveState();
  openShopAndFriendScreen();
}

function toggleRival(idx) {
  const f = appState.friends[idx];
  if (!f.rival && appState.friends.filter(x => x.rival).length >= 3) {
    alert("ライバルは最大3人までしか登録できません！");
    return;
  }
  f.rival = !f.rival;
  saveState();
  openShopAndFriendScreen();
}

function toggleParty(idx) {
  appState.friends[idx].party = !appState.friends[idx].party;
  saveState();
  openShopAndFriendScreen();
}

function startMultiPlaySession() {
  if (activeSession.mode === "FREEDOM") {
    alert("フリーダムモード中はマルチプレイできません！");
    return;
  }
  const party = appState.friends.filter(x => x.party);
  if (party.length === 0) { alert("一緒に遊ぶフレンドを「マルチに誘う」で選択してください！"); return; }
  if (appState.multiTickets <= 0) { alert("マルチプレイ参加券が不足しています！ショップで500 MILEと交換してください。"); return; }

  appState.multiTickets--;
  window.isMultiPlayActive = true;
  window.isManualFriendParty = party.every(x => x.manual);
  saveState();

  const modeMsg = window.isManualFriendParty
    ? "【身内・知り合いパーティ】自分・フレンドどちらが選曲してもOKのフリー選曲です！"
    : "【自動フレンドパーティ】選曲の順番はランダムで切り替わります！";
  alert(`★ マルチプレイ開始！ ★\n同行: ${party.map(x => x.name).join("・")}\n${modeMsg}`);
  openScreen("screen-home");
}

window.addEventListener("DOMContentLoaded", initSocialModules);
