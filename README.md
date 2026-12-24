# Campus Event Registration System

[Open the live app on Render](https://fsd3-mt2-q174.onrender.com/)

Create and delete campus events, register students, and view registration details. The dashboard shows totals for events and registrations.

Built with React, Vite, Tailwind CSS, Node.js, Express, MongoDB and Mongoose.

## Run locally

Install Node.js 22.12+ with npm. Start MongoDB locally or use MongoDB Atlas. The app uses the `CampusEventDB` database.

**1. Set up the backend** in PowerShell from the repository root.

```powershell
cd backend
npm ci
if (!(Test-Path .env)) { Copy-Item .env.example .env }
```

For Atlas, set `MONGODB_URI` in `backend/.env` before running `npm start`. The API defaults to port `3000`.

**2. Start the frontend** in a second PowerShell terminal from the repository root.

```powershell
cd frontend
npm ci
if (!(Test-Path .env)) { Copy-Item .env.example .env }
npm run dev
```

Open the URL printed by Vite. If you change the backend port, update `API_PROXY_TARGET` in `frontend/.env` to match.

## Deploy on Render

Create a Node web service from `main` at the repository root. Express serves both the React build and the API.

| Setting | Value |
| --- | --- |
| Build command | `npm ci --prefix backend && npm ci --prefix frontend --include=dev && npm run build --prefix frontend` |
| Start command | `npm start --prefix backend` |
| Environment variable | `MONGODB_URI` set to your Atlas connection string |
