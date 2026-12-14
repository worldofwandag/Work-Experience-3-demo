import { NextResponse } from 'next/server'
import { getFeaturesContent, getHomeContent, getPricingContent } from '@/lib/calico-api'

// Content for the marketing pages, fetched by the browser.
export async function GET(_request: Request, { params }: { params: Promise<{ page: string }> }) {
  const { page } = await params

  if (page === 'home') return NextResponse.json(await getHomeContent())
  if (page === 'features') return NextResponse.json(await getFeaturesContent())
  if (page === 'pricing') return NextResponse.json(await getPricingContent())

  return NextResponse.json({ error: 'Not found' }, { status: 404 })
}
