'use strict';

const BelaRules = (() => {
  const MAX_CARD_POINTS = 162;
  const isCardScore = n => Number.isInteger(n) && n >= 0 && n <= MAX_CARD_POINTS;
  const declarationTotal = entries => (entries || []).reduce((sum, item) => sum + Number(item.value), 0);
  const awarded = round => Array.isArray(round) ? round : (round.awarded || []);
  function totals(game) {
    const scores = game.names.map(() => 0);
    game.rounds.forEach(round => {
      awarded(round).forEach((value,i) => { if (i < scores.length) scores[i] += Number(value) || 0; });
      if (!Array.isArray(round) && Number.isInteger(round.belotWinner) && round.belotWinner < scores.length) {
        scores[round.belotWinner] = game.goal;
      }
    });
    return scores;
  }
  const callerFor = (game, index) => game.players === 3 ? index % 3 : 0;
  function belotResult(count, winner) {
    return { passed: true, awarded: Array.from({length: count}, () => 0), partWinner: winner };
  }
  function calculate(players, cards, declarations, caller) {
    if (!cards.every(isCardScore)) throw new RangeError('Card points must be between 0 and 162.');
    const values = cards.map((n, i) => n + declarationTotal(declarations[i]));
    const otherTotal = values.reduce((sum, value, i) => sum + (i === caller ? 0 : value), 0);
    const passed = values[caller] >= otherTotal + 1;
    const scores = [...values];
    if (!passed) {
      scores[caller] = 0;
      if (players === 2 || players === 4) scores[1 - caller] = values.reduce((sum, value) => sum + value, 0);
    }
    return { passed, awarded: scores };
  }
  function winner(game) {
    const decisive = [...game.rounds].reverse().find(round => !Array.isArray(round) && (Number.isInteger(round.partWinner) || Number.isInteger(round.gameWinner)));
    if (decisive) return decisive.partWinner ?? decisive.gameWinner;
    const scores = totals(game);
    const max = Math.max(...scores);
    const leaders = scores.map((score, i) => score === max ? i : -1).filter(i => i >= 0);
    return max >= game.goal && leaders.length === 1 ? leaders[0] : -1;
  }
  function completedParts(game) {
    const parts = [...(game.parts || [])];
    if (game.finished && !game.seriesEnded) {
      const index = winner(game);
      if (index >= 0) parts.push({rounds: game.rounds, winner: index});
    }
    return parts;
  }
  function partWins(game, parts = game.parts || []) {
    return game.names.map((_, i) => parts.filter(part => part.winner === i).length);
  }
  return { MAX_CARD_POINTS, isCardScore, declarationTotal, awarded, totals, callerFor, calculate, belotResult, winner, completedParts, partWins };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = BelaRules;
