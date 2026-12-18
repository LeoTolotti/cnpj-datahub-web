# 🏢 CNPJ DataHub

Web dashboard to search and analyse Brazilian company data (**CNPJ**, the national business registry). Users filter companies by state, city and business activity (CNAE), open company details, and upload lists of CNPJs for batch analysis with charts.

[![CI](https://github.com/LeoTolotti/cnpj-datahub-web/actions/workflows/ci.yml/badge.svg)](https://github.com/LeoTolotti/cnpj-datahub-web/actions/workflows/ci.yml)
![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-0F172A?style=flat-square&logo=tailwindcss&logoColor=38BDF8)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?style=flat-square&logo=shadcnui&logoColor=white)

> This repository contains the **front-end**. The API it talks to lives in a separate private repository.

### 🔗 [Live demo](https://leotolotti.github.io/cnpj-datahub-web/)

The demo runs without the backend: a mock API answers in the browser with **fictional** companies. Sign in with any email and password.

## ✨ Features

- 🔐 Authentication: login, registration and password recovery, with protected routes
- 🔎 Company search filtered by **state**, **city** and **CNAE**, in a sortable, paginated table
- 🗂️ Company detail dialog with registration status badge
- 📤 **Batch analysis**: upload a CSV of CNPJs and follow the processing job
- 📊 Charts for the analysed set: companies by neighbourhood, share capital, company age and totals
- 🌗 Light/dark theme, responsive sidebar layout

## 🛠 Tech stack

| Area | Libraries |
|---|---|
| Framework | React 19, Vite, React Router 7 |
| Language | TypeScript |
| UI | Tailwind CSS 4, shadcn/ui (Radix UI), Lucide and Tabler icons |
| Data | TanStack Table, Recharts, Axios (JWT interceptor) |
| Validation | Zod |
| Testing | Vitest, Testing Library, MSW handlers |
| UX | Sonner toasts, dnd-kit, next-themes |

## 🧱 Project structure

```
src/
├─ app/            # Pages: dashboard, login, register, forgot, configuration, routes
├─ components/     # Feature components (Dashboard, Analysis, Activity…) and ui/ (shadcn)
├─ context/        # Auth provider
├─ services/       # Axios instance and API calls
├─ mocks/          # Fictional data and mock API used by the demo mode and tests
├─ hooks/  lib/  utils/
└─ main.tsx
```

## 🚀 Getting started

```bash
git clone https://github.com/LeoTolotti/cnpj-datahub-web.git
cd cnpj-datahub-web
pnpm install
```

Run it without a backend, with fictional data:

```bash
pnpm dev:demo
```

Or point it to the API: copy `.env.example` to `.env`, set `VITE_BACKEND_URL` and `VITE_PREFIX`, then run `pnpm dev`.

| Script | What it does |
|---|---|
| `pnpm dev` / `pnpm dev:demo` | Start with the real API / with the mock API |
| `pnpm test` | Unit and component tests |
| `pnpm lint` / `pnpm typecheck` | ESLint and TypeScript |
| `pnpm build` / `pnpm build:demo` | Production build |

GitHub Actions runs lint, typecheck, tests and the build on every push, and deploys the demo to GitHub Pages.

## 🧠 Technical decisions

- **shadcn/ui on Radix** for accessible components that live in the repo and can be adapted, instead of a closed component library.
- **TanStack Table** for sorting, column visibility and cursor-based "load more" over large result sets.
- **Demo mode with an in-memory axios adapter**: the same mock handlers serve the public demo and the tests. A service worker was tried first, but some browsers and webviews refuse to register one.
- **Typed API layer** (`src/services`): every response the UI reads has a type, with no `any` left.

## ⚠️ Known limitations

- **The backend is private**: outside demo mode the app needs that API to run.
- **Favorites and History tabs are placeholders.**
- **The auth token is stored in `localStorage`**, which an XSS bug could read; an httpOnly cookie set by the API would be safer.
- **One JavaScript bundle of about 1.3 MB**: no route-based code splitting yet.
- **Analysis jobs are refreshed by hand** (refresh button), not polled or pushed.
- **Tests cover the helpers, search and login**; the analysis charts and the company dialog are not covered yet.
- **The interface is in Portuguese only.**

## 🔮 Roadmap

- Finish Favorites and History
- Code-split routes and charts
- Poll running analysis jobs and notify when they finish
- Move the token to an httpOnly cookie
- Tests for the analysis flow

## 📄 License

MIT. See [LICENSE](LICENSE).

---

Built by [Leonardo Tolotti](https://www.linkedin.com/in/leonardotolotti).
