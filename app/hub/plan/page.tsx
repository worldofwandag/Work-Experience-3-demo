import { Suspense } from 'react'
import Link from 'next/link'
import { getPlan } from '@/lib/calico-api'
import { formatDate } from '@/lib/labels'
import ThisWeeksActions from '@/components/plan/ThisWeeksActions'
import ActionsSkeleton from '@/components/plan/ActionsSkeleton'

export default async function PlanPage() {
  const plan = await getPlan()

  return (
    <>
      <span className="eyebrow">My plan</span>
      <h1>
        Week {plan.currentWeek} of 12
      </h1>
      <p className="lead">
        Goal: {plan.goal} new customers by the end of the plan. Started {formatDate(plan.startDate)}.
      </p>

      <section className="panel">
        <h2>This week&rsquo;s actions</h2>
        <Suspense fallback={<ActionsSkeleton />}>
          <ThisWeeksActions />
        </Suspense>
      </section>

      <section className="panel">
        <h2>Monday check-in</h2>
        <p>
          Your check-in goes to <strong>{plan.checkInEmail}</strong> every {plan.checkInDay}.
        </p>
        <Link className="btn" href="/hub/analytics">
          See how you&rsquo;re pacing
        </Link>
      </section>
    </>
  )
}
