import { describe, expect, it } from 'vitest';
import { createSampleResume } from '../data/defaultResume';
import { calculateResumeScore } from './resumeMetrics';

describe('calculateResumeScore', () => {
  it('scores the bundled sample resume highly', () => {
    const score = calculateResumeScore(createSampleResume());
    expect(score.score).toBeGreaterThanOrEqual(80);
    expect(score.checks).toHaveLength(6);
  });
});
