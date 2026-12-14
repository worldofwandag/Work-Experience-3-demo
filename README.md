# Calico Growth Hub

Two things live in this repo:

- **The Calico website**: the public marketing site and the Growth Playbook.
- **The Calico Growth Hub**: the app Calico customers log into to follow their 12-week plan, check how they're pacing every Monday and read stories from businesses like theirs.

It's built with Next.js (App Router) and TypeScript.

## Running it locally

You need Node 24 or newer (there's an `.nvmrc`, so `nvm use` will pick it up).

```bash
npm install
npm run dev
```

The site runs at http://localhost:3000.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site in development mode |
| `npm run build` | Builds the site for production |
| `npm start` | Runs the production build (run `npm run build` first) |
| `npm run check:titles` | Checks every Growth Playbook guide has its own page title. Run it while the site is running |

## Screens

| Screen | Path |
| --- | --- |
| Home, Features, Pricing, About | `/`, `/features`, `/pricing`, `/about` |
| Contact | `/contact` |
| Growth Playbook | `/playbook` and `/playbook/[slug]` (200 guides) |
| Log in | `/login` |
| Growth Hub: My plan | `/hub/plan` |
| Growth Hub: Growth Analytics | `/hub/analytics` |
| Growth Hub: Customer stories | `/hub/stories` |

The Growth Hub has no real sign-in. Click **Log in** in the header, then **Enter the demo account**. You'll be logged in as Maya Ellison, owner of Hollow Oak Yoga, a yoga studio in Bristol. Visiting a `/hub` page while logged out takes you to the login page.

## How it fits together

```
app/                 Routes (App Router)
  (marketing)/       Features, pricing, about, contact and log in
  playbook/          The Growth Playbook
  hub/               The Growth Hub: My plan, Growth Analytics and customer stories
  actions/           Server Actions (the contact form and the demo login)
  api/content/       Content for the marketing pages
components/          Shared components, grouped by area
lib/calico-api.ts    The Calico API client. Every read goes through here
lib/types.ts         The shapes of the data
lib/session.ts       The demo login
data/                Seed data the API client loads on start-up
docs/designs/        Designs from the design team
scripts/             Helper scripts
```

## The Calico API

`lib/calico-api.ts` stands in for the real calico-api service. Every function returns a promise and waits a fixed amount of time before it resolves, the same as the real service. Some of the analytics calls are slow on purpose, because the real ones are.

Don't change this file. The real service behaves the same way, and the screens have to work against both.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).
