import type { Story } from '@/lib/types'
import { GOAL_LABELS, INDUSTRY_LABELS, formatDate } from '@/lib/labels'

export default function StoryCard({ story }: { story: Story }) {
  return (
    <article className="story-card">
      <span className="tag">{GOAL_LABELS[story.goal]}</span>
      <h3>{story.headline}</h3>
      <p className="story-card__meta">
        {story.business} &middot; {INDUSTRY_LABELS[story.industry]} &middot; {story.city} &middot;{' '}
        {formatDate(story.publishedAt)}
      </p>
      <p>
        Goal: {story.goalTarget} new customers in 12 weeks. Result: {story.newCustomers}.
      </p>
      <blockquote>&ldquo;{story.quote}&rdquo;</blockquote>
    </article>
  )
}
