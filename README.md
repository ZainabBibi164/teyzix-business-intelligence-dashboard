# TEYZIX CORE BI Dashboard

A professional business intelligence dashboard built with React, Vite, Zustand, Axios, and Recharts.

## Features

- Sidebar navigation and executive header
- KPI overview cards for revenue, customers, orders, growth, and conversion
- Interactive charts: line, bar, area, and pie visualizations
- Searchable, sortable, filterable customer data table with pagination
- Light and dark theme support with theme persistence
- Mock API data fetching with loading and error states
- Responsive design across desktop, tablet, and mobile

## Local setup

```bash
npm install
npm run dev
```

Visit `http://localhost:5173` to preview the dashboard.

## Build

```bash
npm run build
```

## Project structure

- `src/App.jsx` — main dashboard composition
- `src/components/` — reusable UI components
- `src/store/useDashboardStore.js` — Zustand state management and data fetching
- `public/mock-api/dashboard.json` — mock API data source
