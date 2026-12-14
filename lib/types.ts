export type Goal = 'reviews' | 'referrals' | 'retention'

export type GuideSection = {
  heading: string
  text?: string
  steps?: string[]
}

export type Guide = {
  slug: string
  title: string
  summary: string
  goal: Goal
  audience: string
  readMinutes: number
  publishedAt: string
  body: GuideSection[]
}

export type Story = {
  id: number
  slug: string
  business: string
  industry: string
  goal: Goal
  city: string
  headline: string
  result: string
  goalTarget: number
  newCustomers: number
  hitGoal: boolean
  quote: string
  publishedAt: string
}

export type AnalyticsSummary = {
  week: number
  newCustomersThisWeek: number
  totalNewCustomers: number
  goal: number
  pace: 'ahead' | 'on pace' | 'behind'
}

export type WeeklyPoint = { week: number; newCustomers: number }
export type SourcePoint = { source: string; customers: number }
export type PlanWeek = { week: number; done: number; total: number }

export type PlanAction = {
  id: number
  title: string
  owner: string
  done: boolean
}

export type Plan = {
  business: string
  owner: string
  goal: number
  startDate: string
  currentWeek: number
  checkInEmail: string
  checkInDay: string
}

export type Testimonial = { quote: string; name: string; business: string }

export type ImageData = { src: string; alt: string; width: number; height: number }

export type HomeContent = {
  eyebrow: string
  headline: string
  lead: string
  heroImage: ImageData
  trust: { text: string; names: string[] }
  featureRows: { title: string; text: string; linkText: string; image: ImageData }[]
  playbook: {
    heading: string
    lead: string
    cards: { tag: string; title: string; text: string; href: string; image: ImageData }[]
  }
  testimonials: Testimonial[]
  cta: { heading: string; image: ImageData }
}

export type FeaturesContent = {
  headline: string
  lead: string
  features: { title: string; text: string; points: string[] }[]
}

export type PricingContent = {
  headline: string
  lead: string
  plans: { name: string; price: number; description: string; features: string[]; featured?: boolean }[]
  faqs: { question: string; answer: string }[]
}
