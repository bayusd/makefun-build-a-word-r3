// Boot and screen router for BUILD A WORD — Golden Chain: loads saved progress, scales the 1280x720 stage to the window, and opens the title screen or a staged screenshot state.
var App = {
  progress: null,
  screen: "title",
  shotMode: ""
};
function showScreen(name) {
  App.screen = name;
  ["title", "map", "play", "complete", "fail"].forEach(function (s) {
    var el = document.getElementById("screen-" + s);
    if (el) el.classList.toggle("active", s === name);
  });
  if (name !== "play") stopPlayTimer();
  if (name === "title") renderTitleScreen();
  if (name === "map") renderMapScreen();
  if (name === "complete") renderCompleteScreen();
  if (name === "fail") renderFailScreen();
}
function fitStage() {
  var stage = document.getElementById("stage");
  var scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
  stage.style.transform = "scale(" + scale + ")";
}
function bootGame() {
  App.progress = loadProgress();
  setSoundEnabled(App.progress.sound);
  fitStage();
  window.addEventListener("resize", fitStage);
  document.addEventListener("keydown", handlePlayKey);
  if (!applyShotStaging()) showScreen("title");
}
document.addEventListener("DOMContentLoaded", bootGame);
// Test hooks for headless playthroughs: read the real game state and drive wins through the same code paths a player uses.
window.BAW = {
  app: function () { return App; },
  play: function () { return Play; },
  screen: function () { return App.screen; },
  startLevel: function (level, seed) { return startLevel(level, { seed: seed }); },
  submitPath: function (path) { submitPath(path); },
  plantedWords: function () { return Play ? Play.planted.map(function (p) { return { word: p.word, path: p.path.slice() }; }) : []; },
  findable: function () { return Play ? findAllWords(Play.grid, Play.foundSet) : []; },
  state: function () {
    if (!Play) return { screen: App.screen };
    return {
      screen: App.screen,
      level: Play.level,
      score: Play.score,
      found: Play.found.slice(),
      target: Play.cfg.target,
      timeLeft: Play.timeLeft,
      combo: Play.combo.count,
      comboBest: Play.combo.best,
      chainStreak: Play.chain.streak,
      chainBest: Play.chain.best,
      chainLastMult: Play.chain.lastMultiplier,
      chainNextMult: nextChainMultiplier(Play.chain),
      goldWords: Play.chain.goldWords,
      lastChip: Play.lastChip,
      goldenIdx: Play.goldenIdx,
      grid: Play.grid.slice(),
      over: Play.over,
      paused: Play.paused,
      hints: App.progress.hints,
      shuffles: App.progress.shuffles,
      unlocked: App.progress.unlocked,
      stars: App.progress.stars
    };
  },
  debugWin: function () {
    if (!Play) return;
    Play.found = Play.planted.slice(0, Play.cfg.target).map(function (p) { return p.word; });
    Play.foundSet = new Set(Play.found);
    Play.score = Math.max(Play.score, Play.cfg.star3 + 120);
    winLevel();
  },
  debugSetTime: function (sec) { if (Play) Play.timeLeft = sec; },
  debugSubmitWord: function (word) {
    if (!Play) return false;
    var hits = findAllWords(Play.grid, Play.foundSet).filter(function (h) { return h.word === word; });
    if (hits.length === 0) return false;
    submitPath(hits[0].path);
    return true;
  }
};
