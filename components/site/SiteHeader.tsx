import Link from 'next/link'
import MobileMenu from './MobileMenu'
import { DEMO_LINK, NAV_LINKS } from './nav-links'

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link className="logo" href="/">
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
        <MobileMenu />
      </div>
    </header>
  )
}
