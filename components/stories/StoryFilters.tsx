'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { GOAL_LABELS, INDUSTRY_LABELS } from '@/lib/labels'

type Props = {
  q: string
  industry: string
  goal: string
  sort: string
  shown: number
  total: number
}

export default function StoryFilters({ q, industry, goal, sort, shown, total }: Props) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  // What's in the search box right now. The URL only catches up after a pause.
  const [text, setText] = useState(q)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  // When the URL's search changes from outside (Back button, Clear filters),
  // show it in the box, unless the person is in the middle of typing.
  useEffect(() => {
    if (!timer.current) setText(q)
  }, [q])

  // Don't leave a timer running if the page goes away.
  useEffect(() => () => cancelPendingSearch(), [])

  function cancelPendingSearch() {
    if (timer.current) clearTimeout(timer.current)
    timer.current = null
  }

  // Change some values in the URL and keep the rest. An empty value removes it.
  function updateUrl(changes: Record<string, string>) {
    const params = new URLSearchParams(searchParams.toString())
    for (const [key, value] of Object.entries(changes)) {
      if (value) params.set(key, value)
      else params.delete(key)
    }
    const query = params.toString()
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false })
  }

  // Chips and sort: send what's in the search box too, so a pending search isn't lost.
  function choose(key: string, value: string) {
    cancelPendingSearch()
    updateUrl({ [key]: value, q: text.trim() })
  }

  function onSearchChange(value: string) {
    setText(value)
    cancelPendingSearch()
    timer.current = setTimeout(() => {
      timer.current = null
      updateUrl({ q: value.trim() })
    }, 300)
  }

  function clearFilters() {
    cancelPendingSearch()
    setText('')
  }

  const hasFilters = Boolean(q || text || industry || goal || sort !== 'newest')

  return (
    <>
      <div className="story-filters">
        <div className="story-filters__top">
          <label className="story-filters__search">
            <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20">
              <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="visually-hidden">Search stories</span>
            <input
              type="search"
              value={text}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search by business, headline or city"
            />
          </label>
          <label>
            <span className="visually-hidden">Sort stories</span>
            <select
              className="story-filters__sort"
              value={sort}
              onChange={(event) => choose('sort', event.target.value === 'name' ? 'name' : '')}
            >
              <option value="newest">Newest first</option>
              <option value="name">Name A&ndash;Z</option>
            </select>
          </label>
        </div>

        <ChipGroup label="Industry" options={INDUSTRY_LABELS} selected={industry} onChoose={(v) => choose('industry', v)} />
        <ChipGroup label="Goal" options={GOAL_LABELS} selected={goal} onChoose={(v) => choose('goal', v)} />
      </div>

      <div className="story-filters__summary">
        <p className="story-count" aria-live="polite">
          Showing {shown} of {total} stories
        </p>
        {hasFilters && (
          <Link href={pathname} scroll={false} onClick={clearFilters}>
            Clear filters
          </Link>
        )}
      </div>
    </>
  )
}

type ChipGroupProps = {
  label: string
  options: Record<string, string>
  selected: string
  onChoose: (value: string) => void
}

function ChipGroup({ label, options, selected, onChoose }: ChipGroupProps) {
  const choices = [['', 'All'], ...Object.entries(options)]

  return (
    <div className="story-filters__row" role="group" aria-label={label}>
      <span className="story-filters__label" aria-hidden="true">
        {label}
      </span>
      {choices.map(([value, name]) => (
        <button
          key={value || 'all'}
          type="button"
          className="chip"
          aria-pressed={selected === value}
          onClick={() => onChoose(value)}
        >
          {name}
        </button>
      ))}
    </div>
  )
}
