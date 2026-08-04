import { useInterns } from '../contexts/intern-context'
import { sortInternsByScore } from '../services/intern-service'

interface SummaryBarProps {
  total: number
  presentCount: number
  averageScore: number
}

export function SummaryBar({
  total,
  presentCount,
  averageScore,
}: SummaryBarProps) {
  return (
    <section aria-label="Intern summary">
      <div>
        <span>Total interns</span>
        <strong>{total}</strong>
      </div>

      <div>
        <span>Present interns</span>
        <strong>{presentCount}</strong>
      </div>

      <div>
        <span>Average score</span>
        <strong>{averageScore}</strong>
      </div>
    </section>
  )
}


export function SummaryBarContainer() {
  const { interns } = useInterns()


  // Business rule:
  // Sort interns by score before using them in the UI.
  // The service handles the sorting logic,
  // keeping the component free from business rules.
  const sortedInterns =
    sortInternsByScore(interns, 'desc')


  const total = sortedInterns.length


  const presentCount = sortedInterns.filter(
    (intern) => intern.isPresent
  ).length


  const averageScore =
    sortedInterns.length > 0
      ? Math.round(
          sortedInterns.reduce(
            (totalScore, intern) =>
              totalScore + intern.score,
            0
          ) / sortedInterns.length
        )
      : 0


  return (
    <SummaryBar
      total={total}
      presentCount={presentCount}
      averageScore={averageScore}
    />
  )
}


export default SummaryBarContainer