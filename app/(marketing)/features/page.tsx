'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Spinner from '@/components/ui/Spinner'
import type { FeaturesContent } from '@/lib/types'

export default function FeaturesPage() {
  const [content, setContent] = useState<FeaturesContent | null>(null)

  useEffect(() => {
    fetch('/api/content/features')
      .then((response) => response.json())
      .then((data: FeaturesContent) => setContent(data))
  }, [])

  if (!content) {
    return <Spinner />
  }

  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Features</span>
          <h1>{content.headline}</h1>
          <p className="lead">{content.lead}</p>
        </div>
      </section>
      <section className="section">
        <div className="container feature-grid">
          {content.features.map((feature) => (
            <div className="feature-card" key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
              <ul>
                {feature.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="container" style={{ marginTop: 40 }}>
          <Link className="btn" href="/contact">
            Book a demo
          </Link>
        </div>
      </section>
    </>
  )
}
