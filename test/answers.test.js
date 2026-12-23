const test = require("node:test");
const assert = require("node:assert");
const { ANSWERS, DECK, drawCard } = require("../answers.js");

test("at least 150 cards, split 40% / 40% / 20%", () => {
  assert.ok(DECK.length >= 150);
  assert.strictEqual(ANSWERS.yes.length / DECK.length, 0.4);
  assert.strictEqual(ANSWERS.no.length / DECK.length, 0.4);
  assert.strictEqual(ANSWERS.maybe.length / DECK.length, 0.2);
});

test("no two cards say the same thing", () => {
  assert.strictEqual(new Set(DECK.map(c => c.text.toLowerCase())).size, DECK.length);
});

test("draws are uniform over the deck", () => {
  const n = 300000, seen = new Map(DECK.map(c => [c, 0]));
  for (let i = 0; i < n; i++) { const c = drawCard(); seen.set(c, seen.get(c) + 1); }
  // Chi-squared, 149 degrees of freedom: mean 149, sd about 17.3.
  // 253 is six sd out, so a fair deck practically never fails.
  const e = n / DECK.length;
  const chi2 = [...seen.values()].reduce((s, o) => s + (o - e) ** 2 / e, 0);
  assert.ok(chi2 < 253, `chi-squared was ${chi2}`);
});
