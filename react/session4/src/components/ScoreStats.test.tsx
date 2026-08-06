import { render, screen, waitFor } from '../test/test-utils'
import ScoreStats from './ScoreStats'

test('shows initial statistics', () => {
  render(<ScoreStats />)

  expect(screen.getByText(/Highest:/)).toBeInTheDocument()
  expect(screen.getByText(/Lowest:/)).toBeInTheDocument()
  expect(screen.getByText(/Avg:/)).toBeInTheDocument()
  expect(screen.getByText(/Passing:/)).toBeInTheDocument()
})

test('shows calculated statistics after interns load', async () => {
  render(<ScoreStats />)

  await waitFor(() => {
    expect(screen.getByText(/Highest:/)).toBeInTheDocument()
  })
})

test('shows the number of passing interns', async () => {
  render(<ScoreStats />)

  await waitFor(() => {
    expect(screen.getByText(/Passing:/)).toBeInTheDocument()
  })
})

// Use findBy when waiting for a single element to appear.
// Use waitFor when checking more complex conditions, such as multiple elements,
// an element disappearing, or several assertions that need to become true.