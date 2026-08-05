import { describe, expect, it } from 'vitest'
import { validateInternForm } from '../services/intern-service'

describe('validateInternForm', () => {
  it('returns Name is required when name is empty', () => {
    expect(validateInternForm({ name: '', role: 'Frontend', score: 50, isPresent: true }))
      .toBe('Name is required')
  })

  it('returns Name is required when name contains only whitespace', () => {
    expect(validateInternForm({ name: '   ', role: 'Frontend', score: 50, isPresent: true }))
      .toBe('Name is required')
  })

  it('returns Score must be 0–100 when score is above 100', () => {
    expect(validateInternForm({ name: 'Rahul', role: 'Frontend', score: 101, isPresent: true }))
      .toBe('Score must be 0–100')
  })

  it('returns Score must be 0–100 when score is below 0', () => {
    expect(validateInternForm({ name: 'Rahul', role: 'Frontend', score: -1, isPresent: true }))
      .toBe('Score must be 0–100')
  })

  it('returns null when name and score are valid', () => {
    expect(validateInternForm({ name: 'Rahul', role: 'Frontend', score: 92, isPresent: true }))
      .toBeNull()
  })

  it('returns null when score is exactly 0', () => {
    expect(validateInternForm({ name: 'Rahul', role: 'Frontend', score: 0, isPresent: true }))
      .toBeNull()
  })

  it('returns null when score is exactly 100', () => {
    expect(validateInternForm({ name: 'Rahul', role: 'Frontend', score: 100, isPresent: true }))
      .toBeNull()
  })
})