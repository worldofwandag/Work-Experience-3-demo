import {
  getAnalyticsSummary,
  getCustomerSources,
  getPlanProgress,
  getWeeklyNewCustomers,
} from '@/lib/calico-api'
import SummaryCard from '@/components/analytics/SummaryCard'
import WeeklyChart from '@/components/analytics/WeeklyChart'
import SourcesChart from '@/components/analytics/SourcesChart'
import ProgressChart from '@/components/analytics/ProgressChart'

export default async function AnalyticsPage() {
  const [summary, weekly, sources, progress] = await Promise.all([
    getAnalyticsSummary(),
    getWeeklyNewCustomers(),
    getCustomerSources(),
    getPlanProgress(),
  ])

  return (
    <>
      <span className="eyebrow">Growth Analytics</span>
      <h1>How you&rsquo;re pacing</h1>
      <SummaryCard summary={summary} />
      <div className="chart-grid">
        <WeeklyChart data={weekly} />
        <SourcesChart data={sources} />
        <ProgressChart data={progress} />
      </div>
    </>
  )
}
