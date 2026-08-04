import { renderHook } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'
import { useInternSearch } from '../hooks/useInternSearch'
import type { Intern } from '../contexts/intern-context'

describe('useInternSearch dependency injection', () => {
  test('uses the injected custom filtering function', () => {
    const interns: Intern[] = [
      {
        id: 1,
        name: 'Rahul',
        role: 'Frontend',
        score: 90,
        isPresent: true,
      },
      {
        id: 2,
        name: 'Priya',
        role: 'Backend',
        score: 80,
        isPresent: true,
      },
    ]

    const customFilter = vi.fn(() => [])

    const { result } = renderHook(() =>
      useInternSearch(
        interns,
        'Rahul',
        customFilter,
      ),
    )

    expect(result.current.filtered).toEqual([])

    expect(customFilter).toHaveBeenCalledTimes(1)

    expect(customFilter).toHaveBeenCalledWith(
      interns,
      'Rahul',
    )
  })
})