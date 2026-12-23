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

## Run it

Open `index.html` in a browser. There is nothing to install or build.

## Files

- `index.html`: the page, its styles and its behaviour
- `answers.js`: the deck and the random draw. Edit this to change the cards.
- `test/answers.test.js`: checks the 40/40/20 split, that no card repeats, and that draws are uniform

Run the tests with Node 20 or later:

```bash
node --test
```

If you add cards, keep two positive and two negative for every neutral one, or
the split test fails.

Your recent questions are saved only in your own browser. "Clear" removes the
earlier ones.
