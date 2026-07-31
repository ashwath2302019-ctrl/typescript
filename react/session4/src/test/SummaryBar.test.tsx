import { render, screen } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import { SummaryBar } from '../components/SummaryBar'

describe('SummaryBar', () => {
  test('shows the correct total when total is 3', () => {
    render(
      <SummaryBar
        total={3}
        presentCount={2}
        averageScore={72}
      />
    )

    const totalValue = screen.getByText('3')

    expect(totalValue).not.toBeNull()
  })

  test('shows the correct present count when presentCount is 2', () => {
    render(
      <SummaryBar
        total={3}
        presentCount={2}
        averageScore={72}
      />
    )

    const presentValue = screen.getByText('2')

    expect(presentValue).not.toBeNull()
  })

  test('shows average score as 0 when there are no interns', () => {
    render(
      <SummaryBar
        total={0}
        presentCount={0}
        averageScore={0}
      />
    )

    const averageLabel = screen.getByText('Average score')
    const zeroValues = screen.getAllByText('0')

    expect(averageLabel).not.toBeNull()
    expect(zeroValues).toHaveLength(3)
  })

  test('updates all three values when props change', () => {
    const { rerender } = render(
      <SummaryBar
        total={3}
        presentCount={2}
        averageScore={72}
      />
    )

    expect(screen.getByText('3')).not.toBeNull()
    expect(screen.getByText('2')).not.toBeNull()
    expect(screen.getByText('72')).not.toBeNull()

    rerender(
      <SummaryBar
        total={5}
        presentCount={4}
        averageScore={88}
      />
    )

    expect(screen.getByText('5')).not.toBeNull()
    expect(screen.getByText('4')).not.toBeNull()
    expect(screen.getByText('88')).not.toBeNull()

    expect(screen.queryByText('3')).toBeNull()
    expect(screen.queryByText('2')).toBeNull()
    expect(screen.queryByText('72')).toBeNull()
  })
})

/*
Observation:

These tests do not use vi.mock().

They also do not require InternProvider because SummaryBar receives
all its data through props.

The presentational component is easier to test because the output
depends only on total, presentCount, and averageScore.

The container is more difficult to test because it depends on
useInterns() and InternContext.
*/