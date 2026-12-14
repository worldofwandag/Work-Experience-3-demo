import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getGuide, getGuides } from '@/lib/calico-api'
import { GOAL_LABELS, formatDate } from '@/lib/labels'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const guides = await getGuides()
  return guides.map((guide) => ({ slug: guide.slug }))
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params
  const guide = await getGuide(slug)

  if (!guide) {
    notFound()
  }

  return (
    <article className="container guide">
      <Link href="/playbook">&larr; All guides</Link>
      <p style={{ marginTop: 24 }}>
        <span className="tag">{GOAL_LABELS[guide.goal]}</span>
      </p>
      <h1>{guide.title}</h1>
      <p className="lead">{guide.summary}</p>
      <p className="guide__meta">
        {guide.readMinutes} min read &middot; Published {formatDate(guide.publishedAt)}
      </p>

      {guide.body.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.text && <p>{section.text}</p>}
          {section.steps && (
            <ol>
              {section.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          )}
        </section>
      ))}
    </article>
  )
}
