# Pure Strike — design notes

Working name. Arcade golf for phones: big, satisfying drives, a real handicap underneath, and match play with strokes ("pops") for the higher handicap.

## Guiding rule

**Every objective must be obvious. It doesn't have to be easy, but it has to be obvious.** The player should always be able to see what they are aiming for, and after a miss the game says why (early, late, cancelled).

## First-time players

- **Welcome (first launch only):** "Have you played golf before?" Never → starting handicap 36; A little → 24; I'm a golfer → enter a real handicap (−5 to 36). Until 5 rounds are posted, the handicap is averaged with this starting number instead of 36. "Skip, go to the menu" is always there.
- **Guided warm-up** on Short Fuse (par 4, blue tees, no wind): a coach card says the one thing to do now (hold the yellow button → let go at the AIM/PIN mark → tap when the rings meet → the approach → putting). The yellow button pulses when it's time to press it; pop-ups move below the card.
- **Forgiving on purpose:** 20% slower meter and ring, a bigger sweet spot (0.09), misses curve 60% less, and putts inside 3 feet are conceded ("GIMME").
- **"You're ready!"** lists what they did (first PURE, first putt) and offers **Play 3 holes** or the menu. The warm-up never posts to the handicap.
- Replay it any time from the menu: **How to play (60-second warm-up)**.
- **Testing: unlock everything** shows only for the owner, on a link ending in `#testing`, or if it's already switched on.

## Navigation

