import { cookies } from 'next/headers'

// Stand-in for real sign-in. There's one demo account: Maya Ellison,
// who owns Hollow Oak Yoga, a yoga studio in Bristol.
export const SESSION_COOKIE = 'calico-session'

export type Session = {
  name: string
  business: string
}

export async function getSession(): Promise<Session | null> {
  const cookieStore = await cookies()
  if (cookieStore.get(SESSION_COOKIE)?.value !== 'demo') return null
  return { name: 'Maya Ellison', business: 'Hollow Oak Yoga' }
}
