import { act, renderHook } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import type { ReactNode } from 'react'
import {
  InternProvider,
  useInterns,
} from '../contexts/intern-context'

describe('InternProvider dependency injection', () => {
  test('uses the injected generateId function when adding an intern', () => {
    const fixedGenerateId = () => 999

    const wrapper = ({
      children,
    }: {
      children: ReactNode
    }) => (
      <InternProvider generateId={fixedGenerateId}>
        {children}
      </InternProvider>
    )

    const { result } = renderHook(() => useInterns(), {
      wrapper,
    })

    act(() => {
      result.current.addIntern({
        name: 'Rahul',
        role: 'Frontend',
        score: 92,
        isPresent: true,
      })
    })

    // Provider already contains 4 interns
    expect(result.current.interns).toHaveLength(5)

    // Newly added intern is the last one
    expect(result.current.interns[4]).toEqual({
      id: 999,
      name: 'Rahul',
      role: 'Frontend',
      score: 92,
      isPresent: true,
    })
  })
})

/*
Why inject generateId?

Injecting generateId separates ID creation from the provider's main
responsibility of managing intern state.

Although the current length-based ID generation is deterministic,
the implementation may later change to Date.now(), Math.random(),
a UUID generator, or a server-generated value.

By injecting the dependency, tests can continue using a predictable
ID without mocking global functions.

This keeps the test Independent and Repeatable and makes future
implementation changes easier.
*/