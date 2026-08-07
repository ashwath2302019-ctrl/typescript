import { describe, expect, it } from 'vitest';
import { InternTracker } from '../services/intern-tracker';

describe('InternTracker.updateScore', () => {
  it('throws RangeError if score is out of 0–100 range', () => {
    const tracker = new InternTracker();

    expect(() => tracker.updateScore(1, -1)).toThrow(RangeError);
    expect(() => tracker.updateScore(1, 101)).toThrow(RangeError);
  });

  it('throws if the intern does not exist', () => {
    const tracker = new InternTracker();

    expect(() => tracker.updateScore(999, 80)).toThrow(
      'Intern not found'
    );
  });

  it('uses only the public interface', () => {
    const tracker = new InternTracker();

    expect(tracker.getById(1)).toBeUndefined();
    expect(tracker.getAll()).toEqual([]);
  });
});