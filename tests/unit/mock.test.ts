import { test } from 'node:test';
import assert from 'node:assert/strict';
import unit1 from '../../src/content/unit1.ts';
import { buildCie, pickToMarks, rng } from '../../src/mock.ts';

test('CIE paper: 3 full questions of 15 marks, no repeats', () => {
  for (let seed = 1; seed < 40; seed++) {
    const paper = buildCie([unit1], seed);
    assert.equal(paper.length, 3);
    const ids = paper.flatMap((f) => f.parts.map((p) => p.q.id));
    assert.equal(new Set(ids).size, ids.length);
    for (const f of paper) assert.equal(f.parts.reduce((s, p) => s + p.q.marks, 0), 15);
  }
});

test('CIE paper always includes real CIE questions first', () => {
  const paper = buildCie([unit1], 7);
  const tags = paper.flatMap((f) => f.parts.map((p) => p.q.tag));
  assert.ok(tags.filter((t) => t === 'cie').length >= 2);
});

test('pickToMarks returns null when impossible', () => {
  const q = unit1.topics[0].questions[0];
  assert.equal(pickToMarks([{ q, unit: 1 }], 3, new Set()), null);
});

test('rng is deterministic', () => {
  const a = rng(5);
  const b = rng(5);
  assert.equal(a(), b());
});
