/* Prints estimated reel durations: node scripts/dev/durations.ts 1 */
import { estimateTiming } from '../../src/content/reelText.ts';
const u = process.argv[2] || '1';
const unit = (await import(`../../src/content/unit${u}.ts`)).default;
for (const t of unit.topics) {
  const words = t.reel.lines.reduce((n: number, l: { t: string }) => n + l.t.split(/\s+/).length, 0);
  console.log(t.id.padEnd(18), estimateTiming(t.reel.lines).dur.toFixed(1) + 's', words + ' words');
}
