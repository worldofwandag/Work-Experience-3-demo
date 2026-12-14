import { getThisWeeksActions } from '@/lib/calico-api'

// Fetches its own data, so the plan page can show everything else
// while this panel is still loading. See the <Suspense> in app/hub/plan/page.tsx.
export default async function ThisWeeksActions() {
  const actions = await getThisWeeksActions()

  return (
    <ul className="action-list">
      {actions.map((action) => (
        <li key={action.id}>
          <span>
            {action.title} <span className="guide-list__meta">({action.owner})</span>
          </span>
          <span className={action.done ? 'action-list__done' : ''}>{action.done ? 'Done' : 'To do'}</span>
        </li>
      ))}
    </ul>
  )
}
