// Deterministic screenshot staging via ?shot=gameplay|complete|title|map: real game states frozen for 1280x720 renders, every staged word solver-verified on the staged grid.
function shotParam() {
  try {
    return new URLSearchParams(window.location.search).get("shot") || "";
  } catch (e) {
    return "";
  }
}
function stageProgress() {
  App.progress = defaultProgress();
  App.progress.stars = { 1: 3, 2: 3, 3: 2, 4: 3, 5: 3 };
  App.progress.records = { 1: 1640, 2: 1780, 3: 1490, 4: 1960, 5: 2850 };
  App.progress.unlocked = 6;
  App.progress.coins = 340;
  App.progress.streak = 3;
  App.progress.levelsDone = 5;
  App.progress.goldenWords = 9;
  App.progress.bestChain = 3;
  App.progress.hints = 3;
  App.progress.shuffles = 2;
}
var SHOT_GRID = [
  "W", "A", "V", "E", "A", "S",
  "B", "E", "S", "H", "H", "S",
  "S", "A", "A", "C", "E", "E",
  "B", "O", "A", "T", "I", "L",
  "S", "A", "N", "T", "I", "L",
  "S", "U", "N", "D", "E", "A"
];
var SHOT_PLANTED = [
  { word: "BEACH", path: [6, 7, 14, 15, 10] },
  { word: "WAVE", path: [0, 1, 2, 3] },
  { word: "SAND", path: [24, 25, 26, 33] },
  { word: "SUN", path: [30, 31, 32] },
  { word: "SEA", path: [12, 7, 13] },
  { word: "BOAT", path: [18, 19, 20, 21] },
  { word: "TIDE", path: [27, 28, 33, 34] },
  { word: "SHELL", path: [8, 9, 16, 23, 29] }
];
function stageGameplayShot() {
  startLevel(4, { seed: 42, frozen: true });
  Play.grid = SHOT_GRID.slice();
  Play.planted = SHOT_PLANTED.map(function (p) { return { word: p.word, path: p.path.slice() }; });
  Play.goldenIdx = 14;
  Play.found = ["WAVE", "SAND", "SUN", "SEA", "BOAT", "TIDE", "SHELL"];
  Play.foundSet = new Set(Play.found);
  Play.goldenWords = new Set(["TIDE", "SHELL"]);
  Play.goldMultByWord = { TIDE: 2, SHELL: 3 };
  Play.score = 1230;
  Play.combo = { count: 7, best: 7, meter: 0.875 };
  Play.chain = { streak: 2, best: 2, lastMultiplier: 3, goldWords: 2 };
  Play.lastChip = "+450 = SHELL 150 ×3 GOLDEN";
  Play.lastLongWord = true;
  Play.timeLeft = 84;
  Play.drag.active = true;
  Play.drag.path = [6, 7, 14, 15, 10];
  renderTiles();
  refreshPlayHud();
  refreshFoundList();
  refreshTileStates();
  var burst = document.getElementById("golden-burst");
  if (burst) {
    burst.textContent = "★ GOLDEN CHAIN ×3!";
    burst.style.opacity = "1";
    burst.style.animation = "none";
    burst.style.transform = "translateX(-50%) scale(1.05)";
  }
  var longChip = document.getElementById("long-chip");
  if (longChip) longChip.classList.add("show");
  var bonus = document.getElementById("timer-bonus");
  if (bonus) bonus.classList.add("show");
  showPlayMessage("SHELL · kerang  +450  ★×3", false);
  var msg = document.getElementById("play-message");
  if (msg) msg.style.opacity = "1";
}
function stageCompleteShot() {
  startLevel(5, { seed: 7, frozen: true });
  Play.found = ["BEACH", "WAVE", "SAND", "SUN", "SEA", "BOAT", "TIDE", "SHELL", "PEARL"];
  Play.foundSet = new Set(Play.found);
  Play.score = 2850;
  Play.result = { stars: 3, isRecord: true, record: 2850, score: 2850, timeLeft: 36, words: 9, bestCombo: 8, bestChain: 3, goldWords: 4 };
  showScreen("complete");
}
function stageTitleShot() {
  showScreen("title");
}
function stageMapShot() {
  showScreen("map");
}
function applyShotStaging() {
  var shot = shotParam();
  if (!shot) return false;
  App.shotMode = shot;
  stageProgress();
  if (shot === "gameplay") stageGameplayShot();
  else if (shot === "complete") stageCompleteShot();
  else if (shot === "title") stageTitleShot();
  else if (shot === "map") stageMapShot();
  else return false;
  return true;
}
