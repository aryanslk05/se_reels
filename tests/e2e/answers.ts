/* Screenshot model-answer diagrams: node tests/e2e/answers.ts u2-q-banking ... (preview server on :5050) */
import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 1280, height: 1600 } })).newPage();
for (const q of process.argv.slice(2)) {
  const [u] = q.match(/u(\d)/)!.slice(1);
  await p.goto(`http://localhost:5050/#/written/${u}?q=${q}`); await p.waitForTimeout(800);
  await p.getByRole('button', { name: /model answer/i }).first().click(); await p.waitForTimeout(500);
  const d = p.locator('.model-answer svg.diagram, svg.diagram').first();
  await d.scrollIntoViewIfNeeded().catch(() => {}); await d.screenshot({ path: `shots/smoke/ans-${q}.png`, timeout: 5000 }).catch((e) => console.log(q, String(e).slice(0, 120)));
}
await b.close();
