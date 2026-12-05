// Scoring and combo: base score is word length x30, gold words multiply by the Golden Chain multiplier, words of 5+ letters earn +2 seconds, and combo counts consecutive valid words.
var LONG_WORD_MIN = 5;
var LONG_WORD_TIME_BONUS = 2;
function createComboState() {
  return { count: 0, best: 0, meter: 0 };
}
function scoreWord(word, chain, crossedGolden) {
  var base = wordScoreBase(word);
  if (crossedGolden) {
    var breakdown = goldScoreBreakdown(word, chainMultiplierForStreak(chain.streak));
    return {
      base: breakdown.base,
      multiplier: breakdown.multiplier,
      golden: true,
      total: breakdown.total,
      chipText: breakdown.text,
      longWord: word.length >= LONG_WORD_MIN,
      timeBonus: word.length >= LONG_WORD_MIN ? LONG_WORD_TIME_BONUS : 0
    };
  }
  return {
    base: base,
    multiplier: 1,
    golden: false,
    total: base,
    chipText: "+" + base + " = " + word + " " + base,
    longWord: word.length >= LONG_WORD_MIN,
    timeBonus: word.length >= LONG_WORD_MIN ? LONG_WORD_TIME_BONUS : 0
  };
}
function registerValidCombo(combo) {
  combo.count += 1;
  if (combo.count > combo.best) combo.best = combo.count;
  combo.meter = Math.min(1, combo.count / 8);
  return combo;
}
function resetCombo(combo) {
  combo.count = 0;
  combo.meter = 0;
  return combo;
}
function comboBadgeText(combo) {
  return String(combo.count);
}
function validateSubmission(word, foundSet) {
  if (!word || word.length < 3) return { ok: false, reason: "short", message: "at least 3 letters" };
  if (word.length > MAX_WORD_LEN) return { ok: false, reason: "long", message: "max 7 letters" };
  if (foundSet && foundSet.has(word)) return { ok: false, reason: "found", message: "already found" };
  if (!isValidWord(word)) return { ok: false, reason: "dict", message: "not in the word list" };
  return { ok: true, reason: "ok", message: "" };
}
function potentialScoreText(word, chain, crossesGolden) {
  if (!word || word.length < 3) return "";
  if (!isValidWord(word)) return "";
  var scored = scoreWord(word, chain, crossesGolden);
  if (crossesGolden) return "★ GOLDEN ×" + scored.multiplier + " → +" + scored.total;
  return "+" + scored.total;
}
