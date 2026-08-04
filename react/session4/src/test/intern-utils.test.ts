import { describe, expect, test } from 'vitest'
import type { Intern } from '../types/intern'
import { filterInterns } from '../utils/intern-utils'

const interns: Intern[] = [
  {
    id: 1,
    name: 'Rahul Sharma',
    role: 'Frontend',
    score: 92,
    isPresent: true,
  },
  {
    id: 2,
    name: 'Priya Kumar',
    role: 'Backend',
    score: 78,
    isPresent: true,
  },
  {
    id: 3,
    name: 'Amit Singh',
    role: 'Frontend',
    score: 45,
    isPresent: false,
  },
]

describe('filterInterns', () => {
  test('returns all interns when searchTerm is empty', () => {
    const result = filterInterns(interns, '')

    expect(result).toEqual(interns)
  })

  test('returns only interns whose name matches case-insensitively', () => {
    const result = filterInterns(interns, 'rAhUl')

    expect(result).toEqual([interns[0]])
  })

  test('returns only interns whose role matches case-insensitively', () => {
    const result = filterInterns(interns, 'bAcKeNd')

    expect(result).toEqual([interns[1]])
  })

  test('returns an empty array when no interns match', () => {
    const result = filterInterns(interns, 'Designer')

    expect(result).toEqual([])
  })

  test('returns interns that match on either name or role', () => {
    const mixedInterns: Intern[] = [
      {
        id: 1,
        name: 'Frontend Kumar',
        role: 'Backend',
        score: 90,
        isPresent: true,
      },
      {
        id: 2,
        name: 'Rahul Sharma',
        role: 'Frontend',
        score: 92,
        isPresent: true,
      },
      {
        id: 3,
        name: 'Priya Singh',
        role: 'Testing',
        score: 85,
        isPresent: true,
      },
    ]

    const result = filterInterns(mixedInterns, 'frontend')

    expect(result).toEqual([
      mixedInterns[0],
      mixedInterns[1],
    ])
  })
})

/*
Observation:

The pure-function tests require very little setup.

Each test only needs:
1. An interns array.
2. A search term.
3. A direct call to filterInterns().
4. An assertion.

The hook tests require more setup because they usually need renderHook(),
React's testing environment, and sometimes rerender() or act().

The pure-function tests need zero mocking and are easier to read,
faster to run, and more independent.
*/