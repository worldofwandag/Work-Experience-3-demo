import { getStories } from '@/lib/calico-api'
import StoryCard from '@/components/stories/StoryCard'

export default async function StoriesPage() {
  const stories = await getStories()
  const newestFirst = [...stories].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1))

  return (
    <>
      <span className="eyebrow">Customer stories</span>
      <h1>Stories from businesses like yours</h1>
      <p className="lead">
        Real results from clinics, studios, cafes and shops running a Calico plan. Find one like yours and borrow what
        worked.
      </p>
      <p className="story-count">{newestFirst.length} stories</p>
      <div className="story-grid">
        {newestFirst.map((story) => (
          <StoryCard key={story.id} story={story} />
        ))}
      </div>
    </>
  )
}
