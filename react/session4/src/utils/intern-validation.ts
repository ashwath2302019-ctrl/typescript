import { assert } from './assert'

// Code smell audit — intern-validation.ts
//
// Smell 1: Magic numbers — score limits use 0 and 100 directly.
// Category: Magic Number
//
// Smell 2: Validation rules are tightly coupled with implementation.
// Category: Maintainability
//
// Smell 3: Error messages are hardcoded.
// Category: Duplication

const MIN_SCORE = 0
const MAX_SCORE = 10 // BUG: Temporary change for debugging task

export function validateInternForm(
  name: string,
  score: number
): void {
  assert(
    typeof name === 'string',
    `validateInternForm: name must be a string`
  )

  assert(
    typeof score === 'number',
    `validateInternForm: score must be a number`
  )

  if (name.trim() === '') {
    throw new Error(
      `validateInternForm: name is required`
    )
  }

  if (score < MIN_SCORE || score > MAX_SCORE) {
    throw new Error(
      `validateInternForm: score must be 0-100`
    )
  }
}

// Refactoring priority:
//
// I would fix magic numbers first because score limits are
// business rules. Naming them makes future changes safer.