import { useState } from 'react'
import type { FormEvent } from 'react'
import type { Intern } from '../contexts/intern-context'
import { validateInternForm } from '../utils/intern-validation'

type AddInternFunction = (intern: Intern) => void

function useInternForm(
  addIntern: AddInternFunction,
  generateId: () => number = Date.now
) {
  const [name, setName] = useState('')
  const [role, setRole] = useState('')
  const [score, setScore] = useState(0)
  const [isPresent, setIsPresent] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const resetForm = () => {
    setName('')
    setRole('')
    setScore(0)
    setIsPresent(true)
  }

  const submit = (event?: FormEvent) => {
    event?.preventDefault()

    const validationError = validateInternForm(name, score)

    if (validationError !== null) {
      setError(validationError)
      return
    }

    const newIntern: Intern = {
      id: generateId(),
      name: name.trim(),
      role: role.trim(),
      score,
      isPresent,
    }

    addIntern(newIntern)

    setError(null)
    resetForm()
  }

  return {
    name,
    role,
    score,
    isPresent,
    error,
    setName,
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