import { renderHook } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'
import type { Intern } from '../types/intern'
import { useInternSearch } from '../hooks/useInternSearch'

describe('useInternSearch dependency injection', () => {
  test('uses the injected custom filtering function', () => {
    const interns: Intern[] = [
      {
        id: 1,
        name: 'Rahul',
        role: 'Frontend',
        score: 92,
        isPresent: true,
      },
      {
        id: 2,
        name: 'Priya',
        role: 'Backend',
        score: 78,
        isPresent: true,
      },
    ]

    const customFilter = vi.fn(
      (_interns: Intern[], _searchTerm: string): Intern[] => []
    )

    const { result } = renderHook(() =>
      useInternSearch(
        interns,
        'Rahul',
        customFilter
      )
    )

    expect(result.current).toEqual([])

    expect(customFilter).toHaveBeenCalledTimes(1)

    expect(customFilter).toHaveBeenCalledWith(
      interns,
      'Rahul'
    )
  })
})

/*
Is this injection useful?

For this small hook, injecting filterInterns is probably
over-engineering.

filterInterns is already a pure function and can be tested directly
without rendering the hook or mocking anything.

The hook only delegates to filterInterns inside useMemo, so adding
another parameter increases the public API and makes usage slightly
more complex without providing much practical benefit.

Dependency injection is worth the added complexity when a dependency:

1. Is nondeterministic, such as Date.now() or Math.random().
2. Performs external work, such as fetch, analytics, storage, or a database.
3. Is expensive or slow.
4. Is difficult to use in a test environment.
5. Has multiple implementations that the application may need to switch between.

For a small, fast, deterministic pure function, direct importing is
usually simpler and sufficient.
*/