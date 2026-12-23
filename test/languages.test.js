const test = require("node:test");
const assert = require("node:assert");
const { DECK } = require("../answers.js");
const { LANGUAGES, ORDER, TRANSLATIONS, translate } = require("../languages.js");

test("every card is translated into every language, and nothing else is", () => {
  assert.deepStrictEqual(Object.keys(TRANSLATIONS), DECK.map(c => c.text));
  assert.deepStrictEqual(["en", ...ORDER].sort(), Object.keys(LANGUAGES).sort());
  for (const [text, row] of Object.entries(TRANSLATIONS)) {
    assert.strictEqual(row.length, ORDER.length, text);
    assert.ok(row.every(t => t.trim()), text);
  }
});

test("no two cards say the same thing in any language", () => {
  for (const lang of ORDER) {
    const seen = new Map();
    for (const c of DECK) {
      const t = translate(c.text, lang).toLowerCase();
      assert.ok(!seen.has(t), `${lang}: "${c.text}" and "${seen.get(t)}" are both "${t}"`);
      seen.set(t, c.text);
    }
  }
});

test("each translation uses its language's script", () => {
  const script = { zh: /\p{Script=Han}/u, hi: /\p{Script=Devanagari}/u, es: /\p{Script=Latin}/u,
    ar: /\p{Script=Arabic}/u, fr: /\p{Script=Latin}/u, bn: /\p{Script=Bengali}/u, it: /\p{Script=Latin}/u };
  for (const [text, row] of Object.entries(TRANSLATIONS))
    row.forEach((t, i) => assert.match(t, script[ORDER[i]], text));
});

test("every language has the full interface", () => {
  const keys = Object.keys(LANGUAGES.en.ui);
  for (const l of Object.values(LANGUAGES)) assert.deepStrictEqual(Object.keys(l.ui), keys);
});
