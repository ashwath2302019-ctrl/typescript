import { describe, expect, test } from 'vitest'
import { validateInternForm } from '../utils/intern-validation'

describe('validateInternForm', () => {
  test('returns Name is required for an empty name', () => {
    const result = validateInternForm('', 50)

    expect(result).toBe('Name is required')
  })

  test('returns Name is required for whitespace-only name', () => {
    const result = validateInternForm('   ', 50)

    expect(result).toBe('Name is required')
  })

  test('returns a score error when score is greater than 100', () => {
    const result = validateInternForm('Rahul', 101)

    expect(result).toBe('Score must be 0–100')
  })

  test('returns a score error when score is less than 0', () => {
    const result = validateInternForm('Rahul', -1)

    expect(result).toBe('Score must be 0–100')
  })

  test('returns null for valid data', () => {
    const result = validateInternForm('Rahul', 92)

    expect(result).toBeNull()
  })

  test('returns null when score is exactly 0', () => {
    const result = validateInternForm('Rahul', 0)

    expect(result).toBeNull()
  })

  test('returns null when score is exactly 100', () => {
    const result = validateInternForm('Rahul', 100)

    expect(result).toBeNull()
  })
})
/*
Arrange comparison:

Each pure validation test requires approximately one line of Arrange.

Example:
const result = validateInternForm('Rahul', 92)

No React component, provider, renderHook(), act(), or state update is needed.

Testing the same validation through the complete useInternForm hook would
require renderHook(), accessing result.current, updating the name and score
inside act(), calling isValid(), and then checking the error state.

Therefore, the pure-function tests require much less setup than hook tests.
*/