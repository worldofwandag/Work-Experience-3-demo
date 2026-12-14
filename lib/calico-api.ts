// Calico API client.
//
// The Growth Hub talks to this file the same way it would talk to the real
// calico-api service. Every function returns a promise and resolves after a
// fixed delay that matches how long the real service takes. Data is loaded
// from /data once and kept in memory, so saves last until the server restarts.
//
// Don't change this file in a ticket. The real service behaves the same way,
// and the screens have to work against both.

import guidesSeed from '@/data/guides.json'
import storiesSeed from '@/data/stories.json'
import accountSeed from '@/data/account.json'
import marketingSeed from '@/data/marketing.json'
import type {
  AnalyticsSummary,
  FeaturesContent,
  Guide,
  HomeContent,
  Plan,
  PlanAction,
  PlanWeek,
  PricingContent,
  SourcePoint,
  Story,
  WeeklyPoint,
} from './types'

const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value))

const db = {
  guides: clone(guidesSeed) as Guide[],
  stories: clone(storiesSeed) as Story[],
  plan: clone(accountSeed.plan) as Plan,
  messages: [] as { name: string; email: string; message: string }[],
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// ---------- Growth Playbook ----------

export async function getGuides(): Promise<Guide[]> {
  await wait(20)
  return clone(db.guides)
}

export async function getGuide(slug: string): Promise<Guide | null> {
  await wait(20)
  const guide = db.guides.find((g) => g.slug === slug)
  return guide ? clone(guide) : null
}

// ---------- Customer stories ----------

export async function getStories(): Promise<Story[]> {
  await wait(120)
  return clone(db.stories)
}

// ---------- Growth Analytics ----------
// The analytics service is slow. These delays are deliberate.

export async function getAnalyticsSummary(): Promise<AnalyticsSummary> {
  await wait(300)
  return clone(accountSeed.summary) as AnalyticsSummary
}

export async function getWeeklyNewCustomers(): Promise<WeeklyPoint[]> {
  await wait(1000)
  return clone(accountSeed.weekly)
}

export async function getCustomerSources(): Promise<SourcePoint[]> {
  await wait(2000)
  return clone(accountSeed.sources)
}

export async function getPlanProgress(): Promise<PlanWeek[]> {
  await wait(4000)
  return clone(accountSeed.progress)
}

// ---------- Plan ----------

export async function getPlan(): Promise<Plan> {
  await wait(150)
  return clone(db.plan)
}

export async function getThisWeeksActions(): Promise<PlanAction[]> {
  await wait(1500)
  return clone(accountSeed.thisWeek)
}

// ---------- Marketing pages ----------

export async function getHomeContent(): Promise<HomeContent> {
  await wait(400)
  return clone(marketingSeed.home)
}

export async function getFeaturesContent(): Promise<FeaturesContent> {
  await wait(400)
  return clone(marketingSeed.features)
}

export async function getPricingContent(): Promise<PricingContent> {
  await wait(400)
  return clone(marketingSeed.pricing)
}

// ---------- Contact ----------

export async function sendContactMessage(input: { name: string; email: string; message: string }) {
  await wait(400)
  db.messages.push(input)
  console.log(`[calico-api] contact message from ${input.email}`)
  return clone(input)
}
