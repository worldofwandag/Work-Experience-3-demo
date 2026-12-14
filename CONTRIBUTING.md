# Contributing

Thanks for picking up work on the Growth Hub. This page covers how to set up your copy, how to branch, and what a reviewer looks for.

## How to work on a ticket

1. **Fork this repo** to your own GitHub account, then clone your fork.
2. **Branch from your fork's `main`.** Use the branch name the ticket gives you, or `fix/short-name`, `feat/short-name` or `perf/short-name`, lowercase with hyphens.
3. Make your change and check it by hand in the browser (the ticket says what to check).
4. **Open the pull request in your own fork, with the base set to your fork's `main`.** Don't open it against Calico's repo.
5. A maintainer reviews it. Address the feedback by pushing more commits to the same branch. Don't open a new pull request for revisions.
6. Once it's approved, you can merge it into your fork's `main` or close it.

Each ticket stands on its own. Always branch from `main`, not from another ticket's branch.

## Pull requests

- **One pull request per ticket.** Don't bundle unrelated changes; they'll be sent back.
- **Use the title the ticket gives you.**
- **Fill in the PR template.** Say what changed, why, and how you tested it.
- **Include evidence.** Screenshots for anything visual, before and after numbers for anything measurable.
- **Run `npm run build` before you open the pull request.** It has to pass.
- Keep commits focused, with clear messages.

## What a reviewer checks

- The change does what the ticket asks, and nothing else.
- Nothing else got worse. Every screen still loads and looks the same.
- The code follows the patterns already in the repo. If something similar already exists, reuse it.
- No leftover `console.log`, commented-out blocks or stray files.
- The PR description is clear enough that someone could understand the change without reading every line.

## Things to know

- `lib/calico-api.ts` stands in for the real API. Don't change it.
- There is no linter in this repo. Keep to the style of the file you're editing.
