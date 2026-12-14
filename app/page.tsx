'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import SiteFooter from '@/components/site/SiteFooter'
import Spinner from '@/components/ui/Spinner'
import { DEMO_LINK, NAV_LINKS } from '@/components/site/nav-links'
import type { HomeContent } from '@/lib/types'

export default function HomePage() {
  const [content, setContent] = useState<HomeContent | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    fetch('/api/content/home')
      .then((response) => response.json())
      .then((data: HomeContent) => setContent(data))
  }, [])

  const testimonials = content ? content.testimonials : []
  const current = testimonials[slide]

  function previous() {
    setSlide((index) => (index === 0 ? testimonials.length - 1 : index - 1))
  }

  function next() {
    setSlide((index) => (index === testimonials.length - 1 ? 0 : index + 1))
  }

  return (
    <>
      <div className="home-hero">
        <header className="home-header-bar">
          <div className="container home-header">
            <Link className="logo logo--light" href="/">
              <span className="logo-mark" aria-hidden="true" />
              Calico
            </Link>
            <nav aria-label="Main" className="site-nav">
              <ul>
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
                <li>
                  <Link className="btn" href={DEMO_LINK.href}>
                    {DEMO_LINK.label}
                  </Link>
                </li>
              </ul>
            </nav>
            <div className="mobile-menu">
              <button
                type="button"
                className="mobile-menu__button"
                aria-expanded={menuOpen}
                aria-controls="home-menu-panel"
                onClick={() => setMenuOpen((open) => !open)}
              >
                {menuOpen ? 'Close' : 'Menu'}
              </button>
              {menuOpen && (
                <ul className="mobile-menu__panel" id="home-menu-panel">
                  {NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} onClick={() => setMenuOpen(false)}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link className="btn" href={DEMO_LINK.href} onClick={() => setMenuOpen(false)}>
                      {DEMO_LINK.label}
                    </Link>
                  </li>
                </ul>
              )}
            </div>
          </div>
        </header>

        {!content ? (
          <div className="home-loading">
            <Spinner />
          </div>
        ) : (
          <section className="container home-hero__inner">
            <div>
              <span className="eyebrow">{content.eyebrow}</span>
              <h1>{content.headline}</h1>
              <p className="lead">{content.lead}</p>
              <div className="home-hero__actions">
                <Link className="btn" href="/contact">
                  Book a demo
                </Link>
                <Link className="btn btn--ghost" href="/features">
                  See how it works
                </Link>
              </div>
            </div>
            <div className="home-hero__media">
              <img
                className="home-hero__image"
                src={content.heroImage.src}
                alt={content.heroImage.alt}
                width={content.heroImage.width}
                height={content.heroImage.height}
              />
            </div>
          </section>
        )}
      </div>

      {content && (
        <>
          <section className="trust">
            <div className="container">
              <p>{content.trust.text}</p>
              <ul className="trust-list">
                {content.trust.names.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="section">
            <div className="container">
              <div className="section-intro">
                <span className="eyebrow">Inside Calico</span>
                <h2>Everything you need to grow on purpose</h2>
              </div>
              {content.featureRows.map((row, index) => (
                <div className={`feature-row ${index % 2 === 1 ? 'feature-row--reverse' : ''}`} key={row.title}>
                  <div className="feature-media">
                    <img
                      src={row.image.src}
                      alt={row.image.alt}
                      width={row.image.width}
                      height={row.image.height}
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <h3>{row.title}</h3>
                    <p>{row.text}</p>
                    <Link href="/features">{row.linkText}</Link>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="section section--sand">
            <div className="container">
              <div className="section-intro">
                <span className="eyebrow">Growth Playbook</span>
                <h2>{content.playbook.heading}</h2>
                <p className="lead">{content.playbook.lead}</p>
              </div>
              <div className="playbook-grid">
                {content.playbook.cards.map((card) => (
                  <Link className="card" href={card.href} key={card.title}>
                    <img
                      src={card.image.src}
                      alt={card.image.alt}
                      width={card.image.width}
                      height={card.image.height}
                      loading="lazy"
                    />
                    <div className="card-body">
                      <span className="card-tag">{card.tag}</span>
                      <h3>{card.title}</h3>
                      <p>{card.text}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          <section className="section">
            <div className="container">
              <span className="eyebrow">From our customers</span>
              <h2>What owners say after twelve weeks</h2>
              {current && (
                <div className="carousel" aria-roledescription="carousel">
                  <blockquote>&ldquo;{current.quote}&rdquo;</blockquote>
                  <p className="carousel__who">
                    {current.name}, {current.business}
                  </p>
                  <div className="carousel__controls">
                    <button type="button" className="btn btn--ghost" onClick={previous} aria-label="Previous testimonial">
                      &larr;
                    </button>
                    <div className="carousel__dots" aria-hidden="true">
                      {testimonials.map((item, index) => (
                        <span
                          key={item.name}
                          className={`carousel__dot ${index === slide ? 'carousel__dot--active' : ''}`}
                        />
                      ))}
                    </div>
                    <button type="button" className="btn btn--ghost" onClick={next} aria-label="Next testimonial">
                      &rarr;
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>

          <section className="section">
            <div className="container">
              <div className="cta-band">
                <img
                  src={content.cta.image.src}
                  alt={content.cta.image.alt}
                  width={content.cta.image.width}
                  height={content.cta.image.height}
                  loading="lazy"
                />
                <div className="cta-body">
                  <h2>{content.cta.heading}</h2>
                  <Link className="btn" href="/contact">
                    Book a demo
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      <SiteFooter />
    </>
  )
}
