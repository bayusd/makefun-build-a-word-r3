// Level configuration for BUILD A WORD — Golden Chain: 20 levels in 4 English zones with word targets, timers, star thresholds, and zone theme words.
var ZONES = [
  { id: "beach", name: "SUNNY BEACH", levels: [1, 5] },
  { id: "forest", name: "BAMBOO FOREST", levels: [6, 10] },
  { id: "canyon", name: "SANDY CANYON", levels: [11, 15] },
  { id: "snow", name: "SNOW PEAK", levels: [16, 20] }
];
function zoneForLevel(level) {
  for (var i = 0; i < ZONES.length; i++) {
    if (level >= ZONES[i].levels[0] && level <= ZONES[i].levels[1]) return ZONES[i];
  }
  return ZONES[0];
}
var LEVELS = [];
(function buildLevels() {
  var targets = [7, 7, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 16];
  var timers = [120, 120, 118, 115, 112, 110, 108, 105, 102, 100, 98, 96, 95, 94, 93, 92, 91, 90, 90, 90];
  for (var n = 1; n <= 20; n++) {
    var zone = zoneForLevel(n);
    var target = targets[n - 1];
    LEVELS.push({
      level: n,
      zoneId: zone.id,
      zoneName: zone.name,
      target: target,
      timeSec: timers[n - 1],
      star2: target * 115,
      star3: target * 175,
      themeWords: themeWordsForZone(zone.id)
    });
  }
})();
function levelConfig(level) {
  var n = Math.max(1, Math.min(20, Math.floor(level) || 1));
  return LEVELS[n - 1];
}
function starsForScore(level, score) {
  var cfg = levelConfig(level);
  if (score >= cfg.star3) return 3;
  if (score >= cfg.star2) return 2;
  return 1;
}
function formatTime(totalSec) {
  var s = Math.max(0, Math.ceil(totalSec));
  var m = Math.floor(s / 60);
  var r = s % 60;
  return (m < 10 ? "0" : "") + m + ":" + (r < 10 ? "0" : "") + r;
}
function formatScore(score) {
  return Number(score || 0).toLocaleString("en-US");
}
