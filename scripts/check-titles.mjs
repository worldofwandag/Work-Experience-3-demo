// Checks that every Growth Playbook guide has its own page title.
//
// Start the site first (npm run dev), then in a second terminal run:
//   npm run check:titles
//
// Set BASE_URL if your site isn't on http://localhost:3000.

import { readFile } from 'node:fs/promises'

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000'
const guides = JSON.parse(await readFile(new URL('../data/guides.json', import.meta.url), 'utf8'))

async function titleFor(slug) {
  const response = await fetch(`${BASE_URL}/playbook/${slug}`)
  if (!response.ok) throw new Error(`/playbook/${slug} returned ${response.status}`)
  const html = await response.text()
  const match = html.match(/<title>([\s\S]*?)<\/title>/i)
  return match ? match[1].trim() : '(no title)'
}

let titles
try {
  titles = []
  for (let i = 0; i < guides.length; i += 10) {
    const batch = guides.slice(i, i + 10)
    titles.push(...(await Promise.all(batch.map(async (guide) => ({ slug: guide.slug, title: await titleFor(guide.slug) })))))
  }
} catch (error) {
  console.error(`Couldn't reach the site at ${BASE_URL}. Is npm run dev running?`)
  console.error(error.message)
  process.exit(1)
}

const bySlug = new Map()
for (const { slug, title } of titles) {
  if (!bySlug.has(title)) bySlug.set(title, [])
  bySlug.get(title).push(slug)
}

const duplicates = [...bySlug.entries()].filter(([, slugs]) => slugs.length > 1)
const duplicatePages = duplicates.reduce((total, [, slugs]) => total + slugs.length, 0)

console.log(`Checked ${titles.length} guides.`)

if (duplicates.length === 0) {
  console.log('No duplicate titles. Every guide has its own title.')
  process.exit(0)
}

console.log(`${duplicatePages} guides share a title with at least one other guide:\n`)
for (const [title, slugs] of duplicates) {
  console.log(`  "${title}" is used by ${slugs.length} guides, for example /playbook/${slugs[0]}`)
}
process.exit(1)
