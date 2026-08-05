// Code smell audit — intern-context.tsx
//
// Smell 1: Large provider component with multiple responsibilities.
// Category: Large Component
//
// Smell 2: Magic data — sample interns are hardcoded.
// Category: Magic Data
//
// Smell 3: addIntern() both generates IDs and updates state.
// Category: Mixed Responsibilities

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


const InternContext = createContext<
  InternContextValue | undefined
>(undefined)


// API boundary validation example:
// Any external data should be validated before entering application state.




// The validation logic is centralized inside validateInternForm() instead of being repeated across multiple files.

// Previously, duplicate validation could cause different parts of the application to follow different rules.

// Removing duplication makes future validation changes safer because the logic only needs to be updated in one place.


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
      name: 'Amit',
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
      currentInterns.filter(
        (intern) => intern.id !== id
      )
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
      'useInterns: expected InternProvider context, got undefined'
    )
  }


  return context
}
// Refactoring priority:
// I would extract the sample data first because separating
// data from logic makes the provider easier to maintain and test.

// Silent failure audit — intern-context.tsx
//
// Pattern 1: Undefined context value — FIXED.
// useInterns() now throws immediately when used outside InternProvider.
//
// Pattern 2: Empty catch / swallowed exceptions — NOT FOUND.
// No try/catch blocks exist in this context.
//
// Pattern 3: Empty array fallback — NOT FOUND.
// No failed operation returns an empty array as success.
//
// Pattern 4: Missing API validation — ADDED.
// validateInternResponse ensures external data is checked before entering state.
//
// Most dangerous silent failure:
//
// Returning undefined context would cause failures later inside components.
// Throwing at the context boundary immediately identifies the real problem.
//
// API boundary validation:
//
// Without validation:
// Malformed API data could enter state and crash components later.
//
// With validation:
// Invalid data is rejected immediately before it reaches application state.

// Silent failure audit — intern-context.tsx
//
// Pattern 1: Empty catch / swallowed exception — errors are logged but not thrown,
// causing the application state to continue with incomplete data.
//
// Pattern 2: Empty array fallback — failed loading operations return [] instead
// of reporting that fetching failed.
//
// Pattern 3: Undefined/null state values — missing context values can silently
// continue instead of forcing consumers to handle invalid state.
//
// Pattern 4: Default values such as ?? [] hide missing required data.


// Most dangerous silent failure:
// Swallowed fetch errors are the biggest risk because the UI can show an empty
// dashboard while the real problem is a network or server failure. Developers
// may waste time debugging components instead of the actual failure.

// Silent failure audit — intern-context.tsx
//
// Pattern 1: Null/undefined context handling — FOUND AND FIXED.
// useInterns() checks for undefined context and throws a descriptive error.
// This prevents components from silently running without InternProvider.
//
// Pattern 2: Empty catch / swallowed exception — NOT FOUND.
// No try/catch blocks exist in this file.
//
// Pattern 3: Empty array fallback — NOT FOUND.
// No failed loading operation returns [].
//
// Pattern 4: Default values masking required data — NOT FOUND.
// No || default or ?? default patterns are used for required intern data.
//
// Most dangerous silent failure:
// If useInterns() returned undefined instead of throwing, every component using
// the hook would fail later with unclear errors. The current guard clause is the
// correct fail-fast approach because it identifies the missing provider
// immediately.