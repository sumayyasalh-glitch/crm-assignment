# CRM Assignment

This repository contains a MERN stack CRM application with separate backend and frontend folders.

## Project structure

- `crm-backend/` - Express API server, MongoDB connection, authentication, and customer management endpoints.
- `crm-frontend/` - React + Vite frontend dashboard, login/register flow, and customer CRUD UI.

## Prerequisites

- Node.js 18+ installed
- npm installed
- MongoDB Atlas or another MongoDB connection URI

## Environment variables

Create a `.env` file in `crm-backend/` with the following values:

```env
MONGO_URI=your-mongodb-uri
JWT_SECRET=your-secret-key
PORT=5000
```

## Install dependencies

From the repo root, install dependencies for both projects:

```powershell
cd C:\Users\surumi\Documents\assignments-mern
npm install
cd crm-backend
npm install
cd ..\crm-frontend
npm install
```

## Run the backend

From `crm-backend/`:

```powershell
cd crm-backend
npm run dev
```

The backend will start on the port defined in `.env` (commonly `5000`).

## Run the frontend

From `crm-frontend/`:

```powershell
cd crm-frontend
npm run dev
```

This starts the Vite development server. The frontend is configured to proxy API requests to the backend.

## Production build

To build the frontend for production:

```powershell
cd crm-frontend
npm run build
```

## Notes

- The root repository uses `.gitignore` to exclude `node_modules/` and environment files.
- The repo has been pushed to GitHub at `https://github.com/sumayyasalh-glitch/crm-assignment`.
