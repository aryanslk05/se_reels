/* Fails the build if any syllabus topic or any content field is missing or malformed.
   Run: node scripts/validate.ts   (Node 24 runs TypeScript directly) */
import { existsSync, readFileSync } from 'node:fs';
import { SYLLABUS, CIE_REQUIRED } from '../src/content/syllabus.ts';
import { parseLine, estimateTiming, timingMatches, audioPath, type ReelTiming } from '../src/content/reelText.ts';
import type { Diagram, ExamQuestion, Topic, Unit } from '../src/content/types.ts';

// Which units are marked ready in src/content/units.ts (read as text: that file uses Vite dynamic imports)
const unitsSrc = readFileSync('src/content/units.ts', 'utf8');
const readyMarked = [...unitsSrc.matchAll(/\{ n: (\d), [^\n]*ready: (true|false)/g)].filter((m) => m[2] === 'true').map((m) => Number(m[1]));
// `--unit N` checks one unit even if it is not marked ready yet
const argU = process.argv.indexOf('--unit');
const ready = argU > 0 ? [Number(process.argv[argU + 1])] : readyMarked;
// Unit 1 is the full format. Units 2-5 use speed mode: reels on 6-8 key topics, quiz/cards optional.
const lite = (u: number) => u !== 1;

const errors: string[] = [];
const warns: string[] = [];
const err = (where: string, msg: string) => errors.push(`${where}: ${msg}`);
const nonEmpty = (v: unknown) => typeof v === 'string' && v.trim().length > 0;

function checkDiagram(where: string, d: Diagram | undefined) {
  if (!d) return err(where, 'missing diagram');
  if (!nonEmpty(d.title)) err(where, 'diagram title missing');
  if (!d.items?.length) err(where, 'diagram has no items');
  if (!d.steps?.length) err(where, 'diagram has no "how to draw" steps');
  const maxStep = Math.max(...d.items.map((i) => i.s));
  if (maxStep !== d.steps.length) err(where, `diagram uses ${maxStep} steps but explains ${d.steps.length}`);
  for (let s = 1; s <= d.steps.length; s++) if (!d.items.some((i) => i.s === s)) err(where, `diagram step ${s} draws nothing`);
  for (const i of d.items) {
    const pts: [number, number][] =
      i.k === 'arrow' ? [i.from, i.to, ...(i.via || [])] : i.k === 'lifeline' ? [[i.x, i.y1], [i.x, i.y2]] : i.k === 'loop' ? [[i.cx, i.cy]] : [[i.x, i.y]];
    if ('w' in i) pts.push([i.x + i.w, i.y + i.h]);
    if ((i.k === 'box' || i.k === 'oval') && i.label) {
      // 13 px text is about 6.2 px per character (measured); keep labels inside their shape
      const lines = i.label.split('\n');
      const flat = i.label.replace(/\n/g, ' ');
      const need = Math.max(...lines.map((l) => l.length)) * 6.2 + (i.k === 'oval' ? 20 : 6);
      if (need > i.w + 4) err(where, `label "${flat}" is too wide for its ${i.w}px ${i.k} (needs ~${Math.ceil(need)}px; widen it or split it with \n)`);
      if (lines.length * 15 + 6 > i.h + 2) err(where, `label "${flat}" has ${lines.length} lines; the ${i.k} needs height >= ${lines.length * 15 + 6}`);
    }
    for (const [x, y] of pts) if (x < 0 || y < 0 || x > d.w || y > d.h) err(where, `diagram item "${'label' in i ? i.label : i.k}" goes outside ${d.w}x${d.h}`);
  }
}

function checkQuestion(where: string, q: ExamQuestion, ids: Set<string>) {
  if (!nonEmpty(q.id) || ids.has(q.id)) err(where, `bad or duplicate question id "${q.id}"`);
  ids.add(q.id);
  if (!nonEmpty(q.q)) err(where, 'question text missing');
  if (!(q.marks > 0)) err(where, 'marks missing');
  if (!['cie', 'likely', 'read'].includes(q.tag)) err(where, 'bad tag');
  if (q.tag === 'cie' && !nonEmpty(q.paper)) err(where, 'CIE question needs paper');
  if (q.tag !== 'cie' && q.paper) err(where, 'only CIE questions may name a paper');
  const a = q.answer;
  if (!a) return err(where, 'model answer missing');
  if (!nonEmpty(a.definition)) err(where, 'answer definition missing');
  if (!nonEmpty(a.example)) err(where, 'answer example missing');
  if (!nonEmpty(a.conclusion)) err(where, 'answer conclusion missing');
  for (const p of a.points || []) if (!nonEmpty(p.k) || !nonEmpty(p.t)) err(where, 'empty answer point');
  const n = a.points?.length || 0;
  // Match length to marks (brief, section 7)
  if (q.marks <= 4 && (n < 3 || n > 5)) err(where, `${q.marks} marks needs 3–5 points, has ${n}`);
  if (q.marks >= 5 && q.marks <= 6 && (n < 4 || n > 6)) err(where, `${q.marks} marks needs 4–6 points, has ${n}`);
  if (q.marks >= 7 && q.marks <= 9) {
    if (n < 6 || n > 8) err(where, `${q.marks} marks needs 6–7 points, has ${n}`);
    if (!a.diagram && !a.table) err(where, `${q.marks} marks needs a diagram or table`);
  }
  if (q.marks >= 10 && (!a.pros?.length || !a.cons?.length || !nonEmpty(a.when))) err(where, '10 marks needs pros, cons and when to use');
  if (a.diagram) checkDiagram(where + ' answer', a.diagram);
  if (a.table) {
    if (!a.table.head.length || !a.table.rows.length) err(where, 'empty table');
    for (const r of a.table.rows) if (r.length !== a.table.head.length) err(where, 'table row length mismatch');
  }
  if (!q.marking?.length || q.marking.some((m) => !nonEmpty(m))) err(where, 'marking points missing');
}

function checkTopic(u: number, t: Topic, idx: number, ids: Set<string>, scenesSrc: string) {
  const w = `U${u} ${t.id || '#' + idx}`;
  for (const f of ['id', 'syllabus', 'title', 'idea', 'trick', 'mistake'] as const) if (!nonEmpty(t[f])) err(w, `field "${f}" missing`);
  if (!t.id.startsWith(`u${u}-`)) err(w, `id must start with u${u}-`);
  if (![1, 2, 3].includes(t.importance)) err(w, 'importance must be 1, 2 or 3');
  // reel
  if (!t.reel?.lines?.length) {
    if (!lite(u)) err(w, 'reel script missing');
  } else {
    if (!nonEmpty(t.reel.recap)) err(w, 'reel recap missing');
    if (!nonEmpty(t.reel.scene)) err(w, 'reel scene missing');
    else if (t.reel.scene !== 'diagram' && !new RegExp(`\\b${t.reel.scene}\\s*:`).test(scenesSrc)) err(w, `scene "${t.reel.scene}" not found in src/reel/scenes/u${u}.tsx`);
    let last = 0;
    let hasT = false;
    let hasC = false;
    for (const l of t.reel.lines) {
      if (l.s === 'T') hasT = true;
      if (l.s === 'C') hasC = true;
      const p = parseLine(l.t);
      if (!p.words.length) err(w, 'empty reel line');
      if (p.words.length > 30) err(w, `reel line too long (${p.words.length} words): "${p.plain.slice(0, 40)}…"`);
      for (const c of p.cues) {
        if (c.step !== last + 1) err(w, `step cue [${c.step}] out of order (after ${last})`);
        last = c.step;
      }
    }
    if (!hasT || !hasC) err(w, 'reel needs both Toasty and Chai Sir');
    const minSteps = t.reel.scene === 'diagram' ? Math.min(3, t.diagram?.steps.length || 3) : 5;
    if (last < minSteps) err(w, `reel has only ${last} scene steps; the picture must change every 2–3 s`);
    if (t.reel.scene === 'diagram' && t.diagram && last > t.diagram.steps.length) err(w, `reel cues go to step ${last} but the diagram has ${t.diagram.steps.length} steps`);
    // duration: real audio if it exists and matches, else estimate
    const jsonPath = `public/${audioPath(u, idx)}.json`;
    let dur = estimateTiming(t.reel.lines).dur;
    let real = false;
    if (existsSync(jsonPath)) {
      const timing = JSON.parse(readFileSync(jsonPath, 'utf8')) as ReelTiming;
      if (timingMatches(timing, t.reel.lines)) {
        dur = timing.dur;
        real = true;
      } else warns.push(`${w}: audio is stale (script changed). Run npm run audio.`);
    } else warns.push(`${w}: no audio yet (uses browser voice fallback)`);
    const [lo, hi] = lite(u) ? [28, real ? 50 : 44] : [35, 60];
    if (dur < lo || dur > hi) err(w, `reel is ${dur.toFixed(1)} s (${real ? 'real audio' : 'estimate'}); must be ${lo}–${hi} s`);
  }
  if (!t.points?.length || t.points.length < 4) err(w, 'needs at least 4 exam points');
  for (const p of t.points || []) if (!nonEmpty(p.k) || !nonEmpty(p.t)) err(w, 'empty exam point');
  checkDiagram(w, t.diagram);
  if (t.quiz?.length !== 3 && !(lite(u) && t.quiz?.length === 0)) err(w, 'needs exactly 3 quiz questions');
  for (const q of t.quiz || []) {
    if (!nonEmpty(q.q) || !nonEmpty(q.why)) err(w, 'quiz question or explanation missing');
    if (q.options.length < 3 || q.options.length > 4) err(w, 'quiz needs 3–4 options');
    if (!(q.a >= 0 && q.a < q.options.length)) err(w, `quiz answer index out of range: "${q.q}"`);
    if (new Set(q.options).size !== q.options.length) err(w, 'duplicate quiz options');
  }
  if (t.cards?.length !== 3 && !(lite(u) && t.cards?.length === 0)) err(w, 'needs exactly 3 flashcards');
  for (const c of t.cards || []) if (!nonEmpty(c.front) || !nonEmpty(c.back)) err(w, 'empty flashcard');
  if (!t.questions?.length && !lite(u)) err(w, 'needs at least one exam question');
  for (const q of t.questions || []) checkQuestion(`${w} ${q.id}`, q, ids);
}

const ids = new Set<string>();
for (const u of ready) {
  const file = `src/content/unit${u}.ts`;
  if (!existsSync(file)) {
    err(`Unit ${u}`, `marked ready but ${file} does not exist`);
    continue;
  }
  const scenesFile = `src/reel/scenes/u${u}.tsx`;
  const scenesSrc = existsSync(scenesFile) ? readFileSync(scenesFile, 'utf8') : '';
  if (!scenesSrc && !lite(u)) err(`Unit ${u}`, `${scenesFile} missing`);
  const unit = (await import('../' + file)).default as Unit;
  const want = SYLLABUS[u];
  const got = unit.topics.map((t) => t.syllabus);
  want.forEach((s, i) => {
    if (got[i] !== s) err(`Unit ${u}`, `syllabus topic ${i + 1} should be "${s}" but is "${got[i] ?? 'MISSING'}"`);
  });
  if (got.length !== want.length) err(`Unit ${u}`, `has ${got.length} topics, syllabus has ${want.length}`);
  const reels = unit.topics.filter((t) => t.reel?.lines?.length).length;
  if (!lite(u) && (reels < 8 || reels > 15)) err(`Unit ${u}`, 'must have 8–15 reels');
  if (lite(u) && reels > 0 && (reels < 6 || reels > 8)) warns.push(`Unit ${u}: has ${reels} reels; aim for 6–8`);
  if (lite(u)) {
    const likely = unit.topics.flatMap((t) => t.questions).filter((q) => q.tag === 'likely').length;
    if (likely < 5) err(`Unit ${u}`, `needs at least 5 "likely" questions with model answers, has ${likely}`);
  }
  const topicIds = new Set<string>();
  unit.topics.forEach((t, i) => {
    if (topicIds.has(t.id)) err(`Unit ${u}`, `duplicate topic id ${t.id}`);
    topicIds.add(t.id);
    checkTopic(u, t, i, ids, scenesSrc);
  });
  for (const c of CIE_REQUIRED.filter((c) => c.unit === u)) {
    const hit = unit.topics.flatMap((t) => t.questions).find((q) => q.q.toLowerCase().includes(c.key.toLowerCase()));
    if (!hit) err(`Unit ${u}`, `CIE question "${c.key}" is missing`);
    else {
      if (hit.tag !== 'cie') err(`Unit ${u}`, `"${c.key}" must be tagged cie`);
      if (hit.paper !== c.paper) err(`Unit ${u}`, `"${c.key}" paper should be ${c.paper}`);
      if (hit.marks !== c.marks) err(`Unit ${u}`, `"${c.key}" should be ${c.marks} marks`);
    }
  }
}

if (!ready.length) err('units', 'no unit is marked ready');
for (const w of warns) console.warn('warn  ' + w);
if (errors.length) {
  for (const e of errors) console.error('ERROR ' + e);
  console.error(`\nValidation failed: ${errors.length} problem(s).`);
  process.exit(1);
}
console.log(`Content OK: units ${ready.join(', ')} — ${ids.size} exam questions.`);
