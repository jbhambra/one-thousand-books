# Claude.md

This file provides guidance to Claude Code when working with code in this repository.

## Commands

- `npm run dev` — Next.js dev server (`next dev`)
- `npm run build` — production build (`next build`)
- `npm run start` — serve the production build (`next start`)
- `npm run lint` — ESLint (`eslint`)

There is no test runner and no typecheck script. `next build` runs TypeScript checks, and `npx tsc --noEmit` runs them on their own. Lint is run with `npm run lint`.

## What this is
 A single page Next.js (App Router) React app that shows books we have read and may make recommendations based on it.
 
## Architecture

### Theming

Colors are tokens in `app/globals.css`
