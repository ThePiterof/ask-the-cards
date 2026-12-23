# Ask the cards

Type a yes-or-no question, turn over a random card, get an answer.

The deck has 150 different cards:

| Card | Kind of answer | Cards | Share |
|---|---|---|---|
| Sun | Positive | 60 | 40% |
| Moon | Negative | 60 | 40% |
| Cloud | Neutral | 30 | 20% |

Every card has the same chance on every draw, whatever the question is. Asking
the same thing twice can give two different answers.

## Languages

The page and all 150 cards come in the seven languages with the most speakers,
counting native and second-language speakers: English, Mandarin Chinese, Hindi,
Spanish, Modern Standard Arabic, French and Bengali. Italian is there too.
Arabic is laid out right to left. The page starts in your browser's language if
it is one of these eight, and in English otherwise. It remembers the language you pick.

The translations were written by an AI and have not been checked by native
speakers. Corrections go in `languages.js`.

## Run it

Open `index.html` in a browser. There is nothing to install or build.

## Files

- `index.html`: the page, its styles and its behaviour
- `answers.js`: the deck and the random draw. Edit this to change the cards.
- `languages.js`: the interface text and the translations of every card
- `test/answers.test.js`: checks the 40/40/20 split, that no card repeats, and that draws are uniform
- `test/languages.test.js`: checks that every card is translated into every language with no repeats

Run the tests with Node 20 or later:

```bash
node --test
```

If you add cards, keep two positive and two negative for every neutral one, or
the split test fails. Each new card also needs a row in `languages.js`.

Your recent questions are saved only in your own browser. "Clear" removes the
earlier ones.
