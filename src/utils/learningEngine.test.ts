import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import { COURSE_CONTENT, CRCN_DOMAINS, type CompetencyId } from '../data/curriculum';
import { EXERCISES, type ChoiceQuestion } from '../data/exercises';
import {
  DEFAULT_PROGRESS,
  PART_VALIDATION_THRESHOLD,
  QUESTIONS_PER_DOMAIN,
  QUESTIONS_PER_PART,
  buildRandomizedSession,
  computeOverallCompletionPercent,
  computeScoreSummary,
  computeValidationSummary,
  createEmptyScoreMap,
  deserializeProgress,
  filterExercises,
  getInitialOrderIndices,
  isChoiceCorrect,
  randomizeQuestionOptions,
  recordQuizResult,
  serializeProgress,
  shuffleArray,
  toggleChapterCompletion,
} from './learningEngine';

test('CRCN_DOMAINS defines all 5 domains with 1, 2, 3, 4 and 5 active', () => {
  assert.deepEqual(
    CRCN_DOMAINS.map((d) => d.number),
    ['1', '2', '3', '4', '5']
  );
  assert.equal(CRCN_DOMAINS.find((d) => d.number === '1')?.available, true);
  assert.equal(CRCN_DOMAINS.find((d) => d.number === '2')?.available, true);
  assert.equal(CRCN_DOMAINS.find((d) => d.number === '3')?.available, true);
  assert.equal(CRCN_DOMAINS.find((d) => d.number === '4')?.available, true);
  assert.equal(CRCN_DOMAINS.find((d) => d.number === '5')?.available, true);

  for (const domain of CRCN_DOMAINS) {
    if (domain.heroImage) {
      const resolved = path.resolve(process.cwd(), domain.heroImage);
      assert.equal(fs.existsSync(resolved), true, `Missing hero asset: ${resolved}`);
    }
  }
});

test('EXERCISES contains exactly 15 questions per competency (45 in D1, 60 in D2, 45 in D3, 45 in D4, 30 in D5, 225 total)', () => {
  assert.equal(EXERCISES.length, 225);
  const allParts: CompetencyId[] = [
    '1.1',
    '1.2',
    '1.3',
    '2.1',
    '2.2',
    '2.3',
    '2.4',
    '3.1',
    '3.2',
    '3.3',
    '4.1',
    '4.2',
    '4.3',
    '5.1',
    '5.2',
  ];
  for (const part of allParts) {
    assert.equal(filterExercises(EXERCISES, part).length, QUESTIONS_PER_PART);
  }
  assert.equal(filterExercises(EXERCISES, 'all', '1').length, QUESTIONS_PER_DOMAIN);
  assert.equal(filterExercises(EXERCISES, 'all', '2').length, 60);
  assert.equal(filterExercises(EXERCISES, 'all', '3').length, QUESTIONS_PER_DOMAIN);
  assert.equal(filterExercises(EXERCISES, 'all', '4').length, QUESTIONS_PER_DOMAIN);
  assert.equal(filterExercises(EXERCISES, 'all', '5').length, 30);

  for (const q of EXERCISES) {
    if (q.type === 'order') {
      assert.equal(q.items.length, q.correctOrder.length);
      const sorted = [...q.correctOrder].sort((a, b) => a - b);
      assert.deepEqual(
        sorted,
        q.items.map((_, idx) => idx)
      );
    }
  }
});

