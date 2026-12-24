// Daily Tour: one seeded run a day (same boss drives, wind and perk offers), first run counts, share card; Google Form feedback.
const { chromium } = require('playwright');
const path = require('path');
const PAGE = 'file://' + path.join(__dirname, 'page.html');

(async () => {
  const br = await chromium.launch();
  const pg = await br.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, deviceScaleFactor: 2 });
  const errs = []; pg.on('pageerror', e => errs.push(e.message));
  const checks = [];
  const check = (name, ok, info = '') => { checks.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${info ? ': ' + info : ''}`); };
  const P = (f, a) => pg.evaluate(f, a);
  await pg.goto(PAGE);
  await P(() => localStorage.setItem('pure-strike-v1', JSON.stringify({ best: {}, seenTut: true, putt: { att: [0, 0, 0], made: [0, 0, 0] }, rounds: [25, 25, 25, 25, 25].map(d => ({ d })) })));
  await pg.reload(); await pg.waitForTimeout(400);
  const n = await P(() => window.__pureStrike.dayNo());
  const card = await pg.$eval('#dtBtn', e => e.innerText.replace(/\s+/g, ' '));
  check('the menu has today\'s Daily Tour', new RegExp(`Daily Tour #${n}`, 'i').test(card) && /first run counts/i.test(card), card);

  const toAim = () => pg.waitForFunction(() => { window.__pureStrike.ldSkip(); const L = window.__pureStrike.ld(); return L && L.mode === 'aim'; }, null, { timeout: 40000, polling: 200 });
  const hit = async (p, nn, nuke) => {
    await toAim();
    if (nuke) await P(() => document.querySelector('#nukeBtn').click());
    const k = (await P(() => window.__pureStrike.ld())).my.length;
    await P(([p, nn]) => window.__pureStrike.strikeP(p, nn), [p, nn]);
    await pg.waitForFunction(k => window.__pureStrike.ld().my.length > k, k, { timeout: 30000 });
  };
  /* one run: beat Benny with a pure nuke, take the first perk, then lose to Kenzie with soft swings */
  const run = async () => {
    await pg.waitForFunction(() => window.__pureStrike.tour() && window.__pureStrike.tour().map, null, { timeout: 10000 });
    const eyebrow = await pg.$eval('#tmEyebrow', e => e.textContent);
    await pg.tap('#tmGo'); await toAim();
    const L = await P(() => window.__pureStrike.ld());
    const out = { eyebrow, their: L.their.map(x => Math.round(x.d * 10) / 10), wind: L.wind };
    await hit(1.03, 0, true);
    await pg.waitForFunction(() => window.__pureStrike.tour().pick, null, { timeout: 15000 });
    out.offer = (await P(() => window.__pureStrike.tour())).offer;
    await pg.tap(`.perk-card[data-perk="${out.offer[0]}"]`); await pg.waitForTimeout(300);
    await pg.tap('#tmGo'); await toAim();
    await P(() => window.__pureStrike.ldOver());
    await hit(0.6, 0, false);
    await pg.waitForFunction(() => window.__pureStrike.ld().done, null, { timeout: 20000 }); await pg.waitForTimeout(1700);
    out.done = await pg.$eval('#ldDone', e => e.innerText.replace(/\s+/g, ' '));
    out.share = await pg.$eval('#ldShare', e => e.hidden ? '' : e.textContent);
    return out;
  };
  await pg.tap('#dtBtn');
  const a = await run();
  check('the counted run is labelled with today\'s number', a.eyebrow === `Daily Tour #${n}`, a.eyebrow);
  const day = (await P(() => window.__pureStrike.tourStore())).days[n];
  check('the first run is saved: out at stage 2 with its perk', day && day.stage === 1 && !day.champ && day.picks.length === 1, JSON.stringify(day));
  check('a share card: day, where you went out, a square per stage', a.share.includes(`Daily Tour #${n}`) && /Round of 16 vs Kenzie/.test(a.share) && a.share.includes('🟩🟥⬜⬜⬜'), a.share.replace(/\n/g, ' / '));
  check('the button under it is a practice run', /practice run/i.test(await pg.$eval('#ldAgain', e => e.textContent)));
  await pg.tap('#ldAgain');
  const b = await run();
  check('a practice run is marked as one', /practice run/i.test(b.eyebrow), b.eyebrow);
  check('the same boss drives for everyone today', JSON.stringify(a.their) === JSON.stringify(b.their), `${a.their.join(', ')} | ${b.their.join(', ')}`);
  check('the same wind and the same perk offer', JSON.stringify(a.wind) === JSON.stringify(b.wind) && a.offer.join() === b.offer.join(), a.offer.join(', '));
  check('practice does not replace the counted run', JSON.stringify((await P(() => window.__pureStrike.tourStore())).days[n]) === JSON.stringify(day) && /counted run reached stage 2/i.test(b.done), b.done.slice(-90));
  await pg.tap('#ldMenu'); await pg.waitForTimeout(300);
  const card2 = await pg.$eval('#dtBtn', e => e.innerText.replace(/\s+/g, ' '));
  check('the menu card shows today\'s result', /out in the Round of 16/i.test(card2) && /tap to share/i.test(card2), card2);
  await pg.tap('#dtBtn'); await pg.waitForTimeout(300);
  check('tapping it again shows the result to share', !(await pg.$eval('#ldDone', e => e.hidden)) && (await pg.$eval('#ldShare', e => e.textContent)).includes('🟩🟥'));
  await pg.tap('#ldMenu'); await pg.waitForTimeout(300);
  /* quitting the counted run mid-way still counts (simulated on a fresh day's store) */
  await P(n => { const s = window.__pureStrike.tourStore(); delete s.days[n]; }, n);
  await pg.tap('#dtBtn'); await pg.waitForTimeout(400); await pg.tap('#tmGo'); await toAim();
  await P(() => { document.querySelector('#pauseBtn').click(); document.querySelector('#pzQuit').click(); });
  await pg.waitForTimeout(300);
  const q = (await P(() => window.__pureStrike.tourStore())).days[n];
  check('quitting the counted run counts as out', q && q.quit && q.stage === 0, JSON.stringify(q));

  /* feedback away from the Claude link: the Google Form, filled in */
  await P(() => window.__pureStrike.fbForm('https://docs.google.com/forms/d/e/FORMID/viewform?usp=sf_link', '123456'));
  await pg.tap('#fbBtn'); await pg.waitForTimeout(200);
  await pg.tap('#fbChips [data-tag="Bug"]'); await pg.fill('#fbText', 'The grid & wind are great');
  await pg.tap('#fbSend'); await pg.waitForTimeout(500);
  const href = await pg.$eval('#fbForm', e => e.hidden ? '' : e.href);
  check('feedback opens the Google Form with the note filled in', await pg.$eval('#fbSend', e => e.hidden) && href.startsWith('https://docs.google.com/forms/d/e/FORMID/viewform?usp=pp_url&entry.123456=') && decodeURIComponent(href).includes('[Bug] The grid & wind are great'), href.slice(0, 120));
  await pg.screenshot({ path: path.join(__dirname, 'feedback-form.png') });
  if (errs.length) { console.log('ERRORS', errs.join('; ')); checks.push(false); }
  await br.close();
  if (checks.includes(false)) process.exit(1);
})();
