// Overlay panels for BUILD A WORD — Golden Chain: pause, how to play, missions, daily rewards, and the shop — every button works and progress is saved.
var openOverlayName = null;
function overlayShell(title, sub, bodyHtml, wide) {
  return '<div class="overlay open" id="overlay"><div class="overlay-card card' + (wide ? " wide" : "") + '">' +
    '<button class="overlay-close" id="overlay-close" aria-label="Close">✕</button>' +
    '<div class="overlay-title">' + title + '</div>' +
    (sub ? '<div class="overlay-sub">' + sub + "</div>" : "") +
    bodyHtml +
    "</div></div>";
}
function openOverlay(name) {
  openOverlayName = name;
  var root = document.getElementById("overlay-root");
  if (name === "pause") root.innerHTML = pauseOverlayHtml();
  else if (name === "howto") root.innerHTML = howtoOverlayHtml();
  else if (name === "missions") root.innerHTML = missionsOverlayHtml();
  else if (name === "daily") root.innerHTML = dailyOverlayHtml();
  else if (name === "shop") root.innerHTML = shopOverlayHtml();
  bindOverlayCommon();
  if (name === "pause") bindPauseOverlay();
  if (name === "missions") bindMissionsOverlay();
  if (name === "daily") bindDailyOverlay();
  if (name === "shop") bindShopOverlay();
}
function closeOverlay() {
  openOverlayName = null;
  document.getElementById("overlay-root").innerHTML = "";
  if (Play && Play.paused && App.screen === "play") Play.paused = false;
}
function bindOverlayCommon() {
  var close = document.getElementById("overlay-close");
  if (close) close.addEventListener("click", function () { playClick(); closeOverlay(); });
  var overlay = document.getElementById("overlay");
  if (overlay) overlay.addEventListener("click", function (ev) {
    if (ev.target === overlay) closeOverlay();
  });
}
function pauseOverlayHtml() {
  var soundBtn = App.progress.sound ? "SOUND: ON ✓" : "SOUND: OFF ✕";
  return overlayShell("PAUSE", "Level " + (Play ? Play.level : 1) + " · " + (Play ? Play.cfg.zoneName : "") + " — timer stopped",
    '<div class="overlay-btns">' +
      '<button class="btn btn-green" id="pause-resume">▶ RESUME</button>' +
      '<button class="btn btn-orange" id="pause-restart">↻ RESTART LEVEL</button>' +
      '<button class="btn btn-blue" id="pause-map">MAP</button>' +
      '<button class="btn btn-purple" id="pause-how">HOW TO PLAY</button>' +
    '</div>' +
    '<div class="sound-row"><span>Game sound</span><button class="btn btn-teal map-btn" id="pause-sound">' + soundBtn + "</button></div>");
}
function bindPauseOverlay() {
  document.getElementById("pause-resume").addEventListener("click", function () { playClick(); resumeLevel(); });
  document.getElementById("pause-restart").addEventListener("click", function () { playClick(); closeOverlay(); startLevel(Play.level); });
  document.getElementById("pause-map").addEventListener("click", function () { playClick(); stopPlayTimer(); closeOverlay(); showScreen("map"); });
  document.getElementById("pause-how").addEventListener("click", function () { playClick(); openOverlay("howto"); });
  document.getElementById("pause-sound").addEventListener("click", function () {
    App.progress.sound = !App.progress.sound;
    setSoundEnabled(App.progress.sound);
    saveProgress(App.progress);
    this.textContent = App.progress.sound ? "SOUND: ON ✓" : "SOUND: OFF ✕";
    var hudSound = document.getElementById("btn-sound");
    if (hudSound) hudSound.textContent = App.progress.sound ? "SOUND ✓" : "SOUND ✕";
  });
}
function howtoOverlayHtml() {
  return overlayShell("HOW TO PLAY", "Drag words, chase the golden tile, chain ×4!",
    '<div class="howto-overlay-steps">' +
      '<div class="howto-step"><div class="howto-num">1</div><div class="howto-text">Drag connected letters ' + miniTilesHtml("BEACH", 4, -1) + '<small>Pointer or touch, 8 directions including diagonals. Drag back to undo a letter. Keyboard: type letters, Backspace undoes, Enter submits.</small></div></div>' +
      '<div class="howto-step"><div class="howto-num">2</div><div class="howto-text">Spell words of 3+ letters ' + miniTilesHtml("BEACH", 5, -1) + ' ✓<small>Release to submit. Valid words score length ×30 (3 letters = 90, 7 letters = 210). Hit the word target before the timer ends. Words of 5+ letters add +2s.</small></div></div>' +
      '<div class="howto-step"><div class="howto-num">3</div><div class="howto-text">Chain the GOLDEN tile ×2→×3→×4 ' + miniTilesHtml("BEACH", 5, 2) + '<small>A word through the ★ golden tile is a gold word: ×2, then ×3, then ×4 in a row. The golden tile jumps after every gold word — and a plain word breaks the chain!</small></div></div>' +
    '</div>' +
    '<div class="howto-en">HINT lights up a hidden word (gold words first). SHUFFLE re-deals a solvable grid. Every word shows its Indonesian meaning, like BEACH · pantai.</div>' +
    '<div class="overlay-btns"><button class="btn btn-green" id="howto-ok">LET\'S PLAY!</button></div>', true);
}
function missionsOverlayHtml() {
  var p = App.progress;
  var rows = MISSIONS.map(function (m) {
    var prog = missionProgress(p, m);
    var claimed = !!p.missionsClaimed[m.id];
    var done = prog >= m.goal;
    var btn = claimed
      ? '<button class="btn btn-ghost map-btn" disabled>DONE ✓</button>'
      : '<button class="btn btn-green map-btn" data-claim="' + m.id + '" ' + (done ? "" : "disabled") + '>CLAIM ' + m.reward + '</button>';
    return '<div class="mission-row"><div><div class="m-label">' + m.label + '</div><div class="m-progress">' + prog + "/" + m.goal + ' · reward ' + m.reward + ' coins</div><div class="mission-track"><div class="mission-fill" style="width:' + Math.round(prog / m.goal * 100) + '%"></div></div></div><div class="spacer"></div>' + btn + "</div>";
  }).join("");
  return overlayShell("MISSIONS", "Finish missions for bonus coins",
    rows + '<div class="overlay-btns"><button class="btn btn-blue" id="missions-close">CLOSE</button></div>', true);
}
function bindMissionsOverlay() {
  document.querySelectorAll("[data-claim]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (claimMission(App.progress, btn.getAttribute("data-claim"))) {
        playGolden(2);
        openOverlay("missions");
        refreshMapChips();
      }
    });
  });
  document.getElementById("missions-close").addEventListener("click", function () { playClick(); closeOverlay(); });
}
function dailyOverlayHtml() {
  var p = App.progress;
  var today = todayKey();
  var claimedToday = p.dailyClaimedOn === today;
  var cells = DAILY_REWARDS.map(function (amt, i) {
    var cls = "daily-cell";
    if (i < p.dailyDay || (claimedToday && i === p.dailyDay - 1)) cls += " claimed";
    if (!claimedToday && i === p.dailyDay) cls += " today";
    return '<div class="' + cls + '"><div class="d-day">DAY ' + (i + 1) + '</div><div class="d-amt">' + amt + '</div><div class="d-day">coins</div></div>';
  }).join("");
  return overlayShell("DAILY REWARDS", claimedToday ? "Claimed today — come back tomorrow!" : "Claim free coins every day",
    '<div class="daily-grid">' + cells + "</div>" +
    '<div class="overlay-btns"><button class="btn btn-green" id="daily-claim" ' + (claimedToday ? "disabled" : "") + '>' + (claimedToday ? "CLAIMED ✓" : "CLAIM REWARD") + '</button></div>', true);
}
function bindDailyOverlay() {
  var btn = document.getElementById("daily-claim");
  if (btn) btn.addEventListener("click", function () {
    var amount = claimDailyReward(App.progress);
    if (amount > 0) {
      playGolden(2);
      openOverlay("daily");
      refreshMapChips();
    }
  });
}
function shopOverlayHtml() {
  var p = App.progress;
  var rows = SHOP_ITEMS.map(function (item) {
    var afford = p.coins >= item.cost;
    return '<div class="shop-row"><div><div class="s-label">' + item.label + '</div><div class="s-cost">Your stock: HINT ×' + p.hints + ' · SHUFFLE ×' + p.shuffles + '</div></div><div class="spacer"></div><button class="btn btn-orange map-btn" data-buy="' + item.id + '" ' + (afford ? "" : "disabled") + '>' + item.cost + ' coins</button></div>';
  }).join("");
  return overlayShell("SHOP", "Your coins: " + p.coins + " — trade coins for HINTs and SHUFFLEs",
    rows + '<div class="overlay-btns"><button class="btn btn-blue" id="shop-close">CLOSE</button></div>', true);
}
function bindShopOverlay() {
  document.querySelectorAll("[data-buy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (buyShopItem(App.progress, btn.getAttribute("data-buy"))) {
        playValid(2);
        openOverlay("shop");
        refreshMapChips();
        if (Play) refreshPlayHud();
      }
    });
  });
  document.getElementById("shop-close").addEventListener("click", function () { playClick(); closeOverlay(); });
}
function refreshMapChips() {
  if (App.screen === "map") renderMapScreen();
  if (App.screen === "title") renderTitleScreen();
}
