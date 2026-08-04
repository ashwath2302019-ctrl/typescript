import { describe, test, expect } from 'vitest'
import { validateInternForm } from '../utils/intern-validation'

describe('validateInternForm', () => {

  test('does not throw for valid data', () => {
    expect(() =>
      validateInternForm('Rahul', 80)
    ).not.toThrow()
  })


  test('does not throw when score is exactly 100', () => {
    expect(() =>
      validateInternForm('Rahul', 100)
    ).not.toThrow()
  })


  test('does not throw when score is exactly 0', () => {
    expect(() =>
      validateInternForm('Rahul', 0)
    ).not.toThrow()
  })


  test('throws name error when name is empty', () => {
    expect(() =>
      validateInternForm('', 80)
    ).toThrow(
      'validateInternForm: name is required'
    )
  })


  test('throws score error when score is less than 0', () => {
    expect(() =>
      validateInternForm('Rahul', -1)
    ).toThrow(
      'validateInternForm: score must be 0-100'
    )
  })


  test('throws score error when score is above 100', () => {
    expect(() =>
      validateInternForm('Rahul', 101)
    ).toThrow(
      'validateInternForm: score must be 0-100'
    )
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