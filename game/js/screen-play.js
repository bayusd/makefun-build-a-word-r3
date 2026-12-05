// Gameplay screen for BUILD A WORD — Golden Chain: 6x6 drag grid, the jumping golden tile, the x2-x3-x4 chain badge, score breakdown chips, long-word +2s, HINT, SHUFFLE, timer, and the found-words list with Indonesian glosses.
var Play = null;
var TILE_SIZE = 79;
var TILE_STEP = 87.4;
function tilePos(idx) {
  return { x: cellCol(idx) * TILE_STEP, y: cellRow(idx) * TILE_STEP };
}
function tileCenter(idx) {
  var p = tilePos(idx);
  return { x: p.x + TILE_SIZE / 2, y: p.y + TILE_SIZE / 2 };
}
function startLevel(level, opts) {
  opts = opts || {};
  var cfg = levelConfig(level);
  var seed = typeof opts.seed === "number" ? opts.seed : (Date.now() % 100000) + level * 131;
  var gen = generateGrid(level, seed);
  Play = {
    level: level,
    cfg: cfg,
    seed: seed,
    grid: gen.grid,
    planted: gen.planted,
    goldenIdx: gen.goldenIdx,
    found: [],
    foundSet: new Set(),
    goldenWords: new Set(),
    goldMultByWord: {},
    score: 0,
    combo: createComboState(),
    chain: createChainState(),
    lastChip: "",
    lastLongWord: false,
    timeLeft: cfg.timeSec,
    elapsed: 0,
    drag: createDragState(),
    paused: false,
    over: false,
    hintPath: [],
    hintTimers: [],
    shufflesUsed: 0,
    lastTickSec: -1,
    timerId: null,
    frozen: !!opts.frozen
  };
  renderPlayScreen();
  showScreen("play");
  startPlayTimer();
  return Play;
}
function stopPlayTimer() {
  if (Play && Play.timerId) {
    clearInterval(Play.timerId);
    Play.timerId = null;
  }
}
function startPlayTimer() {
  stopPlayTimer();
  if (!Play || Play.frozen) return;
  Play.timerId = setInterval(playTick, 100);
}
function playTick() {
  if (!Play || Play.paused || Play.over) return;
  Play.timeLeft -= 0.1;
  Play.elapsed += 0.1;
  var whole = Math.ceil(Play.timeLeft);
  if (whole <= 10 && whole >= 1 && whole !== Play.lastTickSec) {
    Play.lastTickSec = whole;
    playTick();
  }
  refreshPlayHud();
  if (Play.timeLeft <= 0) {
    Play.timeLeft = 0;
    loseLevel();
  }
}
function zoneSceneSvg(zoneId) {
  if (zoneId === "forest") {
    return '<svg class="play-scene" viewBox="0 0 1280 720" preserveAspectRatio="none" aria-hidden="true"><g fill="#3da35d" opacity=".5"><rect x="60" y="380" width="18" height="340" rx="9"/><rect x="112" y="330" width="18" height="390" rx="9"/><rect x="1150" y="360" width="18" height="360" rx="9"/><rect x="1202" y="320" width="18" height="400" rx="9"/></g><ellipse cx="640" cy="760" rx="760" ry="120" fill="#7ed37e" opacity=".55"/></svg>';
  }
  if (zoneId === "canyon") {
    return '<svg class="play-scene" viewBox="0 0 1280 720" preserveAspectRatio="none" aria-hidden="true"><path d="M0 720 L180 520 L340 620 L520 500 L700 720 Z" fill="#e08a3c" opacity=".5"/><path d="M760 720 L940 540 L1100 630 L1280 540 L1280 720 Z" fill="#f2b25c" opacity=".5"/><circle cx="1120" cy="120" r="52" fill="#ffb03a" opacity=".65"/></svg>';
  }
  if (zoneId === "snow") {
    return '<svg class="play-scene" viewBox="0 0 1280 720" preserveAspectRatio="none" aria-hidden="true"><path d="M0 720 L240 470 L420 720 Z" fill="#ffffff" opacity=".75"/><path d="M820 720 L1080 430 L1280 640 L1280 720 Z" fill="#ffffff" opacity=".75"/><path d="M1000 520 L1080 430 L1160 520 L1120 490 L1080 520 L1040 490 Z" fill="#eaf4ff"/></svg>';
  }
  return '<svg class="play-scene" viewBox="0 0 1280 720" preserveAspectRatio="none" aria-hidden="true"><circle cx="1180" cy="110" r="46" fill="#ffd23e" opacity=".8"/><path d="M0 660 Q160 620 320 660 T640 660 T960 660 T1280 660 L1280 720 L0 720 Z" fill="#4db8e8" opacity=".45"/><path d="M0 690 Q160 655 320 690 T640 690 T960 690 T1280 690 L1280 720 L0 720 Z" fill="#2f9fd8" opacity=".4"/><ellipse cx="140" cy="745" rx="360" ry="90" fill="#ffe9a8" opacity=".7"/></svg>';
}
function renderPlayScreen() {
  var el = document.getElementById("screen-play");
  el.className = "screen active zone-" + Play.cfg.zoneId;
  el.innerHTML =
    zoneSceneSvg(Play.cfg.zoneId) +
    '<div class="hud-bar">' +
      '<div class="hud-logo">BUILD A WORD <span class="gold">★</span></div>' +
      '<div class="hud-pill" id="hud-timer"><div class="hud-label">TIMER</div><div class="hud-value" id="hud-timer-val">' + formatTime(Play.timeLeft) + '</div><div class="timer-bonus" id="timer-bonus">+2s</div></div>' +
      '<div class="hud-pill"><div class="hud-label">SCORE</div><div class="hud-value" id="hud-score">0</div></div>' +
      '<div class="hud-pill chain-pill" id="hud-chain"><div class="hud-label">GOLDEN CHAIN</div><div class="hud-value chain-value" id="hud-chain-val">×1</div><div class="chain-next" id="hud-chain-next">NEXT GOLD ×2</div></div>' +
      '<div class="spacer"></div>' +
      '<button class="btn btn-ghost hud-btn" id="btn-sound">' + (App.progress.sound ? "SOUND ✓" : "SOUND ✕") + '</button>' +
      '<button class="btn btn-orange hud-btn" id="btn-pause">❚❚ PAUSE</button>' +
    '</div>' +
    '<aside class="play-left card">' +
      '<div class="play-level"><div class="lvl-label">LEVEL</div><div class="lvl-num">' + Play.level + '</div><div class="lvl-zone">' + Play.cfg.zoneName + '</div></div>' +
      '<div class="kata-progress"><div class="kata-label">WORD TARGET</div><div class="kata-count" id="kata-count">0/' + Play.cfg.target + '</div><div class="progress-track"><div class="progress-fill" id="kata-fill"></div></div></div>' +
      '<div class="combo-box"><div class="combo-label">COMBO STREAK</div><div class="combo-value" id="combo-value">0</div><div class="combo-track"><div class="combo-fill" id="combo-fill"></div></div></div>' +
      '<div class="found-title">WORDS FOUND</div>' +
      '<div class="found-list" id="found-list"><span class="found-empty">Drag letters to find your first word!</span></div>' +
    '</aside>' +
    '<div class="play-center">' +
      '<div class="word-banner" id="word-banner"><div class="word-banner-pill"><div class="word-banner-word" id="banner-word">—</div><div class="word-banner-gloss" id="banner-gloss"></div></div></div>' +
      '<div class="chip-row"><div class="score-chip" id="score-chip"></div><div class="long-chip" id="long-chip">LONG WORD +2s</div></div>' +
      '<div class="golden-burst" id="golden-burst">★ GOLDEN CHAIN ×2!</div>' +
      '<div class="play-message" id="play-message"></div>' +
      '<div class="board-wrap"><div class="board" id="board"></div>' +
      '<svg class="path-svg" viewBox="0 0 516 516"><polyline class="path-line" id="path-line" points=""/></svg>' +
      '<div id="fx-layer"></div></div>' +
    '</div>' +
    '<aside class="play-right card">' +
      '<div class="golden-legend"><div class="gl-star">★</div><div class="gl-title">GOLDEN TILE</div><div class="gl-ladder" id="chain-ladder"></div><div class="gl-text">Words through the golden tile multiply your score. The tile jumps after every gold word — a plain word breaks the chain!</div></div>' +
      '<button class="btn btn-teal action-btn" id="btn-hint">💡 HINT <span class="stock" id="hint-stock"></span></button>' +
      '<button class="btn btn-pink action-btn" id="btn-shuffle">⇄ SHUFFLE <span class="stock" id="shuffle-stock"></span></button>' +
      '<div class="owl-tip">' + owlSmallSvg(88) + '<div class="tip-text">Chase the ★ golden tile — chain gold words for ×4!</div></div>' +
    '</aside>' +
    '<div class="rule-strip">Drag across letters to spell words <span class="gold">★ GOLDEN CHAIN ×2 → ×3 → ×4</span> <span class="en">5+ letters = +2s</span></div>';
  renderTiles();
  refreshPlayHud();
  refreshFoundList();
  bindPlayControls();
}
function renderTiles() {
  var board = document.getElementById("board");
  if (!board || !Play) return;
  var html = "";
  for (var i = 0; i < GRID_CELLS; i++) {
    var p = tilePos(i);
    html += '<div class="tile" data-idx="' + i + '" style="left:' + p.x + 'px;top:' + p.y + 'px">' + Play.grid[i] + "</div>";
  }
  board.innerHTML = html;
  refreshTileStates();
}
function refreshTileStates() {
  if (!Play) return;
  var path = Play.drag.path;
  document.querySelectorAll("#board .tile").forEach(function (tile) {
    var idx = parseInt(tile.getAttribute("data-idx"), 10);
    tile.classList.toggle("golden", idx === Play.goldenIdx);
    tile.classList.toggle("in-path", path.indexOf(idx) >= 0);
    tile.classList.toggle("path-head", path.length > 0 && idx === path[path.length - 1]);
    tile.classList.toggle("hint-tile", Play.hintPath.indexOf(idx) >= 0);
  });
  var line = document.getElementById("path-line");
  if (line) {
    line.setAttribute("points", path.map(function (idx) {
      var c = tileCenter(idx);
      return c.x + "," + c.y;
    }).join(" "));
  }
  refreshBanner();
}
function refreshBanner() {
  var wordEl = document.getElementById("banner-word");
  var glossEl = document.getElementById("banner-gloss");
  var banner = document.getElementById("word-banner");
  if (!wordEl || !Play) return;
  var word = wordFromPath(Play.grid, Play.drag.path);
  wordEl.textContent = word === "" ? "—" : word.split("").join(" ");
  var crosses = pathCrossesGolden(Play.drag.path, Play.goldenIdx);
  if (banner) banner.classList.toggle("banner-gold", crosses && word.length >= 3);
  if (word.length < 3) {
    glossEl.textContent = word.length > 0 ? "keep dragging — 3+ letters make a word" : "drag across letters to spell a word";
    return;
  }
  var g = glossFor(word);
  var potential = potentialScoreText(word, Play.chain, crosses);
  if (potential) {
    glossEl.textContent = word + (g ? " · " + g : "") + " · " + potential;
  } else {
    glossEl.textContent = word + " — not a word yet";
  }
}
function refreshPlayHud() {
  if (!Play) return;
  var timerVal = document.getElementById("hud-timer-val");
  if (!timerVal) return;
  timerVal.textContent = formatTime(Play.timeLeft);
  document.getElementById("hud-timer").classList.toggle("timer-low", Play.timeLeft < 15 && !Play.over);
  document.getElementById("hud-score").textContent = formatScore(Play.score);
  document.getElementById("hud-chain-val").textContent = "×" + chainBadgeMultiplier(Play.chain);
  document.getElementById("hud-chain-next").textContent = chainNextText(Play.chain);
  document.getElementById("hud-chain").classList.toggle("chain-lit", Play.chain.streak > 0);
  var ladder = document.getElementById("chain-ladder");
  if (ladder) ladder.innerHTML = chainLadderHtml(Play.chain);
  document.getElementById("combo-value").textContent = comboBadgeText(Play.combo);
  document.getElementById("combo-fill").style.width = Math.round(Play.combo.meter * 100) + "%";
  document.getElementById("kata-count").textContent = Play.found.length + "/" + Play.cfg.target;
  document.getElementById("kata-fill").style.width = Math.round(Play.found.length / Play.cfg.target * 100) + "%";
  document.getElementById("hint-stock").textContent = "×" + App.progress.hints;
  document.getElementById("shuffle-stock").textContent = "×" + App.progress.shuffles;
  var chip = document.getElementById("score-chip");
  if (chip) {
    chip.textContent = Play.lastChip;
    chip.classList.toggle("show", !!Play.lastChip);
    chip.classList.toggle("gold", Play.lastChip.indexOf("GOLDEN") >= 0);
  }
}
function refreshFoundList() {
  var list = document.getElementById("found-list");
  if (!list || !Play) return;
  if (Play.found.length === 0) {
    list.innerHTML = '<span class="found-empty">Drag letters to find your first word!</span>';
    return;
  }
  list.innerHTML = Play.found.map(function (w) {
    var g = glossFor(w);
    var mult = Play.goldMultByWord[w];
    var cls = mult ? "found-chip golden-word" : "found-chip";
    var tag = mult ? ' <span class="gold-tag">★×' + mult + "</span>" : "";
    return '<span class="' + cls + '">✓ ' + w + (g ? ' <span class="gloss">· ' + g + "</span>" : "") + tag + "</span>";
  }).join("");
}
var messageTimer = null;
function showPlayMessage(text, bad) {
  var el = document.getElementById("play-message");
  if (!el) return;
  el.textContent = text;
  el.classList.toggle("bad", !!bad);
  el.classList.add("show");
  if (messageTimer) clearTimeout(messageTimer);
  messageTimer = setTimeout(function () { el.classList.remove("show"); }, 1700);
}
var longChipTimer = null;
function showLongWordChip() {
  var chip = document.getElementById("long-chip");
  var bonus = document.getElementById("timer-bonus");
  if (chip) chip.classList.add("show");
  if (bonus) bonus.classList.add("show");
  if (longChipTimer) clearTimeout(longChipTimer);
  longChipTimer = setTimeout(function () {
    if (chip) chip.classList.remove("show");
    if (bonus) bonus.classList.remove("show");
  }, 2400);
}
function boardIdxFromEvent(ev) {
  var board = document.getElementById("board");
  if (!board) return -1;
  var rect = board.getBoundingClientRect();
  var scale = rect.width / 516;
  var x = (ev.clientX - rect.left) / scale;
  var y = (ev.clientY - rect.top) / scale;
  var col = Math.floor(x / TILE_STEP);
  var row = Math.floor(y / TILE_STEP);
  if (col < 0 || col >= GRID_SIZE || row < 0 || row >= GRID_SIZE) return -1;
  var lx = x - col * TILE_STEP;
  var ly = y - row * TILE_STEP;
  if (lx > TILE_SIZE + 4 || ly > TILE_SIZE + 4) return -1;
  return cellIndex(row, col);
}
function bindPlayControls() {
  var board = document.getElementById("board");
  board.addEventListener("pointerdown", function (ev) {
    if (!Play || Play.paused || Play.over) return;
    var idx = boardIdxFromEvent(ev);
    if (idx < 0) return;
    ev.preventDefault();
    board.setPointerCapture(ev.pointerId);
    dragStart(Play.drag, idx);
    clearHint();
    playPop(0);
    popTile(idx);
    refreshTileStates();
  });
  board.addEventListener("pointermove", function (ev) {
    if (!Play || !Play.drag.active || Play.paused || Play.over) return;
    var idx = boardIdxFromEvent(ev);
    if (idx < 0) return;
    if (dragExtendTo(Play.drag, idx)) {
      playPop(Play.drag.path.length);
      popTile(Play.drag.path[Play.drag.path.length - 1]);
      refreshTileStates();
    }
  });
  board.addEventListener("pointerup", function () {
    if (!Play || !Play.drag.active) return;
    var path = dragEnd(Play.drag);
    refreshTileStates();
    submitPath(path);
  });
  board.addEventListener("pointercancel", function () {
    if (!Play) return;
    dragCancel(Play.drag);
    refreshTileStates();
  });
  document.getElementById("btn-pause").addEventListener("click", function () { playClick(); pauseLevel(); });
  document.getElementById("btn-sound").addEventListener("click", function () {
    App.progress.sound = !App.progress.sound;
    setSoundEnabled(App.progress.sound);
    saveProgress(App.progress);
    this.textContent = App.progress.sound ? "SOUND ✓" : "SOUND ✕";
  });
  document.getElementById("btn-hint").addEventListener("click", useHint);
  document.getElementById("btn-shuffle").addEventListener("click", useShuffle);
}
function popTile(idx) {
  var tile = document.querySelector('#board .tile[data-idx="' + idx + '"]');
  if (!tile) return;
  tile.classList.remove("tile-pop");
  void tile.offsetWidth;
  tile.classList.add("tile-pop");
}
function handlePlayKey(ev) {
  if (!Play || App.screen !== "play" || Play.over) return;
  if (ev.key === "Escape") { pauseLevel(); return; }
  if (Play.paused) return;
  if (ev.key === "Backspace") {
    ev.preventDefault();
    keyboardBackspace(Play.drag);
    refreshTileStates();
    return;
  }
  if (ev.key === "Enter") {
    ev.preventDefault();
    if (Play.drag.path.length > 0) {
      var path = dragEnd(Play.drag);
      refreshTileStates();
      submitPath(path);
    }
    return;
  }
  if (/^[a-zA-Z]$/.test(ev.key)) {
    var idx = keyboardPickTile(Play.grid, Play.drag, ev.key);
    if (idx >= 0) {
      playPop(Play.drag.path.length);
      popTile(idx);
      refreshTileStates();
    } else {
      showPlayMessage("That letter does not connect to your path", true);
    }
  }
}
function submitPath(path) {
  if (!Play || Play.over || Play.paused) return;
  if (!path || path.length === 0) return;
  var word = wordFromPath(Play.grid, path);
  var verdict = validateSubmission(word, Play.foundSet);
  var banner = document.getElementById("word-banner");
  if (!verdict.ok) {
    resetCombo(Play.combo);
    playInvalid();
    if (banner) {
      banner.classList.remove("shake");
      void banner.offsetWidth;
      banner.classList.add("shake");
      setTimeout(function () { banner.classList.remove("shake"); }, 450);
    }
    showPlayMessage(word + " — " + verdict.message, true);
    refreshPlayHud();
    return;
  }
  var crossed = pathCrossesGolden(path, Play.goldenIdx);
  var scored = scoreWord(word, Play.chain, crossed);
  Play.score += scored.total;
  registerValidCombo(Play.combo);
  Play.found.push(word);
  Play.foundSet.add(word);
  Play.lastChip = scored.chipText;
  Play.lastLongWord = scored.longWord;
  if (scored.timeBonus > 0) {
    Play.timeLeft += scored.timeBonus;
    showLongWordChip();
  }
  if (crossed) {
    var applied = registerGoldWord(Play.chain);
    Play.goldenWords.add(word);
    Play.goldMultByWord[word] = applied;
    App.progress.goldenWords += 1;
    saveProgress(App.progress);
    playGolden(applied);
    showGoldenBurst(applied);
    var oldGolden = Play.goldenIdx;
    Play.goldenIdx = moveGoldenTile(Play.grid, Play.planted, Play.goldenIdx, Play.foundSet, Math.random);
    animateGoldenJump(oldGolden, Play.goldenIdx);
  } else {
    var wasChained = breakChain(Play.chain);
    if (wasChained) playChainBreak();
    else playValid(Play.combo.count);
  }
  if (banner) {
    banner.classList.add("flash-ok");
    setTimeout(function () { banner.classList.remove("flash-ok"); }, 500);
  }
  var g = glossFor(word);
  showPlayMessage(word + (g ? " · " + g : "") + "  +" + scored.total + (crossed ? "  ★×" + scored.multiplier : wasChained ? "  · chain broken!" : ""), false);
  spawnParticles(path[path.length - 1], crossed);
  spawnScorePop(scored.total, crossed);
  refreshTilesAndHud();
  if (Play.found.length >= Play.cfg.target) winLevel();
}
function refreshTilesAndHud() {
  refreshTileStates();
  refreshPlayHud();
  refreshFoundList();
}
function showGoldenBurst(multiplier) {
  var burst = document.getElementById("golden-burst");
  if (!burst) return;
  burst.textContent = "★ GOLDEN CHAIN ×" + multiplier + "!";
  burst.classList.remove("show");
  void burst.offsetWidth;
  burst.classList.add("show");
}
function animateGoldenJump(fromIdx, toIdx) {
  var layer = document.getElementById("fx-layer");
  var tile = document.querySelector('#board .tile[data-idx="' + toIdx + '"]');
  if (tile) {
    tile.classList.remove("golden-jump");
    void tile.offsetWidth;
    tile.classList.add("golden-jump");
    setTimeout(function () { tile.classList.remove("golden-jump"); }, 700);
  }
  if (!layer || fromIdx === toIdx) return;
  var from = tileCenter(fromIdx);
  var to = tileCenter(toIdx);
  var star = document.createElement("div");
  star.className = "flying-star";
  star.textContent = "★";
  star.style.left = (from.x + 6) + "px";
  star.style.top = (from.y + 2) + "px";
  layer.appendChild(star);
  var dx = to.x - from.x;
  var dy = to.y - from.y;
  star.animate([
    { transform: "translate(0,0) scale(1) rotate(0deg)", opacity: 1 },
    { transform: "translate(" + dx * 0.5 + "px," + (dy * 0.5 - 60) + "px) scale(1.5) rotate(180deg)", opacity: 1, offset: 0.55 },
    { transform: "translate(" + dx + "px," + dy + "px) scale(1) rotate(360deg)", opacity: 0.9 }
  ], { duration: 620, easing: "cubic-bezier(.3,.7,.4,1)" }).onfinish = function () { star.remove(); };
}
function spawnParticles(idx, golden) {
  var layer = document.getElementById("fx-layer");
  if (!layer) return;
  var c = tileCenter(idx);
  var colors = golden ? ["#ffc21f", "#ffe066", "#ff9f1a", "#fff3c4"] : ["#2fd4c4", "#2fb84f", "#4da3ff", "#ffd23e"];
  for (var i = 0; i < 16; i++) {
    var dot = document.createElement("div");
    dot.className = "particle";
    dot.style.background = colors[i % colors.length];
    dot.style.left = (c.x + 14) + "px";
    dot.style.top = (c.y + 14) + "px";
    layer.appendChild(dot);
    var angle = Math.random() * Math.PI * 2;
    var dist = 40 + Math.random() * 90;
    dot.animate([
      { transform: "translate(0,0) scale(1)", opacity: 1 },
      { transform: "translate(" + Math.cos(angle) * dist + "px," + (Math.sin(angle) * dist - 30) + "px) scale(.3)", opacity: 0 }
    ], { duration: 650 + Math.random() * 350, easing: "cubic-bezier(.2,.8,.4,1)" }).onfinish = (function (d) {
      return function () { d.remove(); };
    })(dot);
  }
}
function spawnScorePop(total, golden) {
  var layer = document.getElementById("fx-layer");
  if (!layer) return;
  var pop = document.createElement("div");
  pop.className = "score-pop" + (golden ? " golden" : "");
  pop.textContent = "+" + total;
  pop.style.left = "250px";
  pop.style.top = "6px";
  layer.appendChild(pop);
  setTimeout(function () { pop.remove(); }, 1150);
}
function clearHint() {
  if (!Play) return;
  Play.hintTimers.forEach(clearTimeout);
  Play.hintTimers = [];
  Play.hintPath = [];
}
function useHint() {
  if (!Play || Play.paused || Play.over) return;
  if (App.progress.hints <= 0) {
    showPlayMessage("No HINTs left — buy more in the SHOP on the map", true);
    playInvalid();
    return;
  }
  var hint = findHintWord(Play.grid, Play.foundSet, Play.goldenIdx);
  if (!hint) {
    showPlayMessage("No words left on this grid — try SHUFFLE", true);
    return;
  }
  App.progress.hints -= 1;
  saveProgress(App.progress);
  playHint();
  clearHint();
  Play.hintPath = [];
  refreshTileStates();
  hint.path.forEach(function (idx, i) {
    Play.hintTimers.push(setTimeout(function () {
      Play.hintPath.push(idx);
      refreshTileStates();
    }, i * 220));
  });
  Play.hintTimers.push(setTimeout(function () {
    Play.hintPath = [];
    refreshTileStates();
  }, hint.path.length * 220 + 1600));
  var g = glossFor(hint.word);
  var crosses = pathCrossesGolden(hint.path, Play.goldenIdx);
  showPlayMessage("HINT: find a " + hint.word.length + "-letter word" + (g ? " · " + g : "") + (crosses ? " ★ through the golden tile!" : ""), false);
  refreshPlayHud();
}
function useShuffle() {
  if (!Play || Play.paused || Play.over) return;
  if (App.progress.shuffles <= 0) {
    showPlayMessage("No SHUFFLEs left — buy more in the SHOP on the map", true);
    playInvalid();
    return;
  }
  App.progress.shuffles -= 1;
  saveProgress(App.progress);
  Play.shufflesUsed += 1;
  var remaining = Play.cfg.target - Play.found.length;
  var gen = shuffleGridSolvable(Play.level, Play.seed + Play.shufflesUsed * 7, Play.foundSet, remaining);
  Play.grid = gen.grid;
  Play.planted = gen.planted;
  Play.goldenIdx = gen.goldenIdx;
  dragCancel(Play.drag);
  clearHint();
  playShuffle();
  renderTiles();
  refreshPlayHud();
  showPlayMessage("Grid shuffled — still solvable, golden tile re-placed!", false);
}
function pauseLevel() {
  if (!Play || Play.over) return;
  Play.paused = true;
  openOverlay("pause");
}
function resumeLevel() {
  if (!Play) return;
  Play.paused = false;
  closeOverlay();
}
function winLevel() {
  Play.over = true;
  stopPlayTimer();
  var result = awardStars(App.progress, Play.level, Play.score, Play.chain.best);
  Play.result = {
    stars: result.stars,
    isRecord: result.isRecord,
    record: result.record,
    score: Play.score,
    timeLeft: Math.ceil(Play.timeLeft),
    words: Play.found.length,
    bestCombo: Play.combo.best,
    bestChain: Play.chain.best,
    goldWords: Play.chain.goldWords
  };
  playWin();
  setTimeout(function () { showScreen("complete"); }, 650);
}
function loseLevel() {
  if (!Play || Play.over) return;
  Play.over = true;
  stopPlayTimer();
  playLose();
  showScreen("fail");
}
