# Campus Event Registration System

Manage campus events and register students for them. The dashboard shows event and registration totals. The frontend uses React and Vite. The backend uses Express and Mongoose with the `CampusEventDB` MongoDB database.

## Run locally

Start MongoDB or use an existing MongoDB connection. In PowerShell, run the backend from the repository root.

```powershell
cd backend
npm ci
Copy-Item .env.example .env
npm start
```

Set `MONGODB_URI` in `backend/.env` if your database runs at a different address. In a second terminal, run the frontend from the repository root.

```powershell
cd frontend
npm ci
Copy-Item .env.example .env
npm run dev
```

Open the URL printed by Vite. Set `API_PROXY_TARGET` in `frontend/.env` if the backend uses a different port.

## Render

Use a Node web service with the repository root as its working directory. The backend serves the built frontend and REST API from the same URL.

| Setting | Value |
| --- | --- |
| Build command | `npm ci --prefix backend && npm ci --prefix frontend && npm run build --prefix frontend` |
| Start command | `npm start --prefix backend` |
| Environment variable | Set `MONGODB_URI` to the hosted MongoDB connection string in Render |
