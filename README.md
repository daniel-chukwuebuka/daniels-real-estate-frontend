# Daniel’s Real Estate — Frontend

A modern, responsive property management platform for **Daniel’s Real Estate**, built with React, Vite, JavaScript, Tailwind CSS, React Router, Axios and Lucide React icons.

## Features

- Authentication: login, registration, forgot password, password reset, profile/settings, secure logout
- Dashboard: property, tenant, agent, income, payment and maintenance stats, revenue and occupancy charts, recent listings and activities
- Properties: add, view, edit, delete, search, filter, sort, paginate, photo upload, galleries, availability management
- Tenants: profiles, property assignment, leases and expiry tracking
- Agents: profiles, assigned areas/properties, listings and completed deals
- Rent & payments: paid, pending and overdue records, due dates, receipts, lease renewal reminders
- Maintenance: requests, assignment, priority, status, costs
- Documents: upload, search, download, delete, organised by property and tenant
- Reports: rental income, occupancy, outstanding rent, maintenance expenses, property performance, tenant activity
- Notifications and settings: roles, permissions and notification preferences
- Professional Unsplash property and people photography with lazy loading, alt text and fallbacks

The UI runs immediately with seeded demo data persisted in `localStorage`, and includes Axios service files ready for a FastAPI backend.

## Folder structure

```text
daniels-real-estate-frontend/
├── public/
├── src/
│   ├── assets/        # Seed data and image URLs
│   ├── components/    # Reusable UI components
│   ├── context/       # App state provider
│   ├── hooks/         # Custom hooks
│   ├── layouts/       # Sidebar application layout
│   ├── pages/         # Auth, dashboard, properties, management, reports
│   ├── routes/        # React Router route definitions
│   ├── services/      # Axios API services for FastAPI
│   ├── utils/         # Formatting helpers
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

Demo login: use the prefilled email and any password with at least 6 characters.

## Backend integration

Set `VITE_API_BASE_URL` in `.env` to your FastAPI base URL, for example:

```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

Service files in `src/services/` cover auth, properties, tenants, agents, payments, maintenance, documents and notifications. The Axios client attaches the saved bearer token automatically.

## Build

```bash
npm run build
npm run preview
```

## Full-stack integration

The frontend is integrated with the Daniel’s Real Estate FastAPI backend:
Axios base URL from `VITE_API_BASE_URL`, JWT access/refresh handling with automatic
refresh on 401 and expired-session redirect to login, real register/login/logout/
password-reset, protected routes, and properties, tenants, agents, payments,
maintenance, documents, notifications and dashboard statistics synced with the API.
Role-based navigation hides manager pages from tenants; the backend enforces
permissions and record ownership regardless of the UI.

Run the backend on port 8000 first, then `npm run dev`.
