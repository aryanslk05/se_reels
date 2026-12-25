/* End-to-end checks + screenshots with Playwright.
   Run: npm run build && node tests/e2e/run.ts
   Screenshots go to shots/<viewport>/<name>.png */
import { chromium, type Browser, type Page } from 'playwright';
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';

const PORT = 4179;
const BASE = `http://localhost:${PORT}/`;
const VIEWPORTS = [
  { name: '360x740', width: 360, height: 740, mobile: true },
  { name: '390x844', width: 390, height: 844, mobile: true },
  { name: '1280x800', width: 1280, height: 800, mobile: false },
];
const ONLY = process.argv.includes('--quick') ? VIEWPORTS.slice(0, 1) : VIEWPORTS;

const failures: string[] = [];
const fail = (m: string) => {
  failures.push(m);
  console.log('  FAIL ' + m);
};
const ok = (m: string) => console.log('  ok   ' + m);

const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'pipe' });
await new Promise<void>((res, rej) => {
  const t = setTimeout(() => rej(new Error('preview did not start')), 20000);
  server.stdout.on('data', (d) => {
    if (String(d).includes(String(PORT))) {
      clearTimeout(t);
      res();
    }
  });
});

function watch(page: Page, label: string) {
  page.on('console', (m) => {
    if (m.type() === 'error') fail(`${label}: console error: ${m.text()}`);
  });
  page.on('pageerror', (e) => fail(`${label}: page error: ${e.message}`));
  page.on('requestfailed', (r) => {
    const u = r.url();
    if (!u.includes('/audio/') || !r.failure()?.errorText.includes('ABORTED')) fail(`${label}: request failed ${u} ${r.failure()?.errorText}`);
  });
  page.on('response', (r) => {
    if (r.status() >= 400) fail(`${label}: HTTP ${r.status()} ${r.url()}`);
  });
}

async function shot(page: Page, vp: string, name: string) {
  mkdirSync(`shots/${vp}`, { recursive: true });
  await page.screenshot({ path: `shots/${vp}/${name}.png`, fullPage: false });
}

async function go(page: Page, hash: string) {
  await page.goto(BASE + hash);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(350);
}

const SCREENS: [string, string][] = [
  ['home', '#/'],
  ['unit1', '#/unit/1'],
  ['topic-models', '#/topic/u1-models'],
  ['reels-hub', '#/reels'],
  ['maps', '#/maps'],
  ['map-u1', '#/map/1'],
  ['map-all', '#/map/all'],
  ['practice', '#/practice'],
  ['quiz-u1', '#/quiz/1'],
  ['cards', '#/cards/all'],
  ['written-list', '#/written/1'],
  ['written-one', '#/written/1?q=u1-q-define-se'],
  ['mock-cie', '#/mock/cie'],
  ['cheat-hub', '#/cheat'],
  ['cheat-u1', '#/cheat/1'],
  ['search', '#/search'],
  ['settings', '#/settings'],
];

