const KALEIDX_GATES = [
  {
    id: "BLUE",
    name: "青の扉 (青春エリア)",
    boss: "果ての空、僕らが見た光。",
    doorCond: "扉出現:『スカイストリートちほー』完走 (600km)",
    keyCond: "青の鍵: 青春エリア対象曲(ヒビカセ/U.S.A.等)プレイ",
    reqChiho: "スカイストリートちほー",
    reqKm: 600,
    color: "#1e88e5"
  },
  {
    id: "WHITE",
    name: "白の扉 (神様エリア)",
    boss: "氷滅の135小節",
    doorCond: "扉出現:『天界ちほー』完走 (800km)",
    keyCond: "白の鍵: 大国奏音関連曲(封焔の135秒/ツムギボシ等)プレイ",
    reqChiho: "天界ちほー",
    reqKm: 800,
    color: "#b0bec5"
  },
  {
    id: "PURPLE",
    name: "紫の扉 (黒薔薇エリア)",
    boss: "有明/Ariake",
    doorCond: "扉出現:『ブラックローズちほー』完走 (900km)",
    keyCond: "紫の鍵: 言ノ葉Project曲(言ノ葉カルマ/咲キ誇レ常世ノ華等)プレイ",
    reqChiho: "ブラックローズちほー",
    reqKm: 900,
    color: "#8e24aa"
  },
  {
    id: "BLACK",
    name: "黒の扉 (終末エリア)",
    boss: "宙天",
    doorCond: "扉出現:『メトロポリスちほー』完走 (750km)",
    keyCond: "黒の鍵: 歴代KOP課題曲(GIGANTØMAKHIA/系ぎて等)プレイ",
    reqChiho: "メトロポリスちほー",
    reqKm: 750,
    color: "#37474f"
  },
  {
    id: "YELLOW",
    name: "黄の扉 (なないろエリア)",
    boss: "Åntinomiε",
    doorCond: "扉出現:『なないろちほー』完走 (850km)",
    keyCond: "黄の鍵: 「ランダム選曲」(またはParadisoda/ホシシズク)でプレイ",
    reqChiho: "なないろちほー",
    reqKm: 850,
    color: "#fbc02d"
  },
  {
    id: "RED",
    name: "赤の扉 (ドラゴン・世界樹エリア)",
    boss: "FLΛME/FRΦST",
    doorCond: "扉出現:『ドラゴンちほー』完走 (1000km)",
    keyCond: "赤の鍵: ドラゴン/龍関連曲(ドラゴンエネルギー/神室雪月花等)プレイ",
    reqChiho: "ドラゴンちほー",
    reqKm: 1000,
    color: "#e53935"
  },
  {
    id: "PRISM",
    name: "★プリズムタワー★ [マスターキー]",
    boss: "World's end BLACKBOX",
    doorCond: "開放条件: 青・白・紫・黒・黄・赤の6扉制覇(6フラグメント)",
    keyCond: "マスターキー自動生成",
    color: "#00acc1"
  },
  {
    id: "K1",
    name: "KALEIDXSCOPE (1回目・異常領域)",
    boss: "ERROR: 110112050904241903151605",
    doorCond: "開放条件: プリズムタワー制覇後に強制出現",
    keyCond: "システム異常領域",
    color: "#880e4f"
  },
  {
    id: "HOPE",
    name: "✦ 希望の扉 ✦ [AFTER PANDORA]",
    boss: "AFTER PANDORA",
    doorCond: "開放条件: KALEIDXSCOPE(1回目)ストップエラー観測後",
    keyCond: "7sRefちほー関連曲で「サイゴノキボウ」発見",
    color: "#ffb300"
  },
  {
    id: "K2",
    name: "✦ Xaleid◆scopiX ✦ [最終章・2段階決戦]",
    boss: "Xaleid◆scopiX (Re:MASTER Lv.15)",
    doorCond: "開放条件: 希望の扉制覇で『希望の鍵』獲得後",
    keyCond: "希望の鍵セット(前半2分40秒＋後半専用LIFE300)",
    color: "#4a148c"
  }
];

let activeKaleidxGate = null;

