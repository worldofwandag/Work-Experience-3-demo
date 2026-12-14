'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Spinner from '@/components/ui/Spinner'
import type { PricingContent } from '@/lib/types'

export default function PricingPage() {
  const [content, setContent] = useState<PricingContent | null>(null)

  useEffect(() => {
    fetch('/api/content/pricing')
      .then((response) => response.json())
      .then((data: PricingContent) => setContent(data))
  }, [])

  if (!content) {
    return <Spinner />
  }

  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Pricing</span>
          <h1>{content.headline}</h1>
          <p className="lead">{content.lead}</p>
        </div>
      </section>
      <section className="section">
        <div className="container pricing-grid">
          {content.plans.map((plan) => (
            <div className={`pricing-card ${plan.featured ? 'pricing-card--featured' : ''}`} key={plan.name}>
              <h3>{plan.name}</h3>
              <p>{plan.description}</p>
              <p className="price">
                ${plan.price} <small>/ month</small>
              </p>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <Link className="btn" href="/contact">
                Choose {plan.name}
              </Link>
            </div>
          ))}
        </div>
      </section>
      <section className="section section--sand">
        <div className="container faq">
          <h2>Questions about plans</h2>
          {content.faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
