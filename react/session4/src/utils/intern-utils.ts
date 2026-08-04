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