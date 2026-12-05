// Golden Chain multiplier: consecutive gold words climb x2 -> x3 -> x4 (max x4); any non-gold word breaks the chain back to x1 and the chain badge goes dark.
var CHAIN_MAX_MULTIPLIER = 4;
function createChainState() {
  return { streak: 0, best: 0, lastMultiplier: 1, goldWords: 0 };
}
function chainMultiplierForStreak(streakBefore) {
  return Math.min(CHAIN_MAX_MULTIPLIER, Math.max(2, streakBefore + 2));
}
function nextChainMultiplier(chain) {
  return chainMultiplierForStreak(chain.streak);
}
function registerGoldWord(chain) {
  var applied = chainMultiplierForStreak(chain.streak);
  chain.streak += 1;
  chain.goldWords += 1;
  chain.lastMultiplier = applied;
  if (chain.streak > chain.best) chain.best = chain.streak;
  return applied;
}
function breakChain(chain) {
  var wasActive = chain.streak > 0;
  chain.streak = 0;
  chain.lastMultiplier = 1;
  return wasActive;
}
function chainBadgeMultiplier(chain) {
  if (chain.streak <= 0) return 1;
  return chain.lastMultiplier;
}
function chainBadgeText(chain) {
  return "GOLDEN CHAIN ×" + chainBadgeMultiplier(chain);
}
function chainNextText(chain) {
  if (chain.streak <= 0) return "NEXT GOLD ×2";
  return "NEXT GOLD ×" + nextChainMultiplier(chain);
}
function chainLadderHtml(chain) {
  var mults = [2, 3, 4];
  return mults.map(function (m) {
    var cls = "ladder-step";
    if (chain.streak > 0 && m <= chain.lastMultiplier) cls += " lit";
    if (m === nextChainMultiplier(chain)) cls += " next";
    return '<span class="' + cls + '">×' + m + "</span>";
  }).join('<span class="ladder-arrow">→</span>');
}
function goldScoreBreakdown(word, multiplier) {
  var base = wordScoreBase(word);
  var total = base * multiplier;
  return { base: base, multiplier: multiplier, total: total, text: "+" + total + " = " + word + " " + base + " ×" + multiplier + " GOLDEN" };
}