test('buildRandomizedSession randomizes part order, question order, and answer positions for Domains 1, 2, 3, 4, and 5', () => {
  let seed = 42;
  const deterministicRng = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  const sample = [1, 2, 3, 4, 5, 6];
  const shuffled = shuffleArray(sample, deterministicRng);
  assert.equal(shuffled.length, sample.length);
  assert.notDeepEqual(shuffled, sample);

  const domainSpecs = [
    { domainId: '1' as const, partsCount: 3, totalQuestions: 45 },
    { domainId: '2' as const, partsCount: 4, totalQuestions: 60 },
    { domainId: '3' as const, partsCount: 3, totalQuestions: 45 },
    { domainId: '4' as const, partsCount: 3, totalQuestions: 45 },
    { domainId: '5' as const, partsCount: 2, totalQuestions: 30 },
  ];

  for (const spec of domainSpecs) {
    const fullSession = buildRandomizedSession(EXERCISES, 'all', deterministicRng, spec.domainId);
    assert.equal(fullSession.partOrder.length, spec.partsCount);
    assert.equal(fullSession.questions.length, spec.totalQuestions);
    assert.ok(fullSession.partOrder.every((p) => p.startsWith(`${spec.domainId}.`)));

    fullSession.partOrder.forEach((partId, partIdx) => {
      const start = partIdx * QUESTIONS_PER_PART;
      const end = start + QUESTIONS_PER_PART;
      assert.ok(fullSession.questions.slice(start, end).every((q) => q.competency === partId));
    });

    const choiceQuestions = fullSession.questions.filter(
      (q): q is ChoiceQuestion => q.type === 'qcm' || q.type === 'scenario'
    );
    const distinctCorrectIndices = new Set(choiceQuestions.map((q) => q.correctIndex));
    assert.ok(distinctCorrectIndices.size >= 3);

    for (const sq of choiceQuestions) {
      const original = EXERCISES.find((o) => o.id === sq.id)!;
      if (original.type === 'qcm' || original.type === 'scenario') {
        assert.equal(sq.options[sq.correctIndex], original.options[original.correctIndex]);
      }
    }

    const orderQuestions = fullSession.questions.filter((q) => q.type === 'order');
    for (const oq of orderQuestions) {
      const initial = getInitialOrderIndices(oq, deterministicRng);
      assert.equal(isChoiceCorrect(oq, initial), false);
    }
  }

  const boolQ = EXERCISES.find((q) => q.type === 'boolean')!;
  const boolRandomized = randomizeQuestionOptions(boolQ, deterministicRng);
  assert.deepEqual(boolRandomized, boolQ);

  const partOnly = buildRandomizedSession(EXERCISES, '2.4', deterministicRng, '2');
  assert.deepEqual(partOnly.partOrder, ['2.4']);
  assert.equal(partOnly.questions.length, 15);
  assert.ok(partOnly.questions.every((q) => q.competency === '2.4'));
});

test('isChoiceCorrect validates choice and order questions accurately', () => {
  const qcm = EXERCISES.find((q) => q.id === 'q-21-1')!;
  assert.equal(isChoiceCorrect(qcm, 0), true);
  assert.equal(isChoiceCorrect(qcm, 2), false);

  const orderQ = EXERCISES.find((q) => q.id === 'q-23-15')!;
  assert.equal(orderQ.type, 'order');
  if (orderQ.type === 'order') {
    assert.equal(isChoiceCorrect(orderQ, orderQ.correctOrder), true);
    assert.equal(isChoiceCorrect(orderQ, [0, 1, 2, 3]), false);
  }
});

test('recordQuizResult updates per-part validation scores per domain independently', () => {
  let state = { ...DEFAULT_PROGRESS, bestScoreByCompetency: createEmptyScoreMap() };

  const part12 = filterExercises(EXERCISES, '1.2');
  const results12: Record<string, boolean> = {};
  part12.forEach((q, idx) => {
    results12[q.id] = idx < 13; // 13/15 -> validated
  });
  state = recordQuizResult(state, part12, results12);

  const part21 = filterExercises(EXERCISES, '2.1');
  const results21: Record<string, boolean> = {};
  part21.forEach((q, idx) => {
    results21[q.id] = idx < 12; // 12/15 -> validated
  });
  state = recordQuizResult(state, part21, results21);

  const part31 = filterExercises(EXERCISES, '3.1');
  const results31: Record<string, boolean> = {};
  part31.forEach((q, idx) => {
    results31[q.id] = idx < PART_VALIDATION_THRESHOLD; // 12/15 -> validated
  });
  state = recordQuizResult(state, part31, results31);

  const part42 = filterExercises(EXERCISES, '4.2');
  const results42: Record<string, boolean> = {};
  part42.forEach((q, idx) => {
    results42[q.id] = idx < 14; // 14/15 -> validated
  });
  state = recordQuizResult(state, part42, results42);

  const part51 = filterExercises(EXERCISES, '5.1');
  const results51: Record<string, boolean> = {};
  part51.forEach((q, idx) => {
    results51[q.id] = idx < 13; // 13/15 -> validated
  });
  state = recordQuizResult(state, part51, results51);

  const val1 = computeValidationSummary(state, '1');
  assert.equal(val1.byPart['1.2'].validated, true);
  assert.equal(val1.byPart['1.1'].validated, false);
  assert.equal(val1.validatedPartsCount, 1);
  assert.equal(val1.totalScore, 13);
  assert.equal(val1.totalPossible, 45);

  const val2 = computeValidationSummary(state, '2');
  assert.equal(val2.byPart['2.1'].validated, true);
  assert.equal(val2.byPart['2.4'].validated, false);
  assert.equal(val2.validatedPartsCount, 1);
  assert.equal(val2.totalScore, 12);
  assert.equal(val2.totalPossible, 60);

  const val3 = computeValidationSummary(state, '3');
  assert.equal(val3.byPart['3.1'].validated, true);
  assert.equal(val3.validatedPartsCount, 1);
  assert.equal(val3.totalScore, 12);
  assert.equal(val3.totalPossible, 45);

  const val4 = computeValidationSummary(state, '4');
  assert.equal(val4.byPart['4.2'].validated, true);
  assert.equal(val4.byPart['4.1'].validated, false);
  assert.equal(val4.validatedPartsCount, 1);
  assert.equal(val4.totalScore, 14);
  assert.equal(val4.totalPossible, 45);

  const val5 = computeValidationSummary(state, '5');
  assert.equal(val5.byPart['5.1'].validated, true);
  assert.equal(val5.byPart['5.2'].validated, false);
  assert.equal(val5.validatedPartsCount, 1);
  assert.equal(val5.totalScore, 13);
  assert.equal(val5.totalPossible, 30);
  assert.equal(val5.allValidated, false);
});

