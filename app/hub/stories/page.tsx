import { getStories } from '@/lib/calico-api'
import StoryCard from '@/components/stories/StoryCard'
import StoryFilters from '@/components/stories/StoryFilters'
import { GOAL_LABELS, INDUSTRY_LABELS } from '@/lib/labels'

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

// A name can appear more than once in a URL (?sort=a&sort=b). Keep the first.
function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value
}

// Return the value only if it's one we know. Otherwise return '' (meaning "All").
function knownValue(value: string | undefined, allowed: string[]) {
  return value && allowed.includes(value) ? value : ''
}

export default async function StoriesPage({ searchParams }: Props) {
  const params = await searchParams

  const q = (firstValue(params.q) ?? '').trim()
  const industry = knownValue(firstValue(params.industry), Object.keys(INDUSTRY_LABELS))
  const goal = knownValue(firstValue(params.goal), Object.keys(GOAL_LABELS))
  const sort = firstValue(params.sort) === 'name' ? 'name' : 'newest'

  const stories = await getStories()
  const search = q.toLowerCase()

  const filtered = stories
    .filter((story) => !industry || story.industry === industry)
    .filter((story) => !goal || story.goal === goal)
    .filter(
      (story) =>
        !search ||
        story.business.toLowerCase().includes(search) ||
        story.headline.toLowerCase().includes(search) ||
        story.city.toLowerCase().includes(search),
    )
    .sort((a, b) =>
      sort === 'name' ? a.business.localeCompare(b.business) : a.publishedAt < b.publishedAt ? 1 : -1,
    )

  return (
    <>
      <span className="eyebrow">Customer stories</span>
      <h1>Stories from businesses like yours</h1>
      <p className="lead">
        Real results from clinics, studios, cafes and shops running a Calico plan. Find one like yours and borrow what
        worked.
      </p>
      <StoryFilters
        q={q}
        industry={industry}
        goal={goal}
        sort={sort}
        shown={filtered.length}
        total={stories.length}
      />
      {filtered.length === 0 ? (
        <p>No stories match. Try a different search or clear the filters.</p>
      ) : (
        <div className="story-grid">
          {filtered.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      )}
    </>
  )
}
