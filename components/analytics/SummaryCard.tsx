import type { AnalyticsSummary } from '@/lib/types'

export default function SummaryCard({ summary }: { summary: AnalyticsSummary }) {
  return (
    <section>
      <p className="summary__headline">
        {summary.newCustomersThisWeek} new customers this week, {summary.pace} for your goal.
      </p>
      <div className="summary">
        <div className="summary__item">
          <span className="summary__value">{summary.newCustomersThisWeek}</span>
          <span className="summary__label">New customers this week</span>
        </div>
        <div className="summary__item">
          <span className="summary__value">
            {summary.totalNewCustomers} / {summary.goal}
          </span>
          <span className="summary__label">New customers so far</span>
        </div>
        <div className="summary__item">
          <span className="summary__value">Week {summary.week}</span>
          <span className="summary__label">of your 12-week plan</span>
        </div>
      </div>
    </section>
  )
}
