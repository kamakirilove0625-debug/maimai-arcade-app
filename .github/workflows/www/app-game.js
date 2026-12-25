const SONG_CATALOG = [
  { title: "果ての空、僕らが見た光。", genre: "maimai", ver: "PRiSM", lv: "Lv.14", diff: "MASTER", constant: 14.3, utage: false },
  { title: "氷滅の135小節", genre: "maimai", ver: "FESTiVAL", lv: "Lv.14+", diff: "MASTER", constant: 14.8, utage: false },
  { title: "系ぎて", genre: "maimai", ver: "BUDDiES", lv: "Lv.14+", diff: "MASTER", constant: 14.9, utage: false },
  { title: "Paradisoda", genre: "maimai", ver: "PRiSM", lv: "Lv.13+", diff: "EXPERT", constant: 13.7, utage: false },
  { title: "居並ぶ穀物と溜息まじりの運送屋", genre: "maimai", ver: "MAGiCAL", lv: "Lv.14", diff: "MASTER", constant: 14.4, utage: false },
  { title: "AFTER PANDORA", genre: "maimai", ver: "PRiSM PLUS", lv: "Lv.14+", diff: "MASTER", constant: 14.9, utage: false },
  { title: "Xaleid◆scopiX", genre: "maimai", ver: "PRiSM PLUS", lv: "Lv.15", diff: "Re:MASTER", constant: 15.0, utage: false },
  { title: "Ref:rain (for 7th Heaven)", genre: "maimai", ver: "PRiSM PLUS", lv: "Lv.13", diff: "EXPERT", constant: 13.2, utage: false },
  { title: "ヒビカセ", genre: "niconico＆ボーカロイド", ver: "ORANGE", lv: "Lv.12+", diff: "MASTER", constant: 12.8, utage: false },
  { title: "ナイト・オブ・ナイツ", genre: "東方Project", ver: "maimai", lv: "Lv.13", diff: "MASTER", constant: 13.4, utage: false },
  { title: "GIGANTØMAKHIA", genre: "オンゲキ＆CHUNITHM", ver: "Splash", lv: "Lv.14+", diff: "MASTER", constant: 14.8, utage: false },
  { title: "【宴】超回転・万華鏡の宴", genre: "宴会場", ver: "MAGiCAL", lv: "Lv.14", diff: "UTAGE", constant: 14.0, utage: true }
];

const DIFF_FRAME_COLORS = {
  "BASIC": "#43a047",
  "ADVANCED": "#fbc02d",
  "EXPERT": "#e53935",
  "MASTER": "#8e24aa",
  "Re:MASTER": "#ce93d8",
  "UTAGE": "#d81b60"
};

let currentCatGroup = "ジャンル";
let currentCatValue = "ALL";
let selectTimer99 = 99;
let selectTimerInterval = null;
let selectedSong = SONG_CATALOG[0];

