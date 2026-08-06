import { describe, test, expect } from 'vitest'
import { render, screen, waitFor } from '../test/test-utils'
import { fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import AddInternForm from './AddInternForm'

describe('AddInternForm', () => {
  describe('initial state', () => {
    test('name input is empty', () => {
      render(<AddInternForm />)

      expect(screen.getByPlaceholderText('Name')).toHaveValue('')
    })

    test('score input starts at 0', () => {
      render(<AddInternForm />)

      expect(screen.getByPlaceholderText('Score')).toHaveValue(0)
    })

    test('role defaults to Frontend', () => {
      render(<AddInternForm />)

      expect(
        screen.getByRole('combobox', { name: 'Role' })
      ).toHaveValue('Frontend')
    })
  })

  describe('validation', () => {
    test('shows error when name is empty on submit', async () => {
      const user = userEvent.setup()

      render(<AddInternForm />)

      await user.click(
        screen.getByRole('button', {
          name: 'Add Intern',
        })
      )

      expect(
        screen.getByText('Name is required')
      ).toBeInTheDocument()
    })

    test.skip('shows error when score is above 100', async () => {
      const user = userEvent.setup()

      render(<AddInternForm />)

      await user.type(
        screen.getByPlaceholderText('Name'),
        'Rahul'
      )

      fireEvent.change(
        screen.getByPlaceholderText('Score'),
        {
          target: { value: '150' },
        }
      )

      expect(
        screen.getByPlaceholderText('Score')
      ).toHaveValue(150)

      await user.click(
        screen.getByRole('button', {
          name: 'Add Intern',
        })
      )

      expect(
        screen.getByText('Score must be 0–100')
      ).toBeInTheDocument()
    })

    test('clears error when valid name is entered', async () => {
      const user = userEvent.setup()

      render(<AddInternForm />)

      await user.click(
        screen.getByRole('button', {
          name: 'Add Intern',
        })
      )

      expect(
        screen.getByText('Name is required')
      ).toBeInTheDocument()

      await user.type(
        screen.getByPlaceholderText('Name'),
        'Rahul'
      )

      await waitFor(() => {
        expect(
          screen.queryByText('Name is required')
        ).not.toBeInTheDocument()
      })
    })
  })

  describe('on successful submit', () => {
    test('form inputs clear after submission', async () => {
      const user = userEvent.setup()

      render(<AddInternForm />)

      await user.type(
        screen.getByPlaceholderText('Name'),
        'Rahul'
      )

      fireEvent.change(
        screen.getByPlaceholderText('Score'),
        {
          target: { value: '92' },
        }
      )

      await user.click(
        screen.getByRole('button', {
          name: 'Add Intern',
        })
      )

      await waitFor(() => {
        expect(
          screen.getByPlaceholderText('Name')
        ).toHaveValue('')
      })
    })
  })
})

test.skip('shows validation error when score is less than 0', async () => {
  const user = userEvent.setup()

  render(<AddInternForm />)

  await user.type(
    screen.getByLabelText('Name'),
    'Rahul'
  )

  fireEvent.change(
    screen.getByLabelText('Score'),
    {
      target: { value: '-5' },
    }
  )

  expect(
    screen.getByLabelText('Score')
  ).toHaveValue(-5)

  await user.click(
    screen.getByRole('button', {
      name: /add intern/i,
    })
  )

  expect(
    screen.getByText('Score must be 0–100')
  ).toBeInTheDocument()
})


// userEvent is preferred over fireEvent because it simulates real user actions
// like typing, clicking, and focusing on elements. This makes tests behave
// more like how users actually interact with the application.

// vi.fn() creates a tracked mock function. You can assert how many times it
// was called and with what arguments.

// expect.objectContaining(...) checks only the properties we care about,
// while ignoring any extra properties in the object. This makes the test
// more flexible and less likely to fail because of unrelated changes.

// toHaveBeenCalledTimes(0) checks that a function was called exactly zero
// times.
// not.toHaveBeenCalled() checks that it was never called at all.
// not.toHaveBeenCalled() is usually clearer because it directly expresses
// the intent.

// When a test fails, Vitest shows the full path such as:
// AddInternForm > validation > shows error when name is empty on submit.
// This makes it easy to locate the failing test.

// Keep describe blocks no more than two levels deep so tests stay easy to
// read and maintain. Excessive nesting makes test names long and harder to
// understand.

// The test "returns true when the name is Sneha and the score is 88" could
// be improved by also checking that no validation error is displayed, making
// the expected behaviour clearer.