async function screens(b: Browser) {
  for (const vp of ONLY) {
    console.log(`\n[${vp.name}] screens`);
    const ctx = await b.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.mobile, hasTouch: vp.mobile, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    watch(page, vp.name);
    for (const [name, hash] of SCREENS) {
      await go(page, hash);
      // horizontal overflow = something is cut off or too wide
      const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (over > 1) fail(`${vp.name} ${name}: page is ${over}px wider than the screen`);
      if (await page.getByText('Page not found').count()) fail(`${vp.name} ${name}: not found`);
      await shot(page, vp.name, name);
    }
    // interactions worth a picture
    await go(page, '#/');
    await page.getByRole('button', { name: '1 hour' }).click();
    await page.waitForTimeout(200);
    await shot(page, vp.name, 'home-plan');
    await page.getByRole('button', { name: /Light mode|Dark mode/ }).first().click();
    await page.waitForTimeout(200);
    await shot(page, vp.name, 'home-light');
    await go(page, '#/cheat/1');
    await shot(page, vp.name, 'cheat-u1-light');
    await page.getByRole('button', { name: /Dark mode|Light mode/ }).count();
    await go(page, '#/');
    await page.getByRole('button', { name: 'Dark mode' }).click();

    await go(page, '#/quiz/1');
    await page.locator('.opt').first().click();
    await page.waitForTimeout(300);
    await shot(page, vp.name, 'quiz-answered');
    await go(page, '#/cards/all');
    await page.locator('.flash').click();
    await shot(page, vp.name, 'cards-flipped');
    await go(page, '#/written/1?q=u1-q-define-se');
    await page.getByRole('button', { name: /Show model answer/ }).click();
    await page.waitForTimeout(200);
    await shot(page, vp.name, 'written-answer');
    await go(page, '#/map/1');
    await page.getByRole('button', { name: 'Open all' }).click();
    await page.waitForTimeout(400);
    await shot(page, vp.name, 'map-u1-open');
    await page.getByRole('button', { name: 'Recall' }).click();
    await shot(page, vp.name, 'map-u1-recall');
    await go(page, '#/search');
    await page.getByRole('searchbox').fill('scrum master');
    await page.waitForTimeout(200);
    await shot(page, vp.name, 'search-results');
    await go(page, '#/topic/u1-plan-agile');
    await page.getByRole('button', { name: 'Model answer' }).first().click();
    await page.waitForTimeout(200);
    await page.locator('.q-answer').scrollIntoViewIfNeeded();
    await shot(page, vp.name, 'topic-answer');
    await ctx.close();
  }
}

const voiceState = (page: Page) =>
  page.evaluate(() => {
    const a = (window as unknown as { __seVoice?: HTMLAudioElement }).__seVoice;
    return { exists: !!a, paused: a ? a.paused : true, src: a?.currentSrc || '', t: a?.currentTime || 0, muted: a?.muted, speaking: 'speechSynthesis' in window && speechSynthesis.speaking };
  });

async function swipe(page: Page, dir: 'up' | 'down', vp: { width: number; height: number }) {
  // aim at the reel frame: on desktop the middle of the window is the gap beside the phone frame
  const f = await page.locator('.reel-frame').boundingBox();
  const x = f ? f.x + f.width / 2 : vp.width / 2;
  const y0 = vp.height * (dir === 'up' ? 0.55 : 0.3);
  const y1 = vp.height * (dir === 'up' ? 0.2 : 0.65);
  await page.mouse.move(x, y0);
  await page.mouse.down();
  for (let i = 1; i <= 6; i++) await page.mouse.move(x, y0 + ((y1 - y0) * i) / 6);
  await page.mouse.up();
}

