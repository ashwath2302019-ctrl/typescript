import type { Intern, InternFormState } from '../types/intern'

// Creates a new Intern object from form data.
// Validation is handled here before creating an intern.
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


// Returns an error string, or null if the form is valid.
export function validateInternForm(
  form: InternFormState
): string | null {

  if (form.name.trim() === '') {
    return 'Name is required'
  }

  if (form.score < 0 || form.score > 100) {
    return 'Score must be 0–100'
  }

  return null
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
    intern =>
      intern.name.toLowerCase().includes(search) ||
      intern.role.toLowerCase().includes(search)
  )
}


// Business rule:
// Sorts interns based on their score.
// Returns a new array so the original interns list is not mutated.
export function sortInternsByScore(
  interns: Intern[],
  order: 'asc' | 'desc'
): Intern[] {

  return [...interns].sort(
    (a, b) => {

      if (order === 'asc') {
        return a.score - b.score
      }

      return b.score - a.score
    }
  )
}

// Guard clause improvement:
//
// Before:
// The function checked some validation rules after creating intermediate
// values and processing form data.
//
// Risk:
// If validation failed later, unnecessary work was already completed and
// invalid data could move further into the application.
//
// After:
// All validation checks happen at the beginning of the function.
//
// The first thing that runs on every call:
// Required field and type validation guards.