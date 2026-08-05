// Code smell audit — useInternForm.ts
// Smell 1: Long function — submit() creates form data, validates input,
// calls context, creates an intern object, and resets state.
// Category: Long Function
//
// Smell 2: Magic string — "Frontend" is repeated in multiple places.
// Category: Magic Value
//
// Smell 3: Mixed responsibilities — the hook manages form state,
// validation, submission, and resetting.
// Category: Multiple Responsibilities
import { useState } from 'react'
import type { FormEvent } from 'react'
import type { Intern } from '../contexts/intern-context'
import type { InternFormState } from '../types/intern'
import { validateInternForm } from '../services/intern-service'

type AddInternFunction = (intern: Intern) => void

function useInternForm(
  addIntern: AddInternFunction,
  generateId: () => number = Date.now
) {
  const [name, setName] = useState('')
  const [role, setRole] = useState('Frontend')
  const [score, setScore] = useState(0)
  const [isPresent, setIsPresent] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const resetForm = () => {
    setName('')
    setRole('Frontend')
    setScore(0)
    setIsPresent(true)
    setError(null)
  }

  const submit = (event?: FormEvent) => {
    event?.preventDefault()

    const form: InternFormState = {
      name,
      role,
      score,
      isPresent,
    }

    const validationError = validateInternForm(form)

    if (validationError) {
      setError(validationError)
      return
    }

    addIntern({
      id: generateId(),
      name: name.trim(),
      role,
      score,
      isPresent,
    })

    resetForm()
  }

  const updateName = (value: string) => {
    setName(value)

    if (value.trim() !== '') {
      setError(null)
    }
  }

  return {
    name,
    role,
    score,
    isPresent,
    error,

    setName: updateName,
    setRole,
    setScore,
    setIsPresent,

    submit,
    resetForm,
  }
}

export default useInternForm

// Refactoring priority:
// I would fix the long submit() function first because it combines
// several responsibilities. It is the most likely place for bugs
// when new validation or fields are added.