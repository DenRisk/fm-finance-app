# Personal Finance App

My solution to the Frontend Mentor challenge “Personal finance app”, built with Next.js, React, TypeScript, Tailwind CSS and TanStack Query.

**Live:** https://denrisk.github.io/fm-finance-app/

## Features

- **Overview** of balance, income, expenses, pots, budgets, latest transactions and recurring bills
- **Transactions** with search, sorting (latest, oldest, A–Z, Z–A, highest, lowest), category filter and pagination
- **Budgets** with a spending chart, progress per category and the latest spending; add, edit and delete budgets
- **Pots** with savings progress; add money, withdraw, add, edit and delete pots (the current balance updates with every move)
- **Recurring bills** with paid, upcoming and due-soon status, search and sorting
- Changes to budgets, pots and the balance are kept in the browser (localStorage)
- Responsive from phone to desktop, keyboard-accessible dialogs and menus

The sample data ends in August 2024, so “this month” and “due soon” are measured from the newest transaction.

## Run locally

```bash
npm install
npm run dev
```

`npm run build` creates a static export in `out/`. GitHub Pages builds with `PAGES_BASE_PATH=/fm-finance-app`.
