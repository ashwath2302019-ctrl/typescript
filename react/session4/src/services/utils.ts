function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function isValidScore(score: number): boolean {
  return score >= 0 && score <= 100;
}

function generateId(): number {
  return Date.now();
}