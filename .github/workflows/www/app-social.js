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
