/* Speed-mode smoke check: open pages at phone size against the running preview server,
   fail on console errors or "not found", save screenshots to shots/smoke/.
   Usage: node tests/e2e/smoke.ts 4 5     (unit numbers; server on :5050) */
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
const BASE = process.env.BASE || 'http://localhost:5050/';
const units = process.argv.slice(2).map(Number);
mkdirSync('shots/smoke', { recursive: true });
const b = await chromium.launch();
const page = await (await b.newContext({ viewport: { width: 360, height: 740 } })).newPage();
const errs: string[] = [];
page.on('pageerror', (e) => errs.push(e.message));
page.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
let bad = 0;
for (const u of units) {
  const routes = [`#/unit/${u}`, `#/cheat/${u}`, `#/written/${u}`, `#/map/${u}`];
  const mod = await import(`../../src/content/unit${u}.ts`);
  const topics = mod.default.topics;
  routes.push(`#/topic/${topics[0].id}`, `#/topic/${topics[topics.length - 1].id}`);
  const ri = topics.findIndex((t: any) => t.reel);
  if (ri >= 0) routes.push(`#/reel/${u}/${ri}`);
  for (const r of routes) {
    errs.length = 0;
    await page.goto(BASE + r);
    await page.waitForTimeout(900);
    const nf = await page.getByText(/not found|Something went wrong|could not load/i).count();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
    const name = r.replace(/[#/?=]+/g, '_');
    await page.screenshot({ path: `shots/smoke/${name}.png` });
    const problems = [...errs, ...(nf ? ['not-found text'] : []), ...(overflow ? ['horizontal overflow'] : [])];
    if (problems.length) bad++;
    console.log(`${problems.length ? 'FAIL' : 'ok  '} ${r}${problems.length ? '  ' + problems.join(' | ') : ''}`);
  }
}
await b.close();
console.log(bad ? `${bad} page(s) with problems` : 'All pages OK');
process.exit(bad ? 1 : 0);