function getGateUnlockStatus(g) {
  if (!appState.chihoProgressMap) appState.chihoProgressMap = {};
  if (!appState.obtainedKeys) appState.obtainedKeys = [];
  const c = appState.clearedGates;

  if (["BLUE", "WHITE", "PURPLE", "BLACK", "YELLOW", "RED"].includes(g.id)) {
    const curKm = appState.chihoProgressMap[g.reqChiho] || 0;
    const doorOpen = curKm >= g.reqKm;
    const hasKey = appState.obtainedKeys.includes(g.id);
    return {
      unlocked: doorOpen && hasKey,
      detail: `①${g.reqChiho}: ${curKm.toFixed(0)}/${g.reqKm}km (${doorOpen ? "済" : "未"})<br>②鍵の獲得: ${hasKey ? "所持済" : "未獲得"}`
    };
  }
  if (g.id === "PRISM") {
    const ok = ["BLUE", "WHITE", "PURPLE", "BLACK", "YELLOW", "RED"].every(x => c.includes(x));
    return { unlocked: ok, detail: g.doorCond };
  }
  if (g.id === "K1") return { unlocked: c.includes("PRISM"), detail: g.doorCond };
  if (g.id === "HOPE") return { unlocked: c.includes("K1"), detail: g.doorCond };
  if (g.id === "K2") return { unlocked: c.includes("HOPE"), detail: g.doorCond };
  return { unlocked: false, detail: "" };
}

function getGateRelaxation(id) {
  const p = appState.playCount;
  if (id === "HOPE") return { life: p >= 15 ? 10 : 1, diff: "MASTER以上" };
  if (id === "K2") return { life: p >= 15 ? 10 : 5, diff: "MASTER以上 (後半LIFE300)" };
  if (p >= 25) return { life: 999, diff: "全難易度(BASIC〜)" };
  if (p >= 15) return { life: 100, diff: "EXPERT以上" };
  if (p >= 10) return { life: 50, diff: "MASTER以上" };
  if (p >= 6) return { life: 30, diff: "MASTER以上" };
  if (p >= 3) return { life: 10, diff: "MASTER以上" };
  return { life: 1, diff: "MASTER限定(初期)" };
}

function openKaleidxScreen() {
  let sec = document.getElementById("screen-kaleidx");
  if (!sec) {
    sec = document.createElement("div");
    sec.id = "screen-kaleidx";
    sec.className = "screen";
    document.body.appendChild(sec);
  }
  const rel = getGateRelaxation("BLUE");
  let html = `<h3 style="color:#ea80fc;">✦ KALEIDXSCOPE — 万華鏡の扉配置 — ✦</h3>
    <div style="font-size:12px;color:#80d8ff;margin-bottom:8px;">
      経過日数(累計プレイ): ${appState.playCount}回 | 緩和: LIFE ${rel.life} (${rel.diff})
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">`;

  KALEIDX_GATES.forEach((g, idx) => {
    const st = getGateUnlockStatus(g);
    const clr = appState.clearedGates.includes(g.id);
    const rInfo = getGateRelaxation(g.id);
    const spanFull = (idx >= 6) ? "grid-column:span 2;" : "";
    const borderStyle = st.unlocked ? `border:3px solid ${g.color};background:#120826;` : "border:2px dashed #555;background:#0d0d12;opacity:0.85;";
    const badge = clr ? "【★制覇済★】" : (st.unlocked ? "【扉・鍵揃い／挑戦可】" : "🔒【条件未達成】");

    html += `<div style="${spanFull}${borderStyle}border-radius:16px 16px 4px 4px;padding:9px;" onclick="selectKaleidxGate(${idx})">
      <div style="font-size:11px;color:#ffeb3b;">${badge}</div>
      <div style="font-weight:bold;font-size:13px;margin:3px 0;">${g.name}</div>
      <div style="font-size:10px;color:#ccc;line-height:1.4;">${st.unlocked ? `LIFE:${rInfo.life} (${rInfo.diff})<br>BOSS:${g.boss}` : `${g.doorCond}<br>${g.keyCond}<br><span style="color:#80d8ff;">${st.detail}</span>`}</div>
    </div>`;
  });

  html += `</div>
    <button class="btn btn-purple" onclick="progressGateConditionStep()">選択中ちほー完走＆対象鍵の探索を進める</button>
    <button class="btn btn-blue" onclick="simulateDays()">経過日数(プレイ回数+3)を進めて緩和</button>
    <button class="btn btn-gray" onclick="openScreen('screen-home')">戻る</button>`;
  sec.innerHTML = html;
  openScreen("screen-kaleidx");
}

