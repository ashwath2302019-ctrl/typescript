import { useMemo, useState } from 'react'
import { filterInterns } from '../utils/intern-utils'

interface Intern {
  id: number
  name: string
  score: number
  role: string
  isPresent: boolean
}

interface UseInternSearchReturn {
  search: string
  setSearch: (value: string) => void
  filtered: Intern[]
  stats: {
    total: number
    present: number
    avg: number
  }
}

type FilterInternsFunction = (
  interns: Intern[],
  searchTerm: string,
) => Intern[]

export function useInternSearch(
  interns: Intern[],
  initialSearch = '',
  filter: FilterInternsFunction = filterInterns,
): UseInternSearchReturn {
  const [search, setSearch] = useState(initialSearch)

  const filtered = useMemo(() => {
    return filter(interns, search)
  }, [interns, search, filter])

  const stats = useMemo(() => {
    const total = interns.length

    const present = interns.filter(
      (intern) => intern.isPresent,
    ).length

    const avg =
      total > 0
        ? Math.round(
            interns.reduce(
              (sum, intern) => sum + intern.score,
              0,
            ) / total,
          )
        : 0

    return {
      total,
      present,
      avg,
    }
  }, [interns])

  return {
    search,
    setSearch,
    filtered,
    stats,
  }
}

export default useInternSearch

// Testability audit — useInternSearch.ts
// Q1 Predictable output?
// YES — the same interns, search term, and filter function produce
// the same filtered result.
//
// Q2 No external dependencies?
// YES — no network, database, timer, or browser API is required.
//
// Q3 Dependencies injectable?
// YES — interns, the initial search value, and the filtering
// function are received as inputs.
//
// Verdict: HIGHLY TESTABLE