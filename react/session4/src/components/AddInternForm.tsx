
import { useInterns } from '../contexts/intern-context'
import useInternForm from '../hooks/useInternForm'

function AddInternForm() {
  const { addIntern } = useInterns()

  const {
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
  } = useInternForm(addIntern)

  return (
    <form onSubmit={submit}>
      <div>
        <label htmlFor="intern-name">
          Name
        </label>

        <input
          id="intern-name"
          placeholder="Name"
          type="text"
          value={name}
          onChange={(event) =>
            setName(event.target.value)
          }
        />
      </div>

      {error && (
        <p role="alert">
          {error}
        </p>
      )}

      <div>
        <label htmlFor="intern-role">
          Role
        </label>

        <select
          id="intern-role"
          value={role}
          onChange={(event) =>
            setRole(event.target.value)
          }
        >
          <option value="Frontend">
            Frontend
          </option>

          <option value="Backend">
            Backend
          </option>

          <option value="QA">
            QA
          </option>

          <option value="UI">
            UI
          </option>
        </select>
      </div>

      <div>
        <label htmlFor="intern-score">
          Score
        </label>

        <input
          id="intern-score"
          placeholder="Score"
          type="number"
          min={0}
          max={100}
          value={score}
          onChange={(event) =>
            setScore(Number(event.target.value))
          }
        />
      </div>

      <div>
        <label htmlFor="intern-present">
          Present
        </label>

        <input
          id="intern-present"
          type="checkbox"
          checked={isPresent}
          onChange={(event) =>
            setIsPresent(event.target.checked)
          }
        />
      </div>

      <button type="submit">
        Add Intern
      </button>

      <button
        type="button"
        onClick={resetForm}
      >
        Reset
      </button>
    </form>
  )
}

export default AddInternForm
