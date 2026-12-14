export default function ActionsSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading this week's actions">
      <div className="skeleton skeleton--line" />
      <div className="skeleton skeleton--line" />
      <div className="skeleton skeleton--line" />
    </div>
  )
}
