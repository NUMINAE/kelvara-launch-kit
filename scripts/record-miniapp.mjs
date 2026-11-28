// Records the real Kelvara Mini App playing through pay -> claim, frame by frame at 60 fps, for the launch ad.
// Time is Playwright's fake clock, and every CSS animation/transition is paused and set to that clock before
// each screenshot, so the app's own motion (pushes, the wallet sheet, spinner, stages, the check) is frame-exact.
// usage: node record-miniapp.mjs <out-dir> <viewport-height>   (run from the kelvara-launch-kit folder)
import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import { resolve } from 'node:path';
import { writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

const OUT = process.argv[2], VH = +process.argv[3] || 715, FPS = 60, DT = 1000 / FPS;
mkdirSync(OUT, { recursive: true });
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: 390, height: VH }, deviceScaleFactor: 2 });
await p.route(/telegram\.org|toncenter|tonviewer/, (r) => r.abort());
await p.addInitScript(() => { try { localStorage.clear(); } catch {} });
await p.clock.install({ time: new Date('2026-12-01T12:00:00Z') });
await p.clock.pauseAt(new Date('2026-12-01T12:00:01Z'));   // time moves only when runFor moves it
await p.goto('file://' + resolve('app/index.html') + '?present=1');
await p.clock.runFor(1200);

// setup, off camera: connect the demo wallet, take test USDT, land back on Home
await p.click('.path .cur button'); await p.clock.runFor(400);
await p.click('[data-act=connect]'); await p.clock.runFor(400);
await p.click('[data-run=faucet]'); await p.clock.runFor(400);
await p.click('#overlay [data-yes]'); await p.clock.runFor(4200);
// (the faucet receipt stays up; the recording starts by tapping its Buy KVRA)

// pin every animation to the fake clock
const sync = () => p.evaluate(() => {
  const now = performance.now();
  for (const a of document.getAnimations()) {
    // a new animation starts at 0 on the fake clock; the app's motion plays at 0.8x so it reads on video
    if (a.__t0 === undefined) { a.__t0 = now; a.pause(); }
    a.currentTime = (now - a.__t0) * 0.8;
  }
});

const taps = {};
const center = async (sel) => { const r = await p.locator(sel).first().boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2]; };
// [ms, what]. A tap presses at ms-140 and releases (clicks) at ms.
const EVENTS = [
  [0, 'click', '#overlay [data-go=buy]'],    // into Buy (the film shows this under Telegram's sheet)
  [2000, 'tap', '[data-paybtn]', 'pay'],
  [3500, 'tap', '#overlay [data-yes]', 'approvePay'],
  [8400, 'tap', '#overlay [data-go=claim]', 'claimNow'],
  [10000, 'tap', '[data-run=claim]', 'claim'],
  [11400, 'tap', '#overlay [data-yes]', 'approveClaim'],
];
const END = 16800;
const queue = [];
for (const [ms, kind, sel, name] of EVENTS) {
  if (kind === 'tap') { queue.push([ms - 140, 'down', sel, name]); queue.push([ms, 'up', sel, name]); }
  else queue.push([ms, 'click', sel]);
}
queue.sort((a, b) => a[0] - b[0]);

const index = [], files = new Map();
let n = Math.round(END / DT), q = 0, pos = null;
for (let k = 0; k <= n; k++) {
  const t = k * DT;
  while (q < queue.length && queue[q][0] <= t) {
    const [ms, kind, sel, name] = queue[q++];
    if (kind === 'click') await p.click(sel);
    else if (kind === 'down') {
      pos = await center(sel);
      taps[name] = { t: ms + 140, x: +(pos[0] / 390).toFixed(4), y: +(pos[1] / VH).toFixed(4) };
      await p.mouse.move(pos[0], pos[1]); await p.mouse.down();
    } else if (kind === 'up') await p.mouse.up();
  }
  await sync();
  // time is frozen and every animation paused, so two shots must match; a compositor glitch won't repeat
  let buf = await p.screenshot({ type: 'jpeg', quality: 92 });
  for (let tries = 0; tries < 4; tries++) {
    const again = await p.screenshot({ type: 'jpeg', quality: 92 });
    if (again.equals(buf)) break;
    buf = again;
  }
  const h = createHash('sha1').update(buf).digest('hex');
  if (!files.has(h)) { const f = `f${String(files.size).padStart(4, '0')}.jpg`; files.set(h, f); writeFileSync(`${OUT}/${f}`, buf); }
  index.push(files.get(h));
  if (k < n) await p.clock.runFor(DT);
}
writeFileSync(`${OUT}/rec.json`, JSON.stringify({ fps: FPS, width: 780, height: VH * 2, taps, frames: index }));
console.log(`${index.length} frames, ${files.size} unique ->`, OUT, taps);
await b.close();
