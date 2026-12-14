import type { Goal } from './types'

export const GOAL_LABELS: Record<Goal, string> = {
  reviews: 'Reviews',
  referrals: 'Referrals',
  retention: 'Retention',
}

export const INDUSTRY_LABELS: Record<string, string> = {
  clinics: 'Clinics',
  studios: 'Studios',
  cafes: 'Cafes and bakeries',
  shops: 'Shops',
}

export function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(value))
}
