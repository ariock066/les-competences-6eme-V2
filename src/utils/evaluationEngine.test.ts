import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {
  DOMAIN_COMPETENCIES,
  EVALUATION_QUESTION_COUNT,
  TEACHER_CODE_DURATION_MS,
  buildDomainEvaluationSession,
  createSignedAccessCode,
  formatRemainingDuration,
  generateCodeString,
  getEvaluationPoolForDomain,
  gradeEvaluationAttempt,
  isAccessCodeValid,
  parseSignedAccessCode,
  sha256Hex,
} from './learningEngine.ts';
import { ALL_EVALUATION_EXERCISES, EVAL_EXTRA_EXERCISES } from '../data/evalQuestions.ts';

test('Domain 5 has 40 distinct evaluation questions across 5.1 and 5.2', () => {
  assert.equal(EVAL_EXTRA_EXERCISES.length, 10);
  assert.equal(ALL_EVALUATION_EXERCISES.length, 235);

  const d5Pool = getEvaluationPoolForDomain('5');
  assert.equal(d5Pool.length, 40);
  const uniqueIds = new Set(d5Pool.map((q) => q.id));
  assert.equal(uniqueIds.size, 40);
});

test('buildDomainEvaluationSession produces exactly 40 unique balanced questions for every domain 1 to 5', () => {
  let seed = 1337;
  const rng = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (const domainId of ['1', '2', '3', '4', '5'] as const) {
    const sessionQuestions = buildDomainEvaluationSession(domainId, rng);
    assert.equal(
      sessionQuestions.length,
      EVALUATION_QUESTION_COUNT,
      `Expected 40 questions for Domain ${domainId}`
    );

    const uniqueIds = new Set(sessionQuestions.map((q) => q.id));
    assert.equal(uniqueIds.size, 40, `Expected 40 unique IDs for Domain ${domainId}`);

    const expectedCompetencies = DOMAIN_COMPETENCIES[domainId];
    for (const comp of expectedCompetencies) {
      const countForComp = sessionQuestions.filter((q) => q.competency === comp).length;
      assert.ok(
        countForComp >= 10,
        `Expected balanced representation (>= 10) for ${comp}, got ${countForComp}`
      );
    }
  }
});

test('Teacher code duration is strictly 1h10 (70 minutes) and validity enforces expiration and revocation', () => {
  assert.equal(TEACHER_CODE_DURATION_MS, 70 * 60 * 1000);

  const createdAt = 1_700_000_000_000;
  const expiresAt = createdAt + TEACHER_CODE_DURATION_MS;

  assert.equal(isAccessCodeValid({ expiresAt, revoked: false }, createdAt + 1000), true);
  assert.equal(
    isAccessCodeValid({ expiresAt, revoked: false }, expiresAt - 1),
    true
  );
  assert.equal(isAccessCodeValid({ expiresAt, revoked: false }, expiresAt), false);
  assert.equal(isAccessCodeValid({ expiresAt, revoked: true }, createdAt + 1000), false);

  const code = generateCodeString('3', () => 0.25);
  assert.match(code, /^D3-[A-Z0-9]{4}$/);
  assert.equal(formatRemainingDuration(0), 'Expiré');
  assert.equal(formatRemainingDuration(70 * 60 * 1000), '1h 10m 00s');
});

test('gradeEvaluationAttempt calculates exact percentage, per-competency %, and feedback for all 40 questions', () => {
  const questions = buildDomainEvaluationSession('3', () => 0.42);
  const answersById: Record<string, number | number[]> = {};

  // Answer first 32 correctly, last 8 incorrectly
  questions.forEach((q, idx) => {
    if (idx < 32) {
      if (q.type === 'order') {
        answersById[q.id] = [...q.correctOrder];
      } else {
        answersById[q.id] = q.correctIndex;
      }
    } else {
      if (q.type === 'order') {
        answersById[q.id] = [...q.correctOrder].reverse();
      } else {
        answersById[q.id] = q.correctIndex === 0 ? 1 : 0;
      }
    }
  });

  const result = gradeEvaluationAttempt('3', questions, answersById);
  assert.equal(result.totalQuestions, 40);
  assert.equal(result.totalCorrect, 32);
  assert.equal(result.percentage, 80);
  assert.ok(result.generalFeedback.includes('80 %'));
  assert.equal(result.reviews.length, 40);
  assert.equal(result.reviews.filter((r) => r.isCorrect).length, 32);
  assert.equal(result.reviews.filter((r) => !r.isCorrect).length, 8);
  assert.ok(result.reviews.every((r) => r.feedback.length > 10));
});

test('sha256Hex matches Node crypto SHA-256 and signed 1h10 access codes validate and reject tampering', () => {
  for (const sample of ['', 'abc', 'atelier6e_prof_static_v1:test-value']) {
    const expected = crypto.createHash('sha256').update(sample, 'utf8').digest('hex');
    assert.equal(sha256Hex(sample), expected);
  }

  const now = 1_796_280_000_000;
  for (const domainId of ['1', '2', '3', '4', '5'] as const) {
    const record = createSignedAccessCode(domainId, now, () => 0.37);
    const parsed = parseSignedAccessCode(record.code);
    assert.ok(parsed, `Expected signed code ${record.code} to parse`);
    assert.equal(parsed.domainId, domainId);
    assert.ok(parsed.expiresAt >= now + TEACHER_CODE_DURATION_MS);
    assert.ok(parsed.expiresAt < now + TEACHER_CODE_DURATION_MS + 30_000);
    assert.equal(isAccessCodeValid({ expiresAt: parsed.expiresAt }, now + 60_000), true);
    assert.equal(isAccessCodeValid({ expiresAt: parsed.expiresAt }, parsed.expiresAt + 1), false);

    // Tampering a single character invalidates signature
    const lastChar = record.code.slice(-1);
    const replacement = lastChar === 'A' ? 'B' : 'A';
    const tampered = `${record.code.slice(0, -1)}${replacement}`;
    assert.equal(parseSignedAccessCode(tampered), null);
  }

  assert.equal(parseSignedAccessCode('D1-INVALID'), null);
  assert.equal(parseSignedAccessCode('D9-AAAAAA-BBB'), null);
});

