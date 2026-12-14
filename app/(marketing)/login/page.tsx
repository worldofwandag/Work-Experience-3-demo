import { enterDemoAccount } from '@/app/actions/session'

export default function LoginPage() {
  return (
    <section className="section">
      <div className="container login">
        <div>
          <span className="eyebrow">Calico Growth Hub</span>
          <h1>Log in to your Growth Hub</h1>
          <p className="lead">
            The Growth Hub is the app Calico customers use to run their growth plan. It&rsquo;s separate from this
            website, and it&rsquo;s where each business follows its 12-week plan, checks how it&rsquo;s pacing every
            Monday, and reads stories from businesses like theirs.
          </p>
        </div>

        <div className="login__card">
          <h2>Demo account</h2>
          <p>
            You&rsquo;ll be logged in as <strong>Maya Ellison</strong>, owner of <strong>Hollow Oak Yoga</strong>, a
            yoga studio in Bristol and one of the 140 local businesses that plan their growth with Calico.
          </p>
          <p className="login__detail">Week 6 of a 12-week plan &middot; Goal: 40 new customers</p>
          <form action={enterDemoAccount}>
            <button className="btn" type="submit">
              Enter the demo account
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
