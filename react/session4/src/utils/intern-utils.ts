import type { Intern } from '../types/intern'

export function filterInterns(
  interns: Intern[],
  searchTerm: string
): Intern[] {
  const normalizedSearchTerm = searchTerm.trim().toLowerCase()

  if (normalizedSearchTerm === '') {
    return interns
  }

  return interns.filter((intern) => {
    const nameMatches = intern.name
      .toLowerCase()
      .includes(normalizedSearchTerm)

    const roleMatches = intern.role
      .toLowerCase()
      .includes(normalizedSearchTerm)

    return nameMatches || roleMatches
  })
}


// Old name: `d`
// New name: `intern`

// The variable `d` was used inside an array operation callback, but it did not reveal what the value represented. A new developer had to trace the code to understand that it was an intern object.

// Renaming it to `intern` makes the purpose immediately clear and improves readability without changing the behavior.

// The magic number was the score limit value `100` used during validation.

// I extracted it into a named constant:

// `MAX_SCORE = 100`

// This makes the assumption explicit that intern scores have a maximum allowed value of 100. If the scoring system changes in the future, only the constant needs to be updated instead of searching through multiple files.