function openSongSelectScreen() {
  let sec = document.getElementById("screen-select");
  if (!sec) {
    sec = document.createElement("div");
    sec.id = "screen-select";
    sec.className = "screen";
    document.body.appendChild(sec);
  }

  clearInterval(selectTimerInterval);
  selectTimer99 = 99;
  selectTimerInterval = setInterval(() => {
    if (activeSession.mode !== "FREEDOM" && selectTimer99 > 0) {
      selectTimer99--;
      const tEl = document.getElementById("uiTimer99");
      if (tEl) tEl.innerText = `TIME: ${selectTimer99}秒`;
    }
  }, 1000);

  window.speakPartner("select");
  renderSongSelect();
  openScreen("screen-select");

  // 自動フレンドとのマルチ時は選曲順ランダムで自動選曲通知
  if (window.isMultiPlayActive && !window.isManualFriendParty && activeSession.mode !== "FREEDOM") {
    const party = appState.friends.filter(x => x.party);
    if (party.length > 0 && Math.random() < 0.5) {
      const picker = party[Math.floor(Math.random() * party.length)];
      setTimeout(() => {
        alert(`★ ランダム順選曲：${picker.name} が『${picker.fav}』を選曲しました！ ★`);
      }, 600);
    }
  }
}
function renderSongSelect() {
  const sec = document.getElementById("screen-select");
  const rivals = appState.friends.filter(x => x.rival).slice(0, 3);
  let rivalHtml = `<div style="background:#0d1630;border:1px solid #3949ab;border-radius:8px;padding:6px;font-size:11px;text-align:left;margin-bottom:8px;">
    <div style="color:#ffeb3b;font-weight:bold;">◆ RIVAL SCORE (最大3人) ◆</div>`;
  rivals.forEach(r => { rivalHtml += `<div>${r.name}: ${r.ach.toFixed(4)}%</div>`; });
  rivalHtml += `</div>`;

  const timerLabel = activeSession.mode === "FREEDOM" ? "FREEDOM (10分制限)" : `TIME: ${selectTimer99}秒`;

  let html = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
      <span id="uiTimer99" style="background:#e65100;padding:4px 10px;border-radius:6px;font-weight:bold;font-size:13px;">${timerLabel}</span>
      <span style="font-size:12px;color:#80d8ff;">MODE: ${activeSession.mode}</span>
    </div>
    ${rivalHtml}
    <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:4px;margin-bottom:8px;">
      <button class="btn btn-blue" style="padding:6px;font-size:11px;" onclick="setCatFilter('ジャンル','ALL')">全ジャンル</button>
      <button class="btn btn-orange" style="padding:6px;font-size:11px;" onclick="setCatFilter('ランク別','SSS+')">ランク別</button>
      <button class="btn btn-green" style="padding:6px;font-size:11px;" onclick="setCatFilter('バージョン別','PRiSM')">Ver別</button>
      <button class="btn btn-purple" style="padding:6px;font-size:11px;" onclick="setCatFilter('レベル別','Lv.14')">Lv.1-15</button>
      <button class="btn btn-pink" style="padding:6px;font-size:11px;" onclick="openUtageCategory()">宴会場</button>
    </div>
    <div style="font-size:12px;color:#ffeb3b;margin-bottom:6px;">[カテゴリー: ${currentCatGroup} / ${currentCatValue}]</div>`;

  const filtered = SONG_CATALOG.filter(s => {
    if (currentCatGroup === "宴会場") return s.utage;
    if (s.utage) return false;
    if (currentCatValue === "ALL") return true;
    return s.genre === currentCatValue || s.ver.includes(currentCatValue) || s.lv.includes(currentCatValue);
  });

  filtered.forEach((s, i) => {
    const fCol = DIFF_FRAME_COLORS[s.diff] || "#8e24aa";
    html += `<div class="card" style="border:3px solid ${fCol};padding:10px;margin:6px 0;" onclick="startRhythmPlay('${s.title}')">
      <div style="display:flex;justify-content:space-between;">
        <span style="font-weight:bold;font-size:14px;">${s.title}</span>
        <span style="background:${fCol};padding:2px 6px;border-radius:4px;font-size:11px;">${s.diff} ${s.lv}</span>
      </div>
      <div style="font-size:11px;color:#b0bec5;margin-top:3px;">${s.genre} | Ver.${s.ver} | 定数:${s.constant}</div>
    </div>`;
  });

  html += `<button class="btn btn-gray" onclick="openScreen('screen-home')">モード選択へ戻る</button>`;
  sec.innerHTML = html;
}

function setCatFilter(grp, val) {
  currentCatGroup = grp;
  currentCatValue = val;
  renderSongSelect();
}

function openUtageCategory() {
  if (appState.rating < 10000) {
    alert(`宴会場カテゴリーはノーマルモード内で でらっくすレーティング 10000 以上で開放されます！(現在: ${appState.rating})`);
    return;
  }
  currentCatGroup = "宴会場";
  currentCatValue = "宴会場 (UTAGE)";
  renderSongSelect();
}

function startRhythmPlay(songTitle) {
  clearInterval(selectTimerInterval);
  selectedSong = SONG_CATALOG.find(x => x.title === songTitle) || SONG_CATALOG[0];
  window.speakPartner("start");

  let sec = document.getElementById("screen-play");
  if (!sec) {
    sec = document.createElement("div");
    sec.id = "screen-play";
    sec.className = "screen";
    document.body.appendChild(sec);
  }

  let tapCount = 0;
  const maxNotes = 16;
  const retryBtn = activeSession.mode === "FREEDOM"
    ? `<button class="btn btn-orange" style="margin-top:10px;" onclick="startRhythmPlay('${selectedSong.title}')">QUICK RETRY (即やり直し)</button>`
    : "";

  sec.innerHTML = `
    <div style="font-size:14px;color:#ffeb3b;font-weight:bold;">♪ ${selectedSong.title} [${selectedSong.diff} ${selectedSong.lv}]</div>
    <div id="playScoreDisp" style="font-size:22px;color:#4fc3f7;margin:8px 0;">ACHIEVEMENT: 100.5000% (0/${maxNotes})</div>
    <div id="ringBoard" style="width:280px;height:280px;margin:14px auto;border-radius:50%;border:6px solid #00e5ff;position:relative;background:radial-gradient(#1a237e,#050a18);">
      <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:13px;color:#fff;">円周の8ボタンを<br>タップしてプレイ！</div>
    </div>
    ${retryBtn}
    <button class="btn btn-green" onclick="finishTrackPlay(100.6500)">演奏終了してリザルトへ (AP+達成テスト)</button>
  `;
  openScreen("screen-play");

  const board = document.getElementById("ringBoard");
  for (let b = 0; b < 8; b++) {
    const angle = (b * 45 - 67.5) * Math.PI / 180;
    const x = 140 + 115 * Math.cos(angle) - 22;
    const y = 140 + 115 * Math.sin(angle) - 22;
    const btn = document.createElement("div");
    btn.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:44px;height:44px;border-radius:50%;background:#ff4081;border:2px solid #fff;display:flex;align-items:center;justify-content:center;font-weight:bold;`;
    btn.innerText = b + 1;
    btn.onclick = () => {
      tapCount++;
      btn.style.background = "#00e676";
      setTimeout(() => { btn.style.background = "#ff4081"; }, 150);
      document.getElementById("playScoreDisp").innerText = `CRITICAL PERFECT! (${tapCount}/${maxNotes})`;
      if (tapCount >= maxNotes) finishTrackPlay(100.7500);
    };
    board.appendChild(btn);
  }
}

