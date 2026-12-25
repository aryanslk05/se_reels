/* Writes scripts/reels.json: every reel line (plain text + speaker) for make_audio.py.
   Run: node scripts/export-scripts.ts */
import { readFileSync, writeFileSync } from 'node:fs';
import { parseLine, audioPath } from '../src/content/reelText.ts';
import type { Unit } from '../src/content/types.ts';

const unitsSrc = readFileSync('src/content/units.ts', 'utf8');
const ready = [...unitsSrc.matchAll(/\{ n: (\d), [^\n]*ready: (true|false)/g)].map((m) => Number(m[1]));
// Export every unit whose content file exists (audio can be made before a unit is switched on).
const out: unknown[] = [];
for (const u of ready) {
  let unit: Unit;
  try {
    unit = (await import(`../src/content/unit${u}.ts`)).default;
  } catch {
    continue;
  }
  unit.topics.forEach((t, i) => {
    if (!t.reel?.lines?.length) return; // speed mode: not every topic has a reel
    out.push({
      unit: u,
      reel: i + 1,
      topic: t.id,
      out: 'public/' + audioPath(u, i),
      lines: t.reel.lines.map((l) => ({ s: l.s, words: parseLine(l.t).words })),
    });
  });
}
writeFileSync('scripts/reels.json', JSON.stringify(out, null, 1));
console.log(`Exported ${out.length} reels to scripts/reels.json`);
