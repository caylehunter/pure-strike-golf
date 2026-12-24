# Pure Strike

Phone-first arcade golf prototype. See [DESIGN.md](DESIGN.md) for how everything works and why.

## Play

Live at **https://caylehunter.github.io/pure-strike-golf/** (GitHub Pages serves `index.html` from `main`; add `#testing` for the Highlights lab). `index.html` is a complete document, with its own doctype, charset and viewport, so it renders the same on GitHub Pages as in the Claude artifact.

Open `index.html` in a browser (phone-sized window works best), or use the published prototype link.

## Sounds

Recordings live in `sounds/` as mp3 files. After adding or replacing one, run `python3 tools/embed_sounds.py` to embed them in `index.html`.

## Art

`art/golfer-swing.png` is the golfer in the tracer cam, cut out of a real swing video. `tools/embed_art.py` embeds it in `index.html` and describes how to remake it from a new video.

## Tests

Automated play tests drive the game in headless Chromium:

```sh
npm install
npm test
```

- `tests/warmup.js` – first launch: welcome question, guided warm-up with coach card, gimme, You're ready, starting handicap, testing switch hidden
- `tests/round.js` – a full 3-hole round: scorecard, handicap update, unlocks
- `tests/match.js` – match play: pops, the per-hole target, early finish (2 & 1), ladder unlocks
- `tests/nav.js` – menu flow, Back buttons, pause/resume/quit, conceding a match hole
- `tests/feedback.js` – feedback button placement, empty-note prompt, copy fallback
- `tests/rivals.js` – rivals with personality: each scores to their handicap in their own style (Tank long with three-putts, Marge short and steady, Doc spinning it back), the VS card, speech bubbles
- `tests/aim.js` – a pure strike on the power marker carries to the aim point in any wind, and Pond Carry never splashes a perfect shot from either tee
- `tests/longdrive.js` – Long Drive Tour: five bosses hit their marks, the map, walk-off wins, perk picks and their effects, one loss ends the run, Run it back, tour champion, trails
- `tests/dailytour.js` – Daily Tour: same boss drives, wind and perks on a practice run, the first run counts and gets a share card, quitting counts, the menu card; feedback goes to the Google Form with the note filled in
- `tests/nine.js` – the 9-hole course: holes and par, a full round, scaled handicap and pops, 5 & 4 finish, water drops, opponent shots on every hole
- `tests/fire.js` – PURE streak: "he's starting to feel it" at 3, locked in at 4 (bigger sweet spot), "lost the feel" on a miss
- `tests/viaduct.js` – hole 8: only a pure Stinger fits the arch, CLANG off the wall, the tee cam's verdict, hide/show
- `tests/swing.js` – hold/release swing and strike ring: nuke, meltdown, too early/late, cancel, pure, late hook
- `tests/putting.js` – distance-scaled putting on the practice green
- `tests/puttview.js` – putting view on two phone sizes: the coach card, match bar, putt pill and pop-ups never cover the hole; a full-length putt pull fits on phones and laptops
- `tests/signature.js` – the signature holes: The Cape's safe vs hero line, The Gamble's layup vs pure drive, The Ridge's roll-back putt, warm-up on Short Fuse
- `tests/highlights.js` – Highlights lab: hidden from players, every moment button actually produces its moment, Let me hit it, Replay, nothing posts to the handicap
- `tests/payoffs.js` – payoff moments: slow motion, punch-in, speed lines and arena reverb on pure drives and nukes, the yardage count-up, the stinger and nuke tracer cam, threading the Viaduct, the long-putt walk-in (and none for mishits or short putts)
- `tests/daily.js` – daily challenge: same hole and wind for everyone, one counted try, practice runs, the share grid, streaks
- `tests/powerups.js` – Arcade mode and power-ups: earning, the four kinds, two slots, the computer's, and no handicap posting
- `tests/polish.js` – look and sound: swing hum, fire glow, big callout and confetti, Sound/Announcer switches remembered
