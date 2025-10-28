# Book Inventory (MERN)

This repository contains a simple Book Inventory application built on the MERN stack (MongoDB, Express, React, Node). It includes an Express + Mongoose backend and a React frontend (Vite).

Repository layout

- backend/ — Express server, Mongoose models, routes
- frontend/ — Vite + React frontend app

Quick start (Windows PowerShell)

1) Start MongoDB locally or set up Atlas. Default DB name: `book_inventory`.

2) Backend

```powershell
cd C:\fizaan_mern\backend
npm install
# Copy the env example (there is a fizaan-named example in the repo)
Copy-Item .env.fizaan.example .env
npm run dev
```

This will start the backend on the port defined in `.env` (default 5000). API endpoints are under `/api/books`.

3) Frontend

```powershell
cd C:\fizaan_mern\frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal (typically `http://localhost:5173`). The frontend communicates with the backend at the address defined by `VITE_API_BASE` in `frontend/src/api.js` (defaults to `http://localhost:5000`).

Notes
- The backend example env file was renamed to `.env.fizaan.example` per request — copy it to `.env` before starting the server.
- Some files were renamed to include a `_fizaan` suffix (model and components). The app imports the renamed files and stubs/proxies exist so behavior is unchanged.
- If you want the frontend to use Create React App instead of Vite, or to switch to Next.js, I can help migrate.

Git & submission

1. Create a git repo and commit the files:

```powershell
cd C:\fizaan_mern
git init
git add .
git commit -m "Initial MERN book-inventory project"
```

2. Create a repository on GitHub and push (replace `<your-repo-url>`):

```powershell
git remote add origin <your-repo-url>
git branch -M main
git push -u origin main
```

If you'd like, I can generate the exact git commands and a suggested commit message, or prepare a zipped release.

Done by: Your workspace automated assistant — project skeleton, routes, frontend components, and README.
