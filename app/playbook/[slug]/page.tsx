import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getGuide, getGuides } from '@/lib/calico-api'
import { GOAL_LABELS, formatDate } from '@/lib/labels'
import { Metadata } from 'next' //import Metadata



type Props = {
  params: Promise<{ slug: string }>
}


//from nextJS generateMetadata.  Instead of creating a type Props to define params type, just manually do it in function.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params // slug is like id in the template
  const guide = await getGuide(slug)

  if (!guide) {
    notFound()
  }

  return {
    title: guide.title,
    description: guide.summary,
    alternates: {
      canonical: `/playbook/${guide.slug}`,
    },
  }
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
