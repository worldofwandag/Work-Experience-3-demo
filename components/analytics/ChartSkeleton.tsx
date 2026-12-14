export default function ChartSkeleton() {
  return (
    <div className="panel" aria-busy="true" aria-label="Loading chart">
      <div className="skeleton skeleton--title" />
      <div className="skeleton skeleton--chart" />
    </div>
  )
}
