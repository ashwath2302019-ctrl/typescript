import { describe, expect, test } from 'vitest'
import { generateInternId } from '../utils/generate-id'

describe('generateInternId', () => {
  test('generates the expected ID using injected values', () => {
    const fakeNow = () => 1720000000000
    const fakeRandom = () => 0.25

    const result = generateInternId(
      fakeNow,
      fakeRandom
    )

    expect(result).toBe(
      'intern-1720000000000-0.25'
    )
  })

  test('returns identical IDs with the same injected values', () => {
    const fakeNow = () => 1720000000000
    const fakeRandom = () => 0.25

    const firstId = generateInternId(
      fakeNow,
      fakeRandom
    )

    const secondId = generateInternId(
      fakeNow,
      fakeRandom
    )

    expect(firstId).toBe(secondId)
  })
})

/*
The second test satisfies the Repeatable FIRST principle.

When the same controlled time and random values are provided, the function
returns exactly the same ID every time.
*/