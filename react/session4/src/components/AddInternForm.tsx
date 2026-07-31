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
  } = useInternForm(addIntern)

  return (
    <form onSubmit={submit}>
      <div>
        <label htmlFor="intern-name">Name</label>

        <input
          id="intern-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </div>

      <div>
        <label htmlFor="intern-role">Role</label>

        <input
          id="intern-role"
          type="text"
          value={role}
          onChange={(event) => setRole(event.target.value)}
        />
      </div>

      <div>
        <label htmlFor="intern-score">Score</label>

        <input
          id="intern-score"
          type="number"
          min="0"
          max="100"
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

      {error !== null && (
        <p role="alert">{error}</p>
      )}

      <button type="submit">
        Add intern
      </button>
    </form>
  )
}

export default AddInternForm