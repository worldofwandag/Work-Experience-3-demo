import Link from 'next/link'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div>
            <Link className="logo logo--light" href="/">
              <span className="logo-mark" aria-hidden="true" />
              Calico
            </Link>
            <p>Growth planning for local businesses. Specific goals, a realistic plan, and a weekly check-in that keeps you honest.</p>
          </div>
          <div>
            <h4>Product</h4>
            <ul>
              <li><Link href="/features">Features</Link></li>
              <li><Link href="/pricing">Pricing</Link></li>
              <li><Link href="/login">Log in to the Growth Hub</Link></li>
            </ul>
          </div>
          <div>
            <h4>Learn</h4>
            <ul>
              <li><Link href="/playbook">Growth Playbook</Link></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
        </div>
        <p className="site-footer__legal">&copy; 2026 Calico Media Ltd. All rights reserved.</p>
      </div>
    </footer>
  )
}
