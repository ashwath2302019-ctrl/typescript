
import { useMemo, useState } from 'react'
import type { Intern } from '../contexts/intern-context'
import { filterInterns } from '../services/intern-service'
import { assert } from '../utils/assert'

type FilterInternsFunction = (
  interns: Intern[],
  searchTerm: string
) => Intern[]

function useInternSearch(
  interns: Intern[],
  initialSearch = '',
  filter: FilterInternsFunction = filterInterns
) {
  const [search, setSearch] = useState(initialSearch)

  const filtered = useMemo(() => {
    const result = filter(interns, search)

    // Postcondition assertion:
    // The filtering function must always return an array.
    assert(
      Array.isArray(result),
      'useInternSearch: filter result must be an array'
    )

    return result
  }, [interns, search, filter])

  return {
    search,
    setSearch,
    filtered,
  }
}

export default useInternSearch
export { useInternSearch }

// Silent failure audit — useInternSearch.ts
//
// Pattern 1: Empty array fallback — NOT FOUND.
// The injected filter function is responsible for filtering.
// No silent fallback is used.
//
// Pattern 2: Default value masking — NOT FOUND.
// Search state is explicit and controlled by the hook.
//
// Pattern 3: Missing result validation — IMPROVED.
// Added a postcondition assertion to ensure the filter function
// always returns an array.
//
// Most dangerous silent failure:
//
// If a custom filtering function accidentally returned null or
// undefined, the UI could crash or behave unpredictably.
//
// Postcondition explanation:
//
// The assertion immediately detects incorrect filter
// implementations during development and testing.