- **Menu → mode first:** Stroke play or Match play (plus Putting practice). Each opens a setup screen with a Back button; nothing starts until a tee (stroke play) or an opponent (match play) is chosen.
- **Pause button (II)** at the left of the scoreboard during any round: Resume, Quit to menu (the round doesn't post and the match records no result), and in match play **Concede this hole**. A conceded hole is lost and posts net double bogey (or strokes taken + 1, if higher) to the handicap.

## Playtest feedback

- A big blue **Send feedback** button is pinned to the bottom of the menu. It opens a screen with quick tags (Loved it, Confusing, Too hard, Too easy, Bug, Idea), a note, and an optional name.
- Notes are saved in the artifact's store at `feedback/<viewer id>` (each person writes only their own; only the owner can read them all), with handicap, rounds and match records attached.
- Only viewers allowed to edit (the owner, or friends invited by email as Editors) can save there. Everyone else, including everyone on the GitHub Pages link, gets **Send with Google Forms**: it opens the Pure Strike feedback form with the note, tags, name, handicap and rounds already filled into its one question, and they press Submit. Responses land in the form (and its linked sheet). The form is set in `FB_FORM` (its viewform URL and the entry id of the question); with none set it falls back to **Copy my feedback**.

## Swing (full shots)

1. **Aim:** drag on the course. The preview shows the flight path and carry, with the ring landing on the aim line even when the shot curves.
2. **Power: hold and release.** Hold Swing; the bar fills. Let go to set power. The red PIN mark shows the power that reaches the pin.
3. **Strike: tap when the rings meet.** A white ring closes on a gold circle in about 1.3 s (blue tees ~1.45 s, nuke ~1.2 s). The gold band's thickness is the perfect window. Early means slice (curves right), late means hook (curves left).

Feedback pops: PURE, A TOUCH EARLY/LATE, SLICE/HOOK (tapped early/late), HOLD TO POWER UP, SWING CANCELLED.

## The Viaduct and the tee cam

- A viaduct crosses hole 8 at 100 yards (55 from the blue tees, 100 from the black). It is too tall to fly over; one arch is **6 yards wide and 12 high**.
- A normal drive reaches the wall about 20 yards high (30 from the black tees): **CLANG**, the ball bounces back. A pure Stinger crosses at about 7 (blue) or 10 (black) yards. A mishit Stinger **balloons** (apex × 1 + 1.2 × error), so the black tees need a pure strike; the blue tees forgive a touch.
- On a hole with a bridge, Stinger is available to everyone (even before it's unlocked), selected on the tee, and the aim lines up through the arch.
- **Tee cam:** while the ball is short of the viaduct, a panel at the top shows a behind-the-ball view (sky, tree line, the viaduct and arch in perspective) with the planned flight drawn into it, and says "Fits the arch" or "Too high for the arch" before the swing. During the shot the ball flies through it live. **Hide tee cam** turns it off. In a match the panel sits below the match bar so neither covers the other.
- Bridges are hole data (`bridge: { y, x, halfW, h }`), so more holes like this are easy to add.

## Starting to feel it and locked in (NBA Jam heat)

- Consecutive PURE full swings build a streak across holes; putts neither add to it nor break it. A badge above the controls shows it: `Pure ×2`.
- **3 in a row → "HE'S STARTING TO FEEL IT!"** A glow around the ball; the badge reads "Feeling it".
- **4 in a row → LOCKED IN!** Flame trail and embers, a perfect window 60% wider, and 5% more carry, until a swing isn't pure ("LOST THE FEEL"). Every round starts cold.

## Payoff moments (the home-run feeling)

The great shots get a cinematic beat, like the slow-motion home run in an arcade baseball game: time stretches, the camera leans in, and the sound rings out in an arena. Ordinary and mishit shots get none of it, so it means something.

| Moment | What happens |
| --- | --- |
| Pure strike (any club) | A beat of slow motion (0.35× for driver, lighter for irons), the camera punches in, white speed lines burst from the ball, the strike rings out with an arena tail, and the ball "zips" off the face |
| NUCLEAR | The tracer cam too (the golfer in a full finish, the tracer climbing high over the trees), after the deepest slow motion (0.18× for half a second), a bigger punch-in, orange speed lines, the arena wide open; on landing the yardage counts up fast and slams down ("453 YDS · nuclear drive") |
| Any drive of 250+ | The yardage counts up with ticks and lands with a thump |
| Pure Stinger | **The tracer cam** (the "golf stinger ASMR" shot): the screen cuts to a fixed camera behind the ball and about 2 yards off to the side (away from the golfer), aimed down the line, so a straight ball sweeps diagonally across the frame and its late climb reads (playtest: straight behind it looked like a flat stripe): **Cayle's own driver swing**, cut out of his range video and played from impact into the finish as a backlit silhouette, the fairway's mowing stripes running to the tree line, and a TV-style red shot tracer following the ball low and dead straight. The sound is the strike, then a long tearing "rip" that falls in pitch and fades as the ball goes. It holds on the landing and roll, then cuts back to the course. Twin contrails stay on the top-down view |
| Threading the Viaduct | Through the tracer cam: the viaduct wall fills the screen and the tracer threads the arch; slow motion as it passes, "THREADED IT!", the crowd |
| Slam dunk (flies straight in) | Seen coming from the flight: slow motion and the camera on the cup for the last part of the flight |
| Chip-in, or a putt of 15 ft+ that's going in | **The walk-in:** the game runs the physics ahead (a chip the moment it lands, a putt once it's within about 8 ft); once it knows it's dropping, the camera swings round behind the ball so the cup is straight ahead (the long-putt view, playtest: "from this vantage point I can't tell when the ball is in the air or rolling"), you hear it rolling, time slows to a third, the camera leans in on the cup and the crowd rises. When it drops, time snaps back, two gold rings ripple out of the cup, the arena opens and the crowd roars |

- Slow motion only slows the shot (ball, particles, rings), never menus, timers or the swing meter, and it's in real time so the game never feels stuck.
- Reduced-motion settings shrink the punch-ins and speed lines.

## Ball flight

- A normal shot flies a symmetric arc that peaks halfway.
- **A nuke flies like a long-drive bomb:** it launches around 13°, keeps climbing past halfway, peaks about 60% of the way out (roughly 45 yards up) and falls more steeply than it rose (height ∝ u · (1 − u) · (1 + 1.5u)). It also comes off the face fast and slows in the air, 1.6× its average speed at launch down to 0.4× at landing, while the total flight time stays the same, so the game stays fast.
- **A pure stinger launches low, climbs on its spin and peaks late** (about 70% of the way, roughly 20 yards up for a driver), then drops: the "starts low and rises" flight from stinger videos. Height follows u^2.2 · (1 − u), scaled to the apex. A mishit stinger keeps the early, ballooning arc, which is what clangs the Viaduct.

- **Rolls run on a fixed timestep** (1/120 s of physics time per step, however the frames fall or slow motion stretches them), so they're deterministic: the walk-in's "is this going in?" prediction and Read's putt line now match the real roll exactly.

## The golfer (tracer cam)

The golfer is real: Cayle's driver swing filmed from behind at the range, cut out frame by frame with Google's MediaPipe person segmenter (`tools/roto_segment.py`), packed into a 24-frame sprite sheet from impact to the finish (`tools/roto_sheet.py`, `art/golfer-swing.png`) and embedded by `tools/embed_art.py`. It's drawn as a dark silhouette with a warm rim of light, standing right of the ball line with his back to the camera. Any new swing video filmed from behind (a stinger finish, a different player) can replace it the same way.

## Highlights lab (testing)

A menu button only the owner sees (or anyone opening the link with `#testing`): **"Highlights lab: jump to a moment"**. Each button drops you straight into one payoff, so tuning a moment takes seconds instead of a round. Nothing in it counts toward the handicap, and finishing a hole skips the scorecard.

- **Hit it for me** (default) plays the moment perfectly; **Let me hit it** sets it up for you to play (on the long putt it hands you **Read** so you can sink it).
- The moments: pure drive, NUCLEAR (black tees, nuke armed), pure stinger, threading the Viaduct, pure iron, getting locked in (two pure swings already banked), a 30 ft putt that drops, a chip-in, a slam dunk on the island green, and an Arcade hole holding all four power-ups.
- While in one, a small **Replay / Lab** bar sits top right. Wind is calm so every replay is the same.

## Daily challenge (the Wordle loop)

One hole a day, **the same hole and the same wind for everyone**, picked from the date (Daily #1 was October 28, 2026), so friends compare like for like. Blue tees, no power-ups, and it never touches the handicap.

- **One counted try a day.** After that the daily card shows today's result to share, plus a **practice run** that's labeled as one and doesn't change the score.
- **The share grid:** one emoji per stroke, so friends can read how it went without spoilers: 💥 nuke, 🟡 pure, ⚪ solid, 🟠 mishit, 💧 water, 🚫 out of bounds, 🔵 putt, and ⛳ for the one that went in. **Share** opens the phone's share sheet (or copies it):

```
Pure Strike Daily #7 ⛳
Home Stretch · Par 5 · Birdie (-1)
🟡🟡⚪🔵⛳
🔥 3-day streak
```

- **Streaks:** playing on consecutive days builds a streak; skipping a day starts it over (the best is kept). The menu card nudges "keep your 3-day streak alive" and counts down to the next hole.
- It cycles through all nine holes (every hole shows up within 40 days).

## Power-ups and Arcade mode

NBA Jam-style boosts, **earned by playing well and never sold**. They're on in **Arcade** stroke play and in **match play**; a round that counts for your handicap has none.

- **Earn one** with a birdie or better (not on the last hole), by getting locked in, or with a nuclear drive. It's announced **once the ball is at rest and it's your turn** (a birdie's on the next tee), never over the shot that earned it: a purple "POWER-UP!" callout says which one, what it does, and what earned it. You hold **2 at most**; if both slots are full you get one plain "SLOTS FULL" message saying to use one to make room (playtest: "POWER-UP MISSED" mid-nuke was confusing). Unused ones are gone when the round ends.
- **The four:**

| Power-up | What it does | When you can play it |
| --- | --- | --- |
| Dead Calm | No wind on your next shot (the wind is back after it) | Before a full shot |
| Sweet Spot | The pure window doubles for your next swing | Before a full shot |
| Read | Shows the exact line on your next putt | On the green, before the putt |
| Mulligan | Replay your last shot: back to where it was played, with its stroke and any penalty taken back | Any time the ball is at rest on that hole |

- **Using one:** tap its purple chip above the controls. It gets its own callout and announcer line, and stays lit ("Dead Calm on") until the shot it's for is played.
- **The computer plays them too** in match play: it earns one on each of its birdies and often plays it on a later hole ("TANK USES SWEET SPOT"), which is often worth a stroke.
- **Handicap stays real golf:** Arcade rounds never post (they keep their own best scores), and a match where you used a power-up doesn't post either. The result screen says why.
- **Arcade** is chosen on the stroke play setup screen ("Counts for handicap" / "Arcade · power-ups") and remembered.

## Nuclear drive (black tees, driver, tee shot only)

- Arm **Nuke**. The power bar extends past the 100% line straight into the **NUKE band**, which is the top of the meter.
- The bar hangs at the top for 80 ms, so the band is one continuous window (~0.2 s at Lv 1).
- Let go in the band, then strike: **NUCLEAR** (~440–450 yd carry). A bad strike gives **MELTDOWN** (early: nuclear slice, late: nuclear hook).
- Let go before the band → TOO EARLY; after it → TOO LATE. Both still hit a normal drive.
- **Know the number before you swing.** The Nuke button shows the nuke carry (e.g. "Nuke 437"), and once armed the band says NUKE 437. Unarmed, the meter shows the club's full-power carry just past the 100% line, and the aim mark reads AIM/PIN plus its yardage. A pure strike goes the full number, so on short holes dial power back (or don't arm) instead of expecting the game to hold it.

### Upgrade levels (earned; see Rewards)

| Upgrade | Lv 1 | Lv 2 | Lv 3 |
|---|---|---|---|
| Nuke target (band width past 100%) | 0.06 | 0.09 | 0.13 |
| Swing tempo (meter + ring speed) | 1.0× | 0.84× | 0.70× |

## Look and sound

Big moments should feel like NBA Jam: loud, quick, and never in the way of the next swing.

- **Callouts** (PURE, NUCLEAR, BIRDIE, …) slam in big and tilted, then settle and float off. NUCLEAR, birdie-or-better and STARTING TO FEEL IT get a spinning starburst behind them.
- **Recorded sounds come first.** Real recordings live in `sounds/` (mp3, mono, trimmed to start about 30 ms before contact and fade out by 0.75 s, peak-normalized to about -2 dB with no compression so the attack stays sharp). `python3 tools/embed_sounds.py` embeds them in `index.html`, so the game stays one file.
  - **Driver:** Cayle's two range takes (`driver-1`, `driver-2`), picked at random each swing so it never sounds canned. A pure strike plays as recorded; a worse one is thinned (high-pass, and low-pass on a real mishit) and quieter; a nuke plays it 10% slower and deeper, under the boom.
  - **Irons:** Cayle's two range takes (`iron-1`, `iron-2`), handled the same way. They were hit off a mat, so there's no real divot yet: a take from grass would add it.
  - **Still synthesized, waiting on recordings:** putter, ball in the cup, landing.
- **Synthesized fallbacks** (built from how the real sounds work; used where there's no recording yet):
  - **Driver:** a swish leading into contact, a sharp crack, the titanium head ringing briefly, and a low thump you feel. A pure strike has the most thump; a mishit rings longer and buzzes.
  - **Irons:** ball first, then turf: a crisp click, then the divot tearing through the grass about 8 ms later. Less turf off a tee or the green, more from the rough, none from sand.
  - **Putter:** a short milled "tock" scaled to the stroke, then a quiet rumble while the ball rolls on the green.
  - **Cup:** a hollow plastic clunk off the bottom, then a few quick rattles; a firm putt or chip-in clips the rim first.
  - **Landing:** a soft thud on grass, a crisper pitch on the green, muffled in the rough.
  - **Sound lab** (menu, or the link with `#sounds`): 2–3 versions of the driver, iron, putter and cup sounds, each heard in context (pure drive, mishit, nuke, approach, thin, rough, chip, short and long putts, tap-in, long putt dropping, chip-in). The pick is saved on the device and used in the game straight away.
- **Swing hum:** holding the swing plays a tone that rises with power and buzzes inside the nuke band, so you can hear where the bar is. It stops when you let go.
- **Crowd:** roars for a nuke, a holed shot, a birdie or a putt over 20 ft ("drained it"); claps politely for a par; says "ooh" for an approach stuffed inside 12 ft (STUFFED IT); groans at a lip-out, a splash, a CLANG off the viaduct, or when the fire goes out.
- **Announcer:** the phone's own voice calls the biggest moments: "Nuclear!", "He's starting to feel it!", "He's locked in!", "Birdie!", "Drained it!", "Slam dunk!", "That's the match!". At most one call every 0.7 s.
- **Fire glow:** the screen edge glows orange while you're feeling it and flickers while you're locked in.
- **Trails and rings:** a pure shot leaves a gold trail and a small white ring at the ball; a nuke gets a shock ring at launch and another on landing.
- **CLANG** off the viaduct is a metal ring with a white flash.
- **Match:** a chime when you win a hole, a low two-note sound when you lose one; winning the match gets a fanfare, the crowd, applause and confetti; losing gets a sad trombone.
- **Confetti** for birdie or better, any holed shot from off the green, and winning a match.
- **Switches:** Sound and Announcer on the pause screen, remembered. Turning Sound off silences everything, including the announcer.
- Reduced-motion settings soften the shake, flashes, slams and confetti.
- **iPhone sound:** the page asks for the "playback" audio session (so the ring/silent switch doesn't mute the game, like any game app) and unlocks sound on the end of the first tap, which is what Safari requires. It resumes after a call or switching apps. (Playtest: "I don't hear any sound.")

## Shot shaping

Straight, Draw, Fade, Stinger. Stinger: low flight, less carry, more roll, 35% wind effect. Planned as ball-control rewards from hard courses.

## Putting

- The camera turns so the hole is always straight up; the ball sits in the lower-middle of the screen.
- **Nothing covers the hole.** The camera frames the hole below whatever is showing at the top (the match bar, the warm-up coach card) and below the PUTT/HOLE pill, which itself sits under those. Pop-ups move below the ball while putting. (Playtest: "the putting instruction bubbles can cover the hole.")
- **Pull down anywhere** and let go. A full pull rolls about **2.2× the distance to the hole + 1.5 yd** (4–25 yd), so short putts get the finest control.
- A full pull is about 42% of the view's **height** (at least 200 px), never its width, so a laptop or landscape screen has room below the ball for the longest putt. (Playtest: "on laptop I don't have enough room in backswing for longer putts.")
- While pulling, a **gold circle with a feet label** shows where the ball stops **on flat ground**, and a top pill reads `PUTT X FT · HOLE Y FT` (green when within 1 ft). The player reads slope and adjusts.
- Green read options: **Slope** (default: contours plus downhill flow dots) or **Off**. The old "Line" mode was removed because it did the read for the player.
- Physics: stimp-like friction, slope gravity, cup capture with real lip-outs when too firm or off-center.

## The course: Pure Strike Links

Nine holes, par 36. A round plays **all 9 (default, about 20 minutes) or the first 3 (about 7 minutes)**, chosen on the stroke play and match play setup screens and remembered on the device. Each hole is data (`ALL_HOLES` in `index.html`): name, par, stroke-index rank, centerline, fairway width, green, pin, tees, water, bunkers, green slope, and tree clumps.

| Hole | Name | Par | Blue | Black | Rank | Character |
|---|---|---|---|---|---|---|
| 1 | Pond Carry | 3 | 172 | 204 | 6 | Forced carry over water to a green that tilts right-to-left |
| 2 | The Cape | 4 | 395 | 439 | 1 | **Signature.** Dogleg right around a lake. The default line goes left of it (about 130 in); a full drive carried over the lake leaves about 95. Short on that line, or a 3 wood, is wet |
| 3 | Big Bend | 5 | 556 | 616 | 7 | Dogleg left; water right of the nuke landing zone |
| 4 | The Gamble | 4 | 291 | 321 | 9 | **Signature.** Drivable par 4: a pond guards the front-left of the green. Default aim is a layup (about 100 in); a pure driver at the flag finishes on the green; a 90% driver splashes. From the black tees it takes a tailwind or being locked in |
| 5 | The Moat | 3 | 140 | 162 | 8 | Island green |
| 6 | Long Haul | 5 | 580 | 655 | 3 | A creek crosses at 480; only a nuke gets home in two |
| 7 | The Ridge | 3 | 191 | 221 | 4 | **Signature.** A two-tier green split by a steep ridge; the pin is on the top tier. A putt that doesn't clear the ridge rolls back to its foot (from 45 ft, anything under about 50 ft of flat roll comes back) |
| 8 | The Viaduct | 4 | 385 | 430 | 2 | A stone viaduct crosses in front of the tee; only a pure Stinger fits through its arch. Then a dogleg left with trees at the corner |
| 9 | Home Stretch | 5 | 524 | 589 | 5 | Lake down the right of the second shot and green |

- **Signature holes** (2, 4, 7) are each built around one decision, and the hole intro says what it is ("cut the corner over the lake", "carry the pond to drive the green, or lay up short", "pin on the top tier"). From their tees the camera frames the whole hole, so the bold line is in view and not just the layup. The default aim is always the safe play; going for it is the player's choice.
- A hole can name its safe tee-shot landing spot (`teeAim`). When a drivable par 4's fairway ends before the club's carry, the default aim lays up at the end of the fairway, allowing for roll.
- The first-time warm-up plays **Short Fuse**, a forgiving par 4 kept off the course just for it.
- Stroke index (who gets pops first) is the rank order of the holes in the round, so a 3-hole round still ranks 1–3.
- A scorecard follows every hole (birdies circled, bogeys boxed) with **Next hole** / **Quit round**.
- Rough −15%, bunker −30% (sand wedge −8%). OB: +1, replay. Pick up at 12.
- **Water:** +1. The drop is beside the water when dry land is within about 15 yards; across the hole or around the island green it is behind the water, on the line back toward the tee.
- Wind per hole: blue 0–7 mph, black 4–15 mph.
- **Aiming you can trust (wind included):** the preview line shows where the ball really lands, wind and all, and the AIM/PIN mark on the power meter plays the wind for you: let go on it with a pure strike and the ball carries to the aim point (a pure strike flies 3% long, the reward). Into the wind the game hands you more club.
- **The game never aims you into water:** a lay-up spot in a hazard or within a few yards short of one backs off until it's dry (or goes for the green instead). Over water, the club picked has to carry all the way to the pin, with no allowance for roll. Going at the green with a wood, the aim lands short and lets it run up. This fixed Pond Carry from the black tees, where the old lay-up aimed at the back edge of the pond and a perfect shot into any headwind splashed.

## Handicap

- Every finished round posts a differential: `(score − rating) × 18 / holes` (× 6 for 3 holes, × 2 for 9). Rating = par, plus 0.8 per 3 holes from the black tees.
- Handicap = average of the best 40% of the last 10 differentials. Until a player has 5 rounds, the list is padded with 36s, so a new player falls gradually (one −1 round: 36.0 → 15.0).
- Shown golf-style: a negative number displays as a plus handicap (better than scratch), and the round summary says so.
- **Provisional, then steady:** the first 5 rounds set the handicap freely (menu shows "provisional, 2 of 5 rounds"). After that, a round counts at most 6 strokes away from the current handicap, so one hot round moves it ~3, not 15. The round summary says when a round was capped.

## Rewards (earned, shown on the menu with how to get each)

| Reward | How |
|---|---|
| Swing tempo Lv 2 | Make a birdie |
| Black tees + nuclear drive | Reach an 18.0 handicap |
| Nuke target Lv 2 | Hit a NUCLEAR drive |
| Draw & Fade | Finish a round from the black tees |
| Swing tempo Lv 3 | Make 10 one-putts |
| Nuke target Lv 3 | Hit 5 NUCLEAR drives |
| Stinger | Reach a 9.0 handicap |

Locked shot shapes are struck through; tapping one says how to unlock it. The menu has a **Testing: unlock everything** switch for playtesting.

## Match play vs. the computer

- **Ladder:** Tank (28), Grandma Marge (14), Benny (9), Doc (4), Kenzie (1), Pro Hal (+3). Tank is always open; beating an opponent unlocks the next. Records (W–L–H) show on each card.
- **Rivals with personality (Punch-Out style):** each one plays the hole in their own style, and that is how their score comes out:
  - **Tank, "The Long Ball"** bombs it 320+ (the call-out shows the yardage), sprays it into the trees and punches out, chunks chips, and three-putts almost half the time. Get it on the green and he gives shots back.
  - **Grandma Marge, "Fairways & Greens"** pokes it 190 down the middle every time, hits greens and two-putts. She never makes a mistake, so you have to make birdies.
  - **Benny, "The Prodigy"** is eleven. He only hits it 210 and can't reach the long holes, but he chips in more than anyone and never three-putts.
  - **Doc, "The Spin Doctor"** isn't long, but his wedges land past the flag and suck back (SPIN BACK), he gets it up and down, and he chips in.
  - **Kenzie, "Sky Ball"** hits it 320+ and straight, farther than you. Her putter is the crack: she three-putts more than anyone but Tank.
  - **Pro Hal, "The Stick"** is the club pro (+3): fairway, green, two putts, everywhere. His one weakness is a short putt: from 3 to 7 feet he misses 3 in 10.
  - Every rival has one big strength and one clear weakness, and the VS card's "How to beat" line says what it is.
  - Picking one opens a **VS card**: you vs them, name and nickname, a quote in their voice, power / accuracy / short game / putting bars, how to beat them, the strokes and your record. "Tee it up" starts the match.
  - **They talk:** a speech bubble under the match bar and their own voice (the phone's speech, with their own pitch and pace; the Announcer setting turns it off) on the intro, their tee shots, Tank's flubs, Doc's spin and chip-ins, your water balls and pure strikes, every hole won or lost and the end of the match. At most one line every few seconds.
  - Tuned by simulation so each scores to their handicap: about +15, +9, +6, +3, +2 and even par over nine from the blue tees (handicap/2 + 1.5).
- **Pops:** the handicap gap scaled to the match length: `round(|myH − oppH| × holes / 18)` strokes to the higher handicap (a sixth over 3 holes, half over 9), spread by stroke index, one per hole before any hole gets a second. The scorecard shows them in their own row.
- **Long Drive Tour** (menu card): a roguelite run of five long drive contests on The Grid, a dead-straight fairway with yard lines. Each stage a rival sets the mark with 3 balls, then you get 6 to beat it; only balls that finish in the grid count. Pass the mark and it's a **walk-off** win. Lose once and the run is over: **Run it back** is one tap.
  - Stages: Benny, Qualifier (about 282, grid 64 wide) · Kenzie, Round of 16 (436, 56) · Tank, Quarterfinal (468, 50) · Moose "The Avalanche", Semifinal (492, 46) · Atlas "The Final Boss", The Final (520, 40). About one in five of their balls leave the grid.
  - The nuke is always on. A pure nuke with no perks goes about 484: enough for Tank, not for Moose or Atlas.
  - **Perks:** after each win, pick 1 of 3 at random; they stack for the run. Big Stick (nukes +4%), Steady Hands (mistimed nukes curve 35% less), Sweet Spot (pure window +40%), Wide Band (nuke band +50%), Extra Sleeve (+2 balls), Lucky Kick (once a round a ball up to 8 yds outside kicks back in), Hot Start (start locked in), Tailwind (8 mph at your back), Firm Fairways (+25% roll). Two or three distance perks and a pure strike are what it takes to beat Atlas (with Big Stick ×3, Hot Start and Firm Fairways a pure nuke goes about 558).
  - **Near misses are called:** "3 YDS SHORT!", "JUST OUTSIDE!", "LAST BALL · need 471".
  - **Ball trails** unlock by your longest drive in the grid ever and are used on every swing: Gold 400, Inferno 450, Lightning 500, Rainbow 550.
  - The menu card shows your best stage (or titles) and longest drive.
- **Daily Tour** (menu card under the Tour): the same five-boss run, seeded by the day, so every phone gets the same boss drives, wind and perk offers, stage by stage (each stage has its own random stream, so your swings don't change what comes next). The first run of the day is the one that counts; quitting it counts as out where you were. It ends with a share card (`Pure Strike Daily Tour #58 · Out in the Round of 16 vs Kenzie · longest 488 · 🟩🟥⬜⬜⬜ · perk icons · streak`). Later runs that day are practice runs and don't change it. The menu card shows today's result and your daily streak.
- **Opponent scoring:** at the start of the match each rival plays every hole in their own style (`simHole`), and the shots are kept so what you watch is how they scored. A score that changes mid-match (a power-up, a test) is replayed in their style until it matches (`planFor`).
- **Alternating shots, by the rules of golf:** the hole is played shot for shot. On the tee the **honor** goes first: a coin toss on hole 1, then the winner of the previous hole (a halve keeps the honor). After that, **whoever is farther from the hole plays next**, so a duffed shot that leaves you behind means you hit again. Once one player is in the hole, the other plays out.
- **The opponent's shots** come from its hole score, turned into shots (full shots along the hole, the last onto the green, then putts) and played one at a time with an orange ball while the camera follows. Their ball stays on the course between shots, tagged with their initial. Shots never finish in water or out of bounds (they lay up short of a pond); Each rival's shots come from their own style (above). Tap the course to skip a shot.
- **Match bar while they're still playing:** `Tank: 2 shots, 14 ft away · you get a stroke · you're away`. Once they hole out it switches to the target: `Tank made par (4) · 4 wins, 5 halves`.
- Lower net score wins the hole. Status: ALL SQUARE / n UP / n DOWN.
- **A match ends the moment one side leads by more holes than are left,** and the trailing side concedes: 2 up with 1 to play is "2 & 1"; over nine holes, 5 up with 4 to play is "5 & 4". This works both ways. The round still posts: unplayed holes count as **net par** (par plus the player's pops there), shown faded on the card.
- Hole cards show the hole result and match status; the final card shows "You won 2 & 1" / "Marge won 1 up" / "Match halved", both totals, and a rematch button.

## Online match play vs. friends (planned)

Asynchronous: each player plays **a whole hole per turn**, unlike the shot-for-shot match against the computer.

1. Hole 1: a coin toss picks who goes first. That player plays the entire hole; the friend gets a notification ("Cayle made par on hole 1 · your turn").
2. The second player sees a quick replay of the first player's hole, then plays it with the target in the match bar ("4 wins, 5 halves").
3. Each later hole: the honor (last hole's winner; a halve keeps it) plays first, so a hole winner often plays two holes back to back.

Needs: a server and accounts (matches, whose turn), push notifications (installed app or web app), turn timers (e.g. 24 h, then the hole is conceded), and server-side score checks (record each shot's inputs and replay them rather than trusting the phone).

## Ideas from playtesters (planned)

- **Real-time weather:** the host shares approximate location; the match uses the local wind (and maybe rain for softer greens, cold for shorter carry). Needs the app and a weather service, so it comes with online play.
- **More power-ups** (built: Dead Calm, Sweet Spot, Read, Mulligan; see above): earned through play (streaks, challenges, rewards), never sold. Only cosmetics are for sale (flame colors, ball trails, trophy styles). In friend matches both players have the same access.
- **Chat in online matches** (trash talk is part of golf): quick taunts plus free text between friends, a profanity filter players can switch off for their own matches, and block, mute and report (app stores require these).

## Business model and tournaments (planned, after online play)

**Free:** the whole game, stroke play, the computer ladder, and one-on-one matches against a friend.

**Paid, charged to the organizer only:**
- **$0.99 per tournament** (4 or more players, match play, one winner).
- **$9.99 per year for unlimited tournaments.**

**Tournaments**
- The organizer names the tournament and invites players.
- Format: **match-play bracket** (4, 8 or 16 players; byes when the field isn't full).
- **Match length is chosen by whoever creates the match or tournament: 3 or 9 holes, the same for everyone.** Online turns are one hole each, so a 9-hole match is nine short sessions, not one long one.
- Handicaps and pops apply in every match, so mixed skill levels stay competitive.

**Trophies and the trophy case**
- Trophies use the default designs to start. Later option: the organizer uploads their own image onto a trophy (uploads need a basic check for inappropriate images). No generated trophy art for now.
- Every player has a profile with a **trophy case** showing the trophies they have won.

**New players invited to a match or tournament**

The first game has to be simple and fun, or the game won't catch on.
1. **One question:** "Have you played golf before?" Never → Rookie (a high starting handicap, plenty of strokes); A bit → a middle starting handicap; I'm a golfer → enter a real handicap, converted to the game's scale.
2. **A 60-second guided warm-up hole** that can't go badly: on-screen prompts for hold, let go, and tap when the rings meet; it celebrates the first good strike and first putt, then hands over to the match. The result also fine-tunes the starting handicap.
3. **Provisional handicap ("P")** shown next to their number until it settles. It updates after every match (stops sandbagging), and strokes for provisional players are capped (at most one per hole).

**Things to keep in mind when building**
- App stores take 15–30% of digital purchases, and on iPhone they generally must go through Apple's in-app purchase: $0.99 nets about $0.70–0.84.
- Depends on online play: accounts, a server, notifications and turn timers (see the online section above).

## Roadmap

1. ~~Repo + design doc + tests.~~
2. ~~The come-back-tomorrow loop: 3-hole round, handicap, earned rewards, black tees unlocked by handicap.~~
3. ~~Match play vs. AI with handicap pops.~~
4. ~~Balance pass and visible opponent shots.~~
5. ~~9-hole course.~~
   ~~Starting to feel it / locked in (was heating up / on fire); guided warm-up for new players.~~
   ~~Look and sound pass.~~
   ~~Signature holes; earned power-ups and Arcade mode; range recordings for drives and irons.~~
   **Next:** daily challenge.
6. The real app, planned in the "Pure Strike: Real App Plan" doc (about 17 weeks):
   - Phase 0, engine rebuild (~2 wks): modules + TypeScript, seeded randomness, every shot replayable from its inputs.
   - Phase 1, real app (~3 wks): Capacitor iPhone app, sign-in, cloud save, TestFlight.
   - Phase 2, matches vs friends (~4 wks): invites, async one-hole turns, push, server turn checker.
   - Phase 3, chat and safety (~2 wks): in-match chat, block/mute/report, account deletion.
   - Phase 4, tournaments (~4 wks): brackets, $0.99 / $9.99 organizer purchases, trophies.
   - Phase 5, launch (~2 wks): store listings, privacy policy, recorded announcer, App Review.
