# 🏢 CNPJ DataHub

Web dashboard to search and analyse Brazilian company data (**CNPJ**, the national business registry). Users filter companies by state, city and business activity (CNAE), open company details, and upload lists of CNPJs for batch analysis with charts.

![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-0F172A?style=flat-square&logo=tailwindcss&logoColor=38BDF8)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?style=flat-square&logo=shadcnui&logoColor=white)

> This repository contains the **front-end**. The API it talks to lives in a separate private repository.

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
| UX | Sonner toasts, dnd-kit, next-themes |

## 🧱 Project structure

```
src/
├─ app/            # Pages: dashboard, login, register, forgot, configuration, routes
├─ components/     # Feature components (Dashboard, Analysis, Activity…) and ui/ (shadcn)
├─ context/        # Auth provider
├─ services/       # Axios instance and API calls
├─ hooks/  lib/  utils/
└─ main.tsx
```

## 🚀 Getting started

```bash
git clone https://github.com/LeoTolotti/app-cnpj-datahub.git
cd app-cnpj-datahub
pnpm install
```

Create a `.env` file:

```env
VITE_BACKEND_URL=http://localhost:3000
VITE_PREFIX=/api
```

```bash
pnpm dev
```

---

Built by [Leonardo Tolotti](https://www.linkedin.com/in/leonardotolotti).
