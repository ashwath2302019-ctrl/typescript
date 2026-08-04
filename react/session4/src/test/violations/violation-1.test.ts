import { test, expect, vi } from 'vitest'

const interns: { id: number; name: string }[] = []

test('can add first intern', () => {
  interns.push({ id: 1, name: 'Rahul' })
  expect(interns).toHaveLength(1)
})

test('can add second intern', () => {
  interns.push({ id: 2, name: 'Priya' })
  expect(interns).toHaveLength(2) // fails if run alone
})

// Violates the Independent principle.
// The second test depends on the first test adding Rahul to the shared interns array.
// When the second test runs alone, the array contains only Priya, so its length is 1 instead of 2.

// test('score report has today's date', () => {
//   const report = { date: new Date().toISOString().slice(0, 10) }
//   expect(report.date).toBe('2024-11-15') // hardcoded — fails tomorrow
// })

// Violates the Repeatable principle.
// The result depends on the current system date, but the expected date is hardcoded.
// It passes only on 2024-11-15 and fails on every other date, including today.

test('calculates average score', () => {
  const scores = [92, 78, 45, 95]
  const avg = scores.reduce((a, b) => a + b, 0) / scores.length

  expect(avg).toBe(77.5)
})

// Violates the Self-validating principle.
// Originally this test only printed the result using console.log().
// Adding an assertion makes the test automatically verify correctness.

test('loads interns from API', async () => {
  const mockInterns = [
    { id: 1, name: 'Rahul' },
    { id: 2, name: 'Priya' },
    { id: 3, name: 'Amit' },
    { id: 4, name: 'Sneha' },
  ]

  const fetchMock = vi
    .spyOn(globalThis, 'fetch')
    .mockResolvedValue({
      json: async () => mockInterns,
    } as Response)

  const response = await fetch('http://localhost:5173/api/interns')
  const data = await response.json()

  expect(data).toHaveLength(4)

  expect(fetchMock).toHaveBeenCalledTimes(1)

  expect(fetchMock).toHaveBeenCalledWith(
    'http://localhost:5173/api/interns',
  )

  fetchMock.mockRestore()
})

// Originally this violated the Fast and Repeatable principles because it made
// a real network request to a local server. By mocking fetch(), the test runs
// quickly, consistently, and no longer depends on an external API server.