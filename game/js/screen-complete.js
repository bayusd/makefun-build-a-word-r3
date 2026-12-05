// LEVEL COMPLETE and time-up screens: 1-3 stars, final score, word/time/combo/chain statistics, record, NEXT/REPLAY/MAP buttons, owl and fox mascots, and confetti.
function spawnConfetti(container, count) {
  var colors = ["#ffd23e", "#2fd4c4", "#ef4f78", "#4da3ff", "#2fb84f", "#f4842c", "#9b5de5"];
  for (var i = 0; i < count; i++) {
    var piece = document.createElement("div");
    piece.className = "confetti";
    piece.style.background = colors[i % colors.length];
    var px = Math.random() * 1260;
    while ((px > 80 && px < 345) || (px > 945 && px < 1195)) {
      px = Math.random() * 1260;
    }
    piece.style.left = px + "px";
    piece.style.zIndex = "1";
    piece.style.top = "-24px";
    piece.style.animationDuration = 2.2 + Math.random() * 1.8 + "s";
    piece.style.animationDelay = Math.random() * 0.7 + "s";
    container.appendChild(piece);
    setTimeout((function (p) { return function () { p.remove(); }; })(piece), 5200);
  }
}
function renderCompleteScreen() {
  var el = document.getElementById("screen-complete");
  var r = (Play && Play.result) || { stars: 3, isRecord: false, record: 0, score: 0, timeLeft: 0, words: 0, bestCombo: 0, bestChain: 0, goldWords: 0 };
  var starsHtml = "";
  for (var i = 1; i <= 3; i++) {
    starsHtml += '<span class="star-pop" style="animation-delay:' + (0.25 + i * 0.3) + 's">' + starSvg(i <= r.stars, 88) + "</span>";
  }
  var isLast = Play && Play.level >= 20;
  el.innerHTML =
    '<div class="complete-wrap">' +
      '<div class="complete-mascot">' + owlSvg(190) + '<br><span class="mascot-name">Golden Owl</span></div>' +
      '<div class="complete-card card">' +
        '<div class="complete-title">LEVEL COMPLETE!</div>' +
        '<div class="complete-sub">Level ' + (Play ? Play.level : 1) + " · " + (Play ? Play.cfg.zoneName : "") + ' — great word hunting!</div>' +
        '<div class="complete-stars">' + starsHtml + '</div>' +
        '<div class="complete-score-label">FINAL SCORE</div>' +
        '<div class="complete-score">' + formatScore(r.score) + '</div>' +
        '<div class="complete-stats">' +
          '<div class="stat-box"><div class="stat-label">TIME LEFT</div><div class="stat-value">' + formatTime(r.timeLeft) + '</div></div>' +
          '<div class="stat-box"><div class="stat-label">WORDS</div><div class="stat-value">' + r.words + "/" + (Play ? Play.cfg.target : 0) + '</div></div>' +
          '<div class="stat-box"><div class="stat-label">BEST COMBO</div><div class="stat-value">' + Math.max(1, r.bestCombo) + '</div></div>' +
          '<div class="stat-box gold-stat"><div class="stat-label">BEST CHAIN</div><div class="stat-value">×' + Math.min(4, Math.max(1, (r.bestChain || 0) + 1)) + '</div></div>' +
        '</div>' +
        '<div class="complete-record">' + (r.isRecord ? '<span class="new-record">★ NEW RECORD!</span> Level record: ' + formatScore(r.record) : "Level record: " + formatScore(r.record)) + ' · ★ ' + (r.goldWords || 0) + ' gold words</div>' +
        '<div class="complete-btns">' +
          (isLast ? "" : '<button class="btn btn-green" id="btn-next">NEXT ▶</button>') +
          '<button class="btn btn-orange" id="btn-replay">↻ REPLAY</button>' +
          '<button class="btn btn-blue" id="btn-complete-map">MAP</button>' +
        '</div>' +
      '</div>' +
      '<div class="complete-mascot">' + foxSvg(180) + '<br><span class="mascot-name">Orange Fox</span></div>' +
    '</div>';
  spawnConfetti(el, 70);
  for (var s = 1; s <= r.stars; s++) {
    setTimeout((function (n) { return function () { playStar(n); }; })(s), 400 + s * 300);
  }
  var nextBtn = document.getElementById("btn-next");
  if (nextBtn) nextBtn.addEventListener("click", function () { playClick(); startLevel(Play.level + 1); });
  document.getElementById("btn-replay").addEventListener("click", function () { playClick(); startLevel(Play.level); });
  document.getElementById("btn-complete-map").addEventListener("click", function () { playClick(); showScreen("map"); });
}
function renderFailScreen() {
  var el = document.getElementById("screen-fail");
  var found = Play ? Play.found.length : 0;
  var target = Play ? Play.cfg.target : 0;
  var missing = Math.max(0, target - found);
  el.innerHTML =
    '<div class="complete-wrap">' +
      '<div class="complete-mascot">' + owlSvg(180) + '<br><span class="mascot-name">Keep going!</span></div>' +
      '<div class="complete-card card">' +
        '<div class="complete-title fail-title">TIME\'S UP!</div>' +
        '<div class="complete-sub">Level ' + (Play ? Play.level : 1) + " · " + (Play ? Play.cfg.zoneName : "") + '</div>' +
        '<div class="complete-score-label">WORDS FOUND</div>' +
        '<div class="complete-score">' + found + "/" + target + '</div>' +
        '<div class="complete-stats">' +
          '<div class="stat-box"><div class="stat-label">SCORE</div><div class="stat-value">' + (Play ? formatScore(Play.score) : 0) + '</div></div>' +
          '<div class="stat-box"><div class="stat-label">SHORT BY</div><div class="stat-value">' + missing + ' words</div></div>' +
          '<div class="stat-box"><div class="stat-label">BEST COMBO</div><div class="stat-value">' + (Play ? Math.max(1, Play.combo.best) : 1) + '</div></div>' +
          '<div class="stat-box gold-stat"><div class="stat-label">BEST CHAIN</div><div class="stat-value">×' + (Play ? Math.min(4, Math.max(1, Play.chain.best + 1)) : 1) + '</div></div>' +
        '</div>' +
        '<div class="complete-record">Tip: chase the ★ GOLDEN TILE — chain gold words ×2 → ×3 → ×4, and 5+ letter words add +2s!</div>' +
        '<div class="complete-btns">' +
          '<button class="btn btn-green" id="btn-retry">↻ TRY AGAIN</button>' +
          '<button class="btn btn-blue" id="btn-fail-map">MAP</button>' +
        '</div>' +
      '</div>' +
      '<div class="complete-mascot">' + foxSvg(170) + '<br><span class="mascot-name">One more try!</span></div>' +
    '</div>';
  document.getElementById("btn-retry").addEventListener("click", function () { playClick(); startLevel(Play.level); });
  document.getElementById("btn-fail-map").addEventListener("click", function () { playClick(); showScreen("map"); });
}
