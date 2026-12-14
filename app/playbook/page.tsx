import Link from 'next/link'
import { getGuides } from '@/lib/calico-api'
import { GOAL_LABELS } from '@/lib/labels'

export default async function PlaybookPage() {
  const guides = await getGuides()

  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Growth Playbook</span>
          <h1>Ideas that work for local businesses</h1>
          <p className="lead">
            {guides.length} short, practical guides from the plans our customers run most often.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <ul className="guide-list">
            {guides.map((guide) => (
              <li key={guide.slug}>
                <Link href={`/playbook/${guide.slug}`}>
                  <span className="tag">{GOAL_LABELS[guide.goal]}</span>
                  <h3>{guide.title}</h3>
                  <span className="guide-list__meta">{guide.readMinutes} min read</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