function progressGateConditionStep() {
  if (!appState.chihoProgressMap) appState.chihoProgressMap = {};
  if (!appState.obtainedKeys) appState.obtainedKeys = [];

  for (const g of KALEIDX_GATES.slice(0, 6)) {
    const cur = appState.chihoProgressMap[g.reqChiho] || 0;
    if (cur < g.reqKm) {
      appState.chihoProgressMap[g.reqChiho] = g.reqKm;
      saveState();
      alert(`★『${g.reqChiho}』を完走しました！\n【${g.name}】が万華鏡に出現しました！`);
      openKaleidxScreen();
      return;
    }
    if (!appState.obtainedKeys.includes(g.id)) {
      appState.obtainedKeys.push(g.id);
      saveState();
      alert(`★ 鍵の獲得条件を達成！ ★\n(${g.keyCond})\n【${g.name}】の鍵を入手しました！`);
      openKaleidxScreen();
      return;
    }
  }
  alert("6つの扉すべてのちほー完走＆鍵の獲得が完了しています！");
}

function simulateDays() {
  appState.playCount += 3;
  saveState();
  openKaleidxScreen();
}

function selectKaleidxGate(idx) {
  const g = KALEIDX_GATES[idx];
  const st = getGateUnlockStatus(g);
  if (!st.unlocked) {
    alert(`🔒 条件を満たしていないため扉は開きません。\n\n${g.doorCond}\n${g.keyCond}`);
    return;
  }
  stopFreedomTimer();
  const rInfo = getGateRelaxation(g.id);
  activeKaleidxGate = g;
  activeSession = {
    mode: "KALEIDX",
    trackNum: 1,
    maxTracks: g.id === "K2" ? 1 : 3,
    life: rInfo.life,
    maxLife: rInfo.life,
    recovery: 0,
    courseTitle: g.name
  };
  if (g.id === "K2") {
    alert("【希望の鍵 認証】Re:MASTER Lv.15 昇格！\n『Xaleid◆scopiX』 - xi -\n前半フェーズ終了後、後半専用LIFE 300へ移行します！");
  }
  updateCreditBar();
  openSongSelectScreen();
}

function onKaleidxTrackCleared() {
  if (!activeKaleidxGate) return;
  if (activeSession.trackNum < activeSession.maxTracks) {
    activeSession.trackNum++;
    alert(`領域突破 (回復なし) → 残りLIFE: ${activeSession.life}\n次は TRACK ${activeSession.trackNum}/${activeSession.maxTracks} へ！`);
    openSongSelectScreen();
    return;
  }

  const id = activeKaleidxGate.id;
  if (!appState.clearedGates.includes(id)) appState.clearedGates.push(id);
  saveState();

  if (id === "PRISM") {
    alert("【WARNING】システムに異常が確認されました\nプリズムタワー制覇後、背景にノイズが走る…\n『KALEIDXSCOPE (1回目)』が出現しました！");
  } else if (id === "K1") {
    alert("STOP ERROR: 110112050904241903151605\n「サイゴノキボウ」が発見されました。\n7つ目の扉『希望の扉』が開放されました！");
  } else if (id === "HOPE") {
    alert("★ 希望の扉 制覇！『AFTER PANDORA』解禁 ★\n『希望の鍵』を獲得しました！最終章『Xaleid◆scopiX』へ挑めます！");
  } else if (id === "K2") {
    alert("★ KALEIDXSCOPE 完全制覇！7sRef 救済完了 ★\n『Xaleid◆scopiX』完走！\nEXTRA TRACK『Ref:rain (for 7th Heaven)』＆パートナー『リズ』獲得！");
  } else {
    alert(`★ ${activeKaleidxGate.name} 制覇！ ★\nボス曲『${activeKaleidxGate.boss}』解禁！`);
  }
  activeKaleidxGate = null;
  activeSession.mode = "NORMAL";
  openScreen("screen-home");
}
