import { useInterns } from '../contexts/intern-context'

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

  const total = interns.length

  const presentCount = interns.filter(
    (intern) => intern.isPresent
  ).length

  const averageScore =
    interns.length > 0
      ? Math.round(
          interns.reduce(
            (totalScore, intern) =>
              totalScore + intern.score,
            0
          ) / interns.length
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