test('computeScoreSummary computes per-competency breakdown and validation flags', () => {
  const part24 = filterExercises(EXERCISES, '2.4');
  const results: Record<string, boolean> = {};
  part24.forEach((q, idx) => {
    results[q.id] = idx < 13;
  });

  const summary = computeScoreSummary(part24, results);
  assert.equal(summary.totalCorrect, 13);
  assert.equal(summary.totalQuestions, 15);
  assert.equal(summary.byCompetency['2.4'].validated, true);
  assert.equal(summary.byCompetency['2.4'].percentage, 87);
});

test('toggleChapterCompletion, domain completion percent, and deserializeProgress work cleanly', () => {
  let state = toggleChapterCompletion(DEFAULT_PROGRESS, '2.2');
  const raw = serializeProgress(state);
  const restored = deserializeProgress(raw);
  assert.deepEqual(restored.completedChapters, ['2.2']);
  assert.ok(computeOverallCompletionPercent(restored, '2') > 0);
  assert.equal(computeOverallCompletionPercent(restored, '3'), 0);

  const corrupted = deserializeProgress('{invalid-json');
  assert.deepEqual(corrupted.completedChapters, []);
  assert.equal(corrupted.bestScore, 0);
  assert.equal(corrupted.bestScoreByCompetency['2.1'], 0);
});

test('COURSE_CONTENT provides 6 explicit navigable sections per competency (1.1–5.2) with valid visuals', () => {
  for (const id of [
    '1.1',
    '1.2',
    '1.3',
    '2.1',
    '2.2',
    '2.3',
    '2.4',
    '3.1',
    '3.2',
    '3.3',
    '4.1',
    '4.2',
    '4.3',
    '5.1',
    '5.2',
  ] as const) {
    const course = COURSE_CONTENT[id];
    assert.equal(course.sections.length, 6);
    assert.ok(course.objectives.length >= 3);
    let visualCount = 0;
    for (const section of course.sections) {
      assert.ok(section.paragraphs.length >= 2);
      assert.ok(section.keyPoints.length >= 3);
      assert.ok(section.collegeExample.length > 10);
      if (section.exampleImage) {
        visualCount += 1;
        const resolved = path.resolve(process.cwd(), section.exampleImage.src);
        assert.equal(fs.existsSync(resolved), true, `Missing asset: ${resolved}`);
      }
      if (section.exampleDiagram) {
        visualCount += 1;
      }
      if (section.table) {
        assert.ok(section.table.rows.length >= 3);
        for (const row of section.table.rows) {
          assert.equal(row.length, section.table.headers.length);
        }
      }
    }
    assert.ok(visualCount >= 2, `Expected >= 2 visuals for ${id}, got ${visualCount}`);
  }
});
