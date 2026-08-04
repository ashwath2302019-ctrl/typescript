import { assert } from './assert'

// Silent failure audit — intern-validation.ts
//
// Pattern 1: Null return — validateInternForm previously returned null when
// validation succeeded and a string when validation failed. This mixed success
// and failure states instead of clearly failing.
//
// Pattern 2: Validation messages previously did not include actual received
// values. Debugging was harder because we only knew validation failed, not why.
//
// Pattern 3: No exception handling issues found.
// There are no swallowed catch blocks in this file.


// Validates intern form data using fail-fast checks.
export function validateInternForm(
  name: string,
  score: number
): void {

  // Precondition assertions:
  // These verify that the function receives valid data types.
  // A type contract violation is a programming/data issue, so it throws
  // immediately.

  assert(
    typeof name === 'string',
    `validateInternForm: name must be a string, got: ${typeof name}`
  )

  assert(
    typeof score === 'number',
    `validateInternForm: score must be a number, got: ${typeof score}`
  )


  // Guard clauses:
  // These handle expected validation failures from user input.

  if (name.trim() === '') {
    throw new Error(
      `validateInternForm: name is required, got: ${name}`
    )
  }


  if (score < 0 || score > 100) {
    throw new Error(
      `validateInternForm: score must be 0-100, got: ${score}`
    )
  }
}


// Guard clause improvement:
//
// Before:
// The function returned error strings and null values.
// Callers had to manually check the returned value before continuing.
//
// Risk:
// If a caller forgot to check the returned value, invalid data could continue
// through the application and fail later in an unrelated place.
//
// After:
// Validation happens immediately at the beginning of the function.
// The first thing that runs on every call is the precondition/type checking.


 // Assertion vs validation:
//
// assert() checks assumptions that should always be true when the function
// is called. It throws immediately when the program state is incorrect.
//
// Validation checks normal user input problems, such as an empty name or an
// invalid score range.
//
// The assert check throws unconditionally because receiving the wrong data
// type means there is a programming/data contract problem, not a normal user
// input mistake.