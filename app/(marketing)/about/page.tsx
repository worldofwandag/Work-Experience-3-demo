import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Calico | Growth planning for local businesses',
  description:
    'Calico helps local businesses set a realistic growth goal, turn it into a twelve-week plan and check in every Monday. Meet the team behind it.',
  alternates: {
    canonical: '/about',
  },
}

const TEAM = [
  { name: 'Tom Ashworth', role: 'Co-founder & CEO' },
  { name: 'Nadia Okafor', role: 'Co-founder & Head of Product' },
  { name: 'James Liu', role: 'Lead Engineer' },
  { name: 'Sofia Marquez', role: 'Growth Specialist' },
]

export default function AboutPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">About</span>
          <h1>We help local businesses grow on purpose</h1>
          <p className="lead">
            Calico started in a Bristol coffee shop in 2021, when two of us realised the businesses we loved most had no
            plan for finding new customers. Today about 140 clinics, studios and shops run their growth plans with us.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <h2>The team</h2>
          <div className="team-grid">
            {TEAM.map((person) => (
              <div className="person" key={person.name}>
                <h3>{person.name}</h3>
                <p>{person.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
