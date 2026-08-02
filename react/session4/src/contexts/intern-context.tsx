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
  const [interns, setInterns] = useState<Intern[]>([
    {
      id: 1,
      name: 'Rahul',
      role: 'Frontend',
      score: 95,
      isPresent: true,
    },
    {
      id: 2,
      name: 'Priya',
      role: 'Backend',
      score: 82,
      isPresent: true,
    },
    {
      id: 3,
      name: 'Arun',
      role: 'QA',
      score: 90,
      isPresent: true,
    },
    {
      id: 4,
      name: 'Kiran',
      role: 'UI',
      score: 45,
      isPresent: false,
    },
  ])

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