function finishTrackPlay(ach) {
  const res = calcAndAddRating(selectedSong.title, selectedSong.constant, ach, selectedSong.diff);
  const mult = appState.selectedMult || 1;
  const distGain = 14 * mult;
  appState.chihoKm += distGain;
  if (!appState.chihoProgressMap) appState.chihoProgressMap = {};
  appState.chihoProgressMap[appState.selectedChiho] = (appState.chihoProgressMap[appState.selectedChiho] || 0) + distGain;

  if (mult === 2 && appState.ticket2x > 0) appState.ticket2x--;
  if (mult === 3 && appState.ticket3x > 0) appState.ticket3x--;
  appState.selectedMult = 1;
  appState.mile += window.isMultiPlayActive ? 250 : 100;
  saveState();

  // S (97.0000%) 未満は枠色変化なし
  const borderCol = ach >= 97.0000 ? "#ffd54f" : "#37474f";
  window.speakPartner(ach >= 100.0 ? "clear" : "select");

  let sec = document.getElementById("screen-result");
  if (!sec) {
    sec = document.createElement("div");
    sec.id = "screen-result";
    sec.className = "screen";
    document.body.appendChild(sec);
  }

  const masterMsg = res.unlockedMaster ? `<div style="color:#ea80fc;font-weight:bold;">★ MASTER & Re:MASTER 譜面解禁！ ★</div>` : "";
  sec.innerHTML = `
    <h3 style="color:#ffeb3b;">◆ TRACK RESULT ◆</h3>
    <div class="card" style="border:4px solid ${borderCol};text-align:center;">
      <div style="font-size:16px;font-weight:bold;">${selectedSong.title}</div>
      <div style="font-size:28px;color:#00e5ff;font-weight:900;margin:8px 0;">${ach.toFixed(4)}%</div>
      ${masterMsg}
      <div style="font-size:13px;">単曲レート: +${res.gained} (総合: ${appState.rating})</div>
      <div style="font-size:13px;">ちほー進行: +${distGain}km (${appState.selectedChiho}: ${appState.chihoKm.toFixed(1)}km)</div>
      <div style="font-size:13px;color:#69f0ae;">獲得MILE: +${window.isMultiPlayActive ? 250 : 100} MILE</div>
    </div>
    <button class="btn btn-blue" onclick="nextTrackFlow()">次へ進む</button>
  `;
  openScreen("screen-result");
}

function nextTrackFlow() {
  if (activeSession.mode === "KALEIDX") {
    onKaleidxTrackCleared();
    return;
  }
  if (activeSession.mode === "COURSE") {
    if (activeSession.trackNum < 4) {
      activeSession.trackNum++;
      activeSession.life = Math.min(activeSession.maxLife, activeSession.life + activeSession.recovery);
      updateCreditBar();
      openSongSelectScreen();
    } else {
      alert(`★ 段位認定【${activeSession.courseTitle}】合格！ ★\n最終残LIFE: ${activeSession.life}`);
      activeSession.mode = "NORMAL";
      openScreen("screen-home");
    }
    return;
  }
  if (activeSession.mode === "FREEDOM") {
    if (activeSession.freedomSec > 0) openSongSelectScreen();
    else { alert("FREEDOM TIME 終了！お疲れ様でした！"); openScreen("screen-title"); }
    return;
  }

  if (activeSession.trackNum < activeSession.maxTracks) {
    activeSession.trackNum++;
    updateCreditBar();
    openSongSelectScreen();
  } else {
    window.isMultiPlayActive = false;
    alert(`◆ TOTAL RESULT — GAME OVER ◆\n全${activeSession.maxTracks}トラック完了！\n総合レーティング: ${appState.rating} / 所持MILE: ${appState.mile}\nTHANK YOU FOR PLAYING!`);
    openScreen("screen-title");
  }
}
