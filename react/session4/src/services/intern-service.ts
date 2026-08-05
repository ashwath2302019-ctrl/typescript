import type { Intern, InternFormState } from '../types/intern'

const MIN_SCORE = 0
const MAX_SCORE = 100

// Returns an error string, or null if the form is valid.
export function validateInternForm(
  form: InternFormState
): string | null {
  if (!form.name.trim()) {
    return 'Name is required'
  }

  if (form.score < MIN_SCORE || form.score > MAX_SCORE) {
    return 'Score must be 0–100'
  }

  return null
}


// Creates a new Intern object from validated form data.
//
// Refactoring Task 5.1:
// Before:
// - Validation and creation logic could become nested.
// - Multiple conditions controlled the happy path.
//
// After:
// - Invalid cases are handled immediately.
// - No nested conditions remain.
// - Happy path reads clearly:
//   validate → create → return
//
// ID generation is injected so tests can control it.
export function createIntern(
  form: InternFormState,
  generateId: () => number = Date.now
): Intern {

  const validationError = validateInternForm(form)

  if (validationError) {
    throw new Error(validationError)
  }

  return {
    id: generateId(),
    name: form.name.trim(),
    score: Math.round(form.score),
    isPresent: form.isPresent,
    role: form.role,
  }
}


// Task 5.2:
// Lookup table replaces multiple if/else-if checks.
// Adding a new role only requires adding a new entry here.
const ROLE_LABELS: Record<string, string> = {
  Frontend: 'Frontend Developer',
  Backend: 'Backend Developer',
  Fullstack: 'Fullstack Developer',
  Testing: 'QA Engineer',
}


// Returns a readable role label.
// Unknown roles return "Unknown".
export function getRoleLabel(
  role: string
): string {

  return ROLE_LABELS[role] ?? 'Unknown'
}


// Returns the average score, or 0 for an empty list.
export function calculateAverageScore(
  interns: Intern[]
): number {

  if (interns.length === 0) {
    return 0
  }

  const total = interns.reduce(
    (sum, intern) => sum + intern.score,
    0
  )

  return Math.round(total / interns.length)
}


// Returns 'Pass' for score >= 50, 'Fail' otherwise.
export function getScoreLabel(
  score: number
): 'Pass' | 'Fail' {

  return score >= 50 ? 'Pass' : 'Fail'
}


// Filters interns by name or role (case-insensitive).
export function filterInterns(
  interns: Intern[],
  query: string
): Intern[] {

  if (!query.trim()) {
    return interns
  }

  const search = query.toLowerCase()

  return interns.filter(
    (intern) =>
      intern.name.toLowerCase().includes(search) ||
      intern.role.toLowerCase().includes(search)
  )
}


// Sorts interns based on their score.
// Returns a new array so the original interns list is not mutated.
export function sortInternsByScore(
  interns: Intern[],
  order: 'asc' | 'desc'
): Intern[] {

  return [...interns].sort(
    (a, b) =>
      order === 'asc'
        ? a.score - b.score
        : b.score - a.score
  )
}