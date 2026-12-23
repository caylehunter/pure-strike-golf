// Long Drive Tour: five long drive bosses in a row, walk-off wins, perks that stack, one loss ends the run, trails.
const { chromium } = require('playwright');
const path = require('path');
const PAGE = 'file://' + path.join(__dirname, 'page.html');

(async () => {
  const br = await chromium.launch();
  const pg = await br.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, deviceScaleFactor: 2 });
  const errs = []; pg.on('pageerror', e => errs.push(e.message));
  const checks = [];
  const check = (name, ok, info = '') => { checks.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${info ? ': ' + info : ''}`); };
  const shot = name => pg.screenshot({ path: path.join(__dirname, name) });
  const P = (f, a) => pg.evaluate(f, a);
  await pg.goto(PAGE);
  // a newer player: black tees not unlocked, but the tour hands them the nuke
  await P(() => localStorage.setItem('pure-strike-v1', JSON.stringify({ best: {}, seenTut: true, putt: { att: [0, 0, 0], made: [0, 0, 0] }, rounds: [25, 25, 25, 25, 25].map(d => ({ d })) })));
  await pg.reload(); await pg.waitForTimeout(400);

  const marks = [282, 436, 468, 492, 520], sm = [];
  for (let i = 0; i < 5; i++) sm.push(await P(i => window.__pureStrike.ldSample(i, 3000), i));
  check('each boss hits about their mark, and about one in five leaves the grid', sm.every((x, i) => Math.abs(x.mean - marks[i]) < 4 && x.out > 0.12 && x.out < 0.3), sm.map(x => `${Math.round(x.mean)} (${Math.round(x.out * 100)}% out)`).join(', '));

  check('menu has the Long Drive Tour', /long drive tour/i.test(await pg.$eval('#ldBtn', e => e.innerText)));
  await pg.tap('#ldBtn'); await pg.waitForTimeout(500);
  let T = await P(() => window.__pureStrike.tour());
  const nodes = await pg.$$eval('.tm-node', n => n.map(x => x.className));
  check('the tour map: five stops, Benny up first, no perks yet', T.map && T.stage === 0 && nodes.length === 5 && /now/.test(nodes[0]) && /next/.test(nodes[4]) && /Benny/.test(await pg.$eval('#tmName', e => e.textContent)), nodes.join(' | '));
  await shot('tour-map.png');

  const toAim = () => pg.waitForFunction(() => { window.__pureStrike.ldSkip(); const L = window.__pureStrike.ld(); return L && L.mode === 'aim'; }, null, { timeout: 40000, polling: 200 });
  const hit = async (p, n, nuke) => {
    await toAim();
    await P(() => window.__pureStrike.calm());
    if (nuke) await P(() => document.querySelector('#nukeBtn').click());
    const k = (await P(() => window.__pureStrike.ld())).my.length;
    await P(([p, n]) => window.__pureStrike.strikeP(p, n), [p, n]);
    await pg.waitForFunction(k => window.__pureStrike.ld().my.length > k, k, { timeout: 30000 });
    return (await P(() => window.__pureStrike.ld())).my[k];
  };
  await pg.tap('#tmGo'); await pg.waitForTimeout(3300);
  let L = await P(() => window.__pureStrike.ld());
  check('Benny tees off first in the Qualifier on a 64-yard grid', L && L.hole === 'The Grid' && L.mode === 'opp' && /QUALIFIER VS BENNY/.test(L.bar) && L.gw === 32, L && L.bar.replace(/\n/g, ' / '));
  await toAim(); L = await P(() => window.__pureStrike.ld());
  check('three balls set the mark; the nuke is on even without black tees', L.their.length === 3 && L.canNuke && /ball 1 of 6/.test(L.bar), L.bar.replace(/\n/g, ' / '));
  const wild = await hit(1.03, 0.2, true);
  check('a wild nuke flies out of the grid and does not count', !wild.in, `${Math.round(wild.d)} yds`);
  const bomb = await hit(1.03, 0, true);
  check('a pure nuke beats Benny: walk-off', bomb.in && bomb.d > L.tb, `${Math.round(bomb.d)} vs ${Math.round(L.tb)}`);
  await pg.waitForFunction(() => window.__pureStrike.tour().pick, null, { timeout: 15000 }); await pg.waitForTimeout(700);
  T = await P(() => window.__pureStrike.tour());
  check('then pick 1 of 3 different perks', T.offer.length === 3 && new Set(T.offer).size === 3 && (await pg.$$('.perk-card')).length === 3, T.offer.join(', '));
  await shot('tour-perks.png');
  check('a drive past 450 unlocks a ball trail', (await P(() => window.__pureStrike.tourStore())).longest > 450);
  await pg.tap(`.perk-card[data-perk="${T.offer[0]}"]`); await pg.waitForTimeout(400);
  T = await P(() => window.__pureStrike.tour());
  check('the perk is kept and the map moves on to Kenzie', T.stage === 1 && T.perks[T.picks[0]] === 1 && T.map && /Kenzie/.test(await pg.$eval('#tmName', e => e.textContent)) && (await pg.$$('.tm-node.beat')).length === 1, JSON.stringify(T.perks));

  // perk effects
  await P(() => window.__pureStrike.tourSet(1, { sleeve: 1, hot: 1, tail: 1, lucky: 2 }));
  await pg.tap('#tmGo'); await toAim(); L = await P(() => window.__pureStrike.ld());
  check('Extra Sleeve: 8 balls; Hot Start: locked in; Tailwind: 8 mph at your back; Lucky Kick: 2 kicks', L.mine === 8 && L.streak >= 4 && Math.abs(L.wind.y - 8) < 0.01 && L.kicks === 2, JSON.stringify({ mine: L.mine, streak: L.streak, wind: L.wind, kicks: L.kicks }));
  await P(() => window.__pureStrike.ldOver());
  await hit(0.6, 0, false);
  await pg.waitForFunction(() => window.__pureStrike.ld().done, null, { timeout: 20000 }); await pg.waitForTimeout(300);
  const over = await pg.$eval('#ldDone', e => e.innerText.replace(/\s+/g, ' '));
  check('one loss ends the run, with Run it back', /ends your run/i.test(over) && /run it back/i.test(over) && /stage 2 of 5/i.test(over), over.slice(0, 160));
  await shot('tour-over.png');
  await pg.tap('#ldAgain'); await pg.waitForTimeout(400);
  T = await P(() => window.__pureStrike.tour());
  check('Run it back starts a fresh run at Benny with no perks', T && T.stage === 0 && Object.keys(T.perks).length === 0 && T.map);

  // distance perks: a plain pure nuke against the Final, then the same swing with Big Stick x3, Hot Start, Firm Fairways
  const pureAt = async perks => { await P(p => { window.__pureStrike.tourSet(4, p); document.querySelector('#tmGo').click(); }, perks); return hit(1.03, 0, true); };
  const plain = await pureAt({});
  await P(() => { document.querySelector('#pauseBtn').click(); document.querySelector('#pzQuit').click(); });
  await pg.waitForTimeout(200);
  await P(() => document.querySelector('#ldBtn').click());
  await pg.waitForTimeout(300);
  const big = await pureAt({ stick: 3, hot: 1, roll: 1 });
  check('Big Stick, Hot Start and Firm Fairways add 60+ yards to a pure nuke', big.d - plain.d > 60, `${Math.round(plain.d)} → ${Math.round(big.d)}`);
  await pg.waitForFunction(() => window.__pureStrike.ld().done, null, { timeout: 20000 }); await pg.waitForTimeout(400);
  const ch = await pg.$eval('#ldDone', e => e.innerText.replace(/\s+/g, ' '));
  check('beating Atlas in the Final: tour champion', /TOUR CHAMPION/.test(ch) && (await P(() => window.__pureStrike.tourStore())).champs === 1, ch.slice(0, 120));
  await shot('tour-champ.png');
  await pg.tap('#ldMenu'); await pg.waitForTimeout(300);
  check('the menu card shows the title and longest drive', /champion ×1/i.test(await pg.$eval('#ldInfo', e => e.textContent)), await pg.$eval('#ldInfo', e => e.textContent));
  check('the tour is closed after the menu', (await P(() => window.__pureStrike.ld())) === null && (await P(() => window.__pureStrike.tour())) === null);
  await pg.tap('#soloBtn'); await pg.waitForTimeout(100); await pg.tap('#soloSetup [data-tee="blue"]'); await pg.waitForTimeout(500);
  check('a round after it plays the real hole 1', (await pg.$eval('#holeVal', e => e.textContent)).startsWith('Par 3'), await pg.$eval('#holeVal', e => e.textContent));
  if (errs.length) { console.log('ERRORS', errs.join('; ')); checks.push(false); }
  await br.close();
  if (checks.includes(false)) process.exit(1);
})();