async function reels(b: Browser) {
  for (const vp of ONLY) {
    console.log(`\n[${vp.name}] reels`);
    const ctx = await b.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    watch(page, vp.name + ' reel');
    // Start from Home: a tap unlocks audio, like a real user.
    await go(page, '#/unit/1');
    await page.getByRole('link', { name: /Play reels|Continue reels/ }).click();
    await page.waitForTimeout(1500);
    let tap = page.getByRole('button', { name: /Tap to play/ });
    if (await tap.count()) await tap.click();
    await page.waitForTimeout(2500);
    let v = await voiceState(page);
    if (v.src.includes('r01.mp3') && !v.paused && v.t > 0.5) ok('reel 1 plays generated audio');
    else fail(`reel 1 not playing audio: ${JSON.stringify(v)}`);
    const cap = await page.locator('.cap .w.now').count();
    if (cap === 1) ok('caption highlights the current word');
    else fail(`caption current word count = ${cap}`);
    await shot(page, vp.name, 'reel-1-playing');
    await page.waitForTimeout(5000);
    await shot(page, vp.name, 'reel-1-later');
    // caption must not overlap scene or characters
    const boxes = await page.evaluate(() => {
      const r = (s: string) => document.querySelector('.slide:not(.poster) ' + s)?.getBoundingClientRect();
      return { scene: r('.reel-scene'), cap: r('.reel-cap'), chars: r('.reel-chars') };
    });
    if (boxes.scene && boxes.cap && boxes.chars && boxes.cap.top >= boxes.scene.bottom - 1 && boxes.cap.bottom <= boxes.chars.top + 1) ok('captions sit between scene and faces');
    else fail('caption band overlaps: ' + JSON.stringify(boxes));
    // tap to pause
    await page.mouse.click((boxes.scene!.left + boxes.scene!.right) / 2, (boxes.scene!.top + boxes.scene!.bottom) / 2);
    await page.waitForTimeout(600);
    v = await voiceState(page);
    if (v.paused) ok('tap pauses');
    else fail('tap did not pause');
    await page.mouse.click((boxes.scene!.left + boxes.scene!.right) / 2, (boxes.scene!.top + boxes.scene!.bottom) / 2);
    await page.waitForTimeout(600);
    v = await voiceState(page);
    if (!v.paused) ok('tap resumes');
    else fail('tap did not resume');
    // sound off: captions keep going
    await page.getByRole('button', { name: 'Voice' }).click();
    await page.waitForTimeout(800);
    v = await voiceState(page);
    const w1 = await page.locator('.cap').textContent();
    await page.waitForTimeout(1500);
    const w2 = await page.locator('.cap').textContent();
    if (v.muted && w1 !== null) ok('sound off mutes; captions still shown');
    else fail('sound off failed ' + JSON.stringify(v));
    if (w1 === w2) console.log('  note captions did not change in 1.5 s (pause between lines?)');
    await page.getByRole('button', { name: 'Voice' }).click();
    // swipe to next and back
    await swipe(page, 'up', vp);
    await page.waitForTimeout(900);
    if (page.url().includes('/reel/1/1')) ok('swipe up → next reel');
    else fail('swipe up did not move: ' + page.url());
    await shot(page, vp.name, 'reel-2');
    await swipe(page, 'down', vp);
    await page.waitForTimeout(900);
    if (page.url().includes('/reel/1/0')) ok('swipe down → previous reel');
    else fail('swipe down did not move: ' + page.url());
    // quick swiping: never two voices
    for (let i = 0; i < 5; i++) {
      await swipe(page, 'up', vp);
      await page.waitForTimeout(120);
    }
    await page.waitForTimeout(1200);
    v = await voiceState(page);
    const players = await page.evaluate(() => document.querySelectorAll('audio').length);
    if (!(v.speaking && !v.paused) && players === 0) ok(`quick swipes: one voice only (now ${page.url().split('#')[1]})`);
    else fail(`two voices? ${JSON.stringify(v)} audio tags=${players}`);
    // double tap saves
    await page.mouse.dblclick((boxes.scene!.left + boxes.scene!.right) / 2, (boxes.scene!.top + boxes.scene!.bottom) / 2);
    await page.waitForTimeout(500);
    const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('se-reels') || '{}').saved?.length || 0);
    if (saved > 0) ok('double tap saves the reel');
    else fail('double tap did not save');
    // seek to the end → quick question → exam points
    await page.evaluate(() => {
      const s = document.querySelector('.slide:not(.poster) .seek input') as HTMLInputElement;
      s.value = String(Number(s.max) - 0.3);
      s.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await page.waitForTimeout(2500);
    if (await page.locator('.reel-end').count()) ok('end card appears after the reel');
    else fail('no end card after seeking to the end');
    await shot(page, vp.name, 'reel-quiz');
    if (await page.locator('.reel-end .opt').count()) {
      await page.locator('.reel-end .opt').first().click();
      await page.getByRole('button', { name: /Write this in exam/ }).click();
      await page.waitForTimeout(300);
      await shot(page, vp.name, 'reel-points');
    }
    // refresh in the middle → tap to play
    await go(page, '#/reel/1/3');
    await page.waitForTimeout(2500);
    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(800);
    tap = page.getByRole('button', { name: /Tap to play/ });
    if (await tap.count()) ok('refresh shows "Tap to play"');
    else fail('refresh: no tap-to-play overlay');
    await shot(page, vp.name, 'reel-refresh');
    await tap.click();
    await page.waitForTimeout(3000);
    await shot(page, vp.name, 'reel-4-fallback');
    // going back leaves the reel
    await page.getByRole('button', { name: 'Close reels' }).click();
    await page.waitForTimeout(500);
    if (!page.url().includes('/reel/')) ok('close leaves the reel');
    else fail('close did not leave');
    v = await voiceState(page);
    if (v.paused) ok('audio stops after leaving');
    else fail('audio still playing after leaving');
    await ctx.close();
  }
}

