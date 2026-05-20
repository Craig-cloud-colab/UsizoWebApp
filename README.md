# UsizoWebApp

App-like web project, fully separate from RAF.

Stack:
- React + TypeScript + Vite
- Tailwind CSS v4
- React Router
- PWA via vite-plugin-pwa
- Vitest + Testing Library
- ESLint + Prettier + Husky + lint-staged

## Run

```bash
npm install
npm run dev
```

## Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
npm run test
npm run test:run
npm run format
npm run format:check
```

## PWA Install

1. Run `npm run dev`.
2. Open the site in Chrome or Safari on mobile.
3. Use browser install/add-to-home-screen.
4. Launch from home screen for standalone app behavior.

## Environment

Copy `.env.example` to `.env.local` and set your values.

```bash
cp .env.example .env.local
```
