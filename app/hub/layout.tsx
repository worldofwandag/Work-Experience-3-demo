import Link from 'next/link'
import { redirect } from 'next/navigation'
import { getSession } from '@/lib/session'

const HUB_LINKS = [
  { href: '/hub/plan', label: 'My plan' },
  { href: '/hub/analytics', label: 'Growth Analytics' },
  { href: '/hub/stories', label: 'Customer stories' },
]

export default async function HubLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession()

  if (!session) {
    redirect('/login')
  }

  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <Link className="logo logo--light" href="/hub/plan">
          <span className="logo-mark" aria-hidden="true" />
          Growth Hub
        </Link>
        <p className="app-sidebar__business">
          Logged in as {session.name}
          <br />
          {session.business}
        </p>
        <nav aria-label="Growth Hub">
          <ul>
            {HUB_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="app-sidebar__footer">
          <Link href="/">&larr; Back to the Calico website</Link>
        </div>
      </aside>
      <main className="app-main">{children}</main>
    </div>
  )
}