async function robustness(b: Browser) {
  console.log('\n[robustness]');
  // offline after first visit
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await go(page, '#/');
  const swOk = await page.evaluate(() => Promise.race([navigator.serviceWorker.ready.then(() => true), new Promise<boolean>((r) => setTimeout(() => r(false), 8000))]));
  if (swOk) ok('service worker active');
  else fail('service worker did not activate');
  await page.reload();
  await page.waitForTimeout(800);
  await go(page, '#/unit/1');
  await page.waitForTimeout(1500);
  await ctx.setOffline(true);
  await page.goto(BASE + '#/topic/u1-xp');
  await page.waitForTimeout(1500);
  if (await page.getByText('Exam points').count()) ok('works offline after first visit');
  else fail('offline: topic page did not load');
  await page.goto(BASE + '#/reel/1/0');
  const t = page.getByRole('button', { name: /Tap to play/ });
  await t.waitFor({ timeout: 5000 }).catch(() => {});
  if (await t.count()) await t.click();
  await page.waitForTimeout(2500);
  const v = await voiceState(page);
  if (!v.paused && v.src.includes('r01')) ok('unit audio cached on open: plays offline');
  else fail('offline audio: ' + JSON.stringify(v));
  await ctx.close();

  // storage blocked
  const c2 = await b.newContext({ viewport: { width: 360, height: 740 } });
  await c2.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('blocked', 'SecurityError');
      },
    });
  });
  const p2 = await c2.newPage();
  const errs: string[] = [];
  p2.on('pageerror', (e) => errs.push(e.message));
  await go(p2, '#/');
  await go(p2, '#/quiz/1');
  await p2.locator('.opt').first().click();
  if (!errs.length && (await p2.locator('.callout').count())) ok('storage blocked: app still works');
  else fail('storage blocked: ' + errs.join('; '));
  await c2.close();

  // broken links: every in-app link on main screens must resolve
  const c3 = await b.newContext({ viewport: { width: 1280, height: 800 } });
  const p3 = await c3.newPage();
  const seen = new Set<string>();
  for (const [, hash] of SCREENS) {
    await go(p3, hash);
    for (const h of await p3.$$eval('a[href^="#"]', (as) => as.map((a) => a.getAttribute('href')!))) seen.add(h);
  }
  let bad = 0;
  for (const h of seen) {
    if (h.startsWith('#/reel/')) continue; // reels checked above
    await p3.goto(BASE + h);
    await p3.waitForTimeout(250);
    if (await p3.getByText(/Page not found|Topic not found|Map not found/).count()) {
      bad++;
      fail('broken link ' + h);
    }
  }
  if (!bad) ok(`${seen.size} in-app links resolve`);
  await c3.close();
}

const b = await chromium.launch({ args: ['--autoplay-policy=user-gesture-required'] });
try {
  if (!process.argv.includes('--reels-only')) await screens(b);
  await reels(b);
  if (!process.argv.includes('--reels-only')) await robustness(b);
} catch (e) {
  fail('crashed: ' + (e as Error).stack);
} finally {
  await b.close();
  server.kill();
}
console.log(failures.length ? `\n${failures.length} problem(s).` : '\nAll checks passed.');
process.exit(failures.length ? 1 : 0);
