# ProxiRent

Find rentals near you anywhere in the US, with roommate shortlists and landlord listings.

## Tech stack

Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui (Base UI), ESLint, Prettier and Vitest.

## Getting started

### Requirements

- Node.js 22 or newer
- npm. Use npm only, not yarn or pnpm.

### Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Scripts

| Script                 | What it does                                          |
| ---------------------- | ----------------------------------------------------- |
| `npm run dev`          | Start the dev server at http://localhost:3000         |
| `npm run build`        | Build the app for production                          |
| `npm start`            | Serve the production build (run `build` first)        |
| `npm run lint`         | Lint with ESLint                                      |
| `npm run typecheck`    | Generate Next.js route types, then run `tsc --noEmit` |
| `npm test`             | Run the Vitest tests once                             |
| `npm run test:watch`   | Run Vitest in watch mode                              |
| `npm run format`       | Format all files with Prettier                        |
| `npm run format:check` | Check formatting without changing files               |

## Adding UI components

Add shadcn/ui components with the CLI. For example:

```bash
npx shadcn@latest add card
```

New components go in `components/ui/`.
