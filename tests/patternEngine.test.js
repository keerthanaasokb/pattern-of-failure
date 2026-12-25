import { test } from 'node:test';
import assert from 'node:assert';
import { detectPatterns } from '../src/services/patternEngine.js';

const make = (text, i) => ({ id: String(i), outcome: 'failed', project: 'P' + i, date: `2025-01-0${i + 1}`, severity: 3, categories: [], belief: text });

test('detects a recurring planning and deadline pattern', () => {
  const rows = ['Started too late', 'Poor time management', 'Procrastinated until the deadline', 'Underestimated the workload', 'Started too late again'].map(make);
  const p = detectPatterns(rows).find((x) => x.id === 'deadline');
  assert.equal(p.count, 5);
  assert.equal(p.confidence, 'High');
});

test('one record is not a pattern', () => {
  assert.equal(detectPatterns([make('Started too late', 0)]).length, 0);
});

test('two records are only low confidence', () => {
  const p = detectPatterns([make('Started too late', 0), make('Started too late', 1)])[0];
  assert.equal(p.recurring, false);
});