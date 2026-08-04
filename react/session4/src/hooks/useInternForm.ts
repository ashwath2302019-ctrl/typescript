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

// Testability audit — useInternForm.ts
// Q1 Predictable output?   PARTLY — validation is predictable, but the hook also depends on changing React state
// Q2 No external deps?     YES — it does not require a server, database, or browser API
// Q3 Dependencies injectable? PARTLY — initial values or callbacks may be passed in, but internal React state cannot be tested as a plain function
// Verdict: MODERATELY TESTABLE