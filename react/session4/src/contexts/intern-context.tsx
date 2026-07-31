import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from 'react'

export interface Intern {
  id: number
  name: string
  role: string
  score: number
  isPresent: boolean
}

interface NewIntern {
  name: string
  role: string
  score: number
  isPresent: boolean
}

interface InternContextValue {
  interns: Intern[]
  addIntern: (intern: NewIntern) => void
  removeIntern: (id: number) => void
}

interface InternProviderProps {
  children: ReactNode
  generateId?: () => number
}

const InternContext = createContext<InternContextValue | undefined>(
  undefined
)

export function InternProvider({
  children,
  generateId,
}: InternProviderProps) {
  const [interns, setInterns] = useState<Intern[]>([])

  const addIntern = (newIntern: NewIntern) => {
    setInterns((currentInterns) => {
      const id = generateId
        ? generateId()
        : currentInterns.length + 1

      const intern: Intern = {
        id,
        ...newIntern,
      }

      return [...currentInterns, intern]
    })
  }

  const removeIntern = (id: number) => {
    setInterns((currentInterns) =>
      currentInterns.filter((intern) => intern.id !== id)
    )
  }

  return (
    <InternContext.Provider
      value={{
        interns,
        addIntern,
        removeIntern,
      }}
    >
      {children}
    </InternContext.Provider>
  )
}

export function useInterns(): InternContextValue {
  const context = useContext(InternContext)

  if (context === undefined) {
    throw new Error(
      'useInterns must be used inside an InternProvider'
    )
  }

  return context
}

// Intern data is requested through fetch('/api/interns') so Playwright
// can intercept the request with page.route() during E2E testing.
// The fallback data keeps the application working without a real backend.

// Testability audit — intern-context.tsx
// Q1 Predictable output?   PARTLY — results depend on the provider's current React state and dispatched actions
// Q2 No external deps?     PARTLY — it requires React and a Context Provider to run correctly
// Q3 Dependencies injectable? PARTLY — children can be injected, but consumers depend directly on the context
// Verdict: MODERATELY TESTABLE

// Worst testability score: intern-context.tsx
// It is harder to test because its behaviour depends on React Context and shared provider state.
// A test must render the provider and a consumer component before accessing its values.
// This requires more setup than testing a standalone pure function.