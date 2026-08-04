import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import useInternForm from '../hooks/useInternForm'

describe('useInternForm', () => {
  const addIntern = vi.fn()
  const generateId = vi.fn(() => 999)

  beforeEach(() => {
    vi.clearAllMocks()
  })

  test('calls addIntern with the correct data after a valid submit', () => {
    const { result } = renderHook(() =>
      useInternForm(addIntern, generateId)
    )

    act(() => {
      result.current.setName('Rahul')
      result.current.setRole('Frontend')
      result.current.setScore(92)
      result.current.setIsPresent(true)
    })

    act(() => {
      result.current.submit()
    })

    expect(generateId).toHaveBeenCalledTimes(1)

    expect(addIntern).toHaveBeenCalledTimes(1)

    expect(addIntern).toHaveBeenCalledWith({
      id: 999,
      name: 'Rahul',
      role: 'Frontend',
      score: 92,
      isPresent: true,
    })
  })

  test('does not call addIntern when validation fails', () => {
    const { result } = renderHook(() =>
      useInternForm(addIntern, generateId)
    )

    act(() => {
      result.current.setName('   ')
      result.current.setRole('Frontend')
      result.current.setScore(92)
    })

    act(() => {
      result.current.submit()
    })

    expect(addIntern).not.toHaveBeenCalled()
    expect(generateId).not.toHaveBeenCalled()
    expect(result.current.error).toBe('Name is required')
  })

  test('clears the error after a successful submit', () => {
    const { result } = renderHook(() =>
      useInternForm(addIntern, generateId)
    )

    // First submission is invalid, creating an error.
    act(() => {
      result.current.setName('')
      result.current.setScore(92)
    })

    act(() => {
      result.current.submit()
    })

    expect(result.current.error).toBe('Name is required')

    // Second submission is valid.
    act(() => {
      result.current.setName('Priya')
      result.current.setRole('Backend')
      result.current.setScore(78)
      result.current.setIsPresent(true)
    })

    act(() => {
      result.current.submit()
    })

    expect(addIntern).toHaveBeenCalledWith({
      id: 999,
      name: 'Priya',
      role: 'Backend',
      score: 78,
      isPresent: true,
    })

    expect(result.current.error).toBeNull()
  })
})

/*
Arrange comparison:

Before the refactor, testing useInternForm required rendering an
InternProvider, preparing a wrapper component, accessing context state,
and possibly mocking the complete context module.

A hook test could require approximately 10–15 lines of Arrange setup
before performing the actual action.

After the refactor, each test only creates vi.fn() dependencies and calls:

renderHook(() => useInternForm(addIntern, generateId))

The common Arrange setup is now approximately 1–3 lines per test.

The main improvement is that the hook no longer creates or finds its own
dependencies. The test supplies addIntern and generateId directly.

This makes the hook easier to isolate, control, and test repeatedly.
*/