// Title screen for BUILD A WORD — Golden Chain: letter-tile logo, the Golden Chain twist line, a giant PLAY button, and a 3-step visual how-to.
function miniTilesHtml(letters, pathCount, goldenAt) {
  var html = '<span class="mini-tiles">';
  letters.split("").forEach(function (ch, i) {
    var cls = "mini-tile";
    if (i < pathCount) cls += " on-path";
    if (i === goldenAt) cls += " golden";
    html += '<span class="' + cls + '">' + ch + "</span>";
  });
  return html + "</span>";
}
function renderTitleScreen() {
  var p = App.progress;
  var stars = totalStars(p);
  var el = document.getElementById("screen-title");
  el.innerHTML =
    '<div class="title-clouds"><div class="cloud cloud-a"></div><div class="cloud cloud-b"></div><div class="cloud cloud-c"></div></div>' +
    '<div class="title-topbar">' +
      '<div class="chip">BUILD A WORD</div>' +
      '<div class="title-chips">' +
        '<span class="chip">LEVEL ' + p.unlocked + '</span>' +
        '<span class="chip">★ ' + stars + '</span>' +
        '<span class="chip">STREAK ' + p.streak + '</span>' +
        '<span class="chip">' + coinSvg(20) + ' ' + p.coins + '</span>' +
        '<button class="btn btn-ghost map-btn" id="title-sound">' + (p.sound ? "SOUND: ON" : "SOUND: OFF") + '</button>' +
      '</div>' +
    '</div>' +
    '<div class="title-main">' +
      '<div class="game-title">BUILD<br><span class="word-tiles"><span class="title-tile tt-a">A</span><span class="title-tile tt-w">W</span><span class="title-tile tt-o">O</span><span class="title-tile tt-r">R</span><span class="title-tile tt-d">D</span></span></div>' +
      '<div class="title-subtitle">★ GOLDEN CHAIN ×4 <span class="sub-white">— Drag words. Chase the golden tile. Chain gold words for ×4!</span></div>' +
    '</div>' +
    '<div class="title-owl">' + owlSvg(150) + '</div>' +
    '<div class="title-play">' +
      '<button class="btn btn-green play-giant" id="btn-play">▶ PLAY</button>' +
      '<div class="title-side-btns">' +
        '<button class="btn btn-blue" id="btn-title-map">LEVEL MAP</button>' +
        '<button class="btn btn-orange" id="btn-title-how">HOW TO PLAY</button>' +
      '</div>' +
    '</div>' +
    '<div class="title-shelf"></div>' +
    '<div class="howto-card card">' +
      '<div class="howto-title">HOW TO PLAY — 3 STEPS</div>' +
      '<div class="howto-steps">' +
        '<div class="howto-step"><div class="howto-num">1</div><div class="howto-text">Drag connected letters<div class="howto-tiles-row">' + miniTilesHtml("BEACH", 4, -1) + '</div><small>8 directions: straight + diagonal, never reuse a tile</small></div></div>' +
        '<div class="howto-step"><div class="howto-num">2</div><div class="howto-text">Spell words of 3+ letters<div class="howto-tiles-row">' + miniTilesHtml("BEACH", 5, -1) + ' ✓</div><small>valid words score length ×30; hit the word target before time runs out</small></div></div>' +
        '<div class="howto-step"><div class="howto-num">3</div><div class="howto-text">Chain gold words ×2→×3→×4<div class="howto-tiles-row">' + miniTilesHtml("BEACH", 5, 2) + '</div><small>cross the ★ golden tile: gold words multiply your score, then the tile jumps — chase it!</small></div></div>' +
      '</div>' +
      '<div class="howto-en">Drag across letters to spell words — chain gold words for ×4! Long words (5+ letters) add +2s.</div>' +
    '</div>';
  document.getElementById("btn-play").addEventListener("click", function () { playClick(); showScreen("map"); });
  document.getElementById("btn-title-map").addEventListener("click", function () { playClick(); showScreen("map"); });
  document.getElementById("btn-title-how").addEventListener("click", function () { playClick(); openOverlay("howto"); });
  document.getElementById("title-sound").addEventListener("click", function () {
    App.progress.sound = !App.progress.sound;
    setSoundEnabled(App.progress.sound);
    saveProgress(App.progress);
    renderTitleScreen();
  });
}
function titleProgressText() {
  var p = App.progress;
  var done = Object.keys(p.stars).length;
  if (done === 0) return "Level 1 is open — start hunting the golden tile!";
  return done + " levels done · " + totalStars(p) + " stars · level " + p.unlocked + " open";
}
function refreshTitleChips() {
  if (App.screen === "title") renderTitleScreen();
}
