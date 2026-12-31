# Gen Z Activity Meetup App

A monorepo starter for the activity-first meetup app. The backend uses Django REST Framework and SimpleJWT; the frontend uses React, Vite, Tailwind CSS, and Axios.

## Project layout

```text
backend/                 Django project and API apps
frontend/                React/Vite application
postman/                 Importable API collection and local environment
```

## Local development

### Backend

From the repository root, create and activate a virtual environment, then install the backend dependencies:

```powershell
py -m venv backend\.venv
backend\.venv\Scripts\Activate.ps1
python -m pip install -r backend\requirements.txt
Copy-Item backend\.env.example backend\.env
python backend\manage.py migrate
python backend\manage.py runserver
```

The API development server runs at `http://127.0.0.1:8000`. SQLite is used by default.

### Frontend

In a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Vite serves the frontend at `http://localhost:5173`. Set `VITE_API_BASE_URL` in `frontend/.env.local` to override the default API base URL.

## API contract

The planned endpoint methods, paths, request bodies, and JWT token script are in [postman/Activity Meetup API.postman_collection.json](postman/Activity%20Meetup%20API.postman_collection.json). Import that collection and [postman/Local Dev.postman_environment.json](postman/Local%20Dev.postman_environment.json) into Postman. The collection groups requests into `01 - Auth & Profile`, `02 - Activities & Join`, and `03 - Chat & Safety`.

The Django apps and frontend feature folders are scaffolded for team ownership; endpoint implementations and UI flows can be added independently in those modules.

## Team workflow

Use `dev` as the integration branch. Start each feature branch from the latest `dev`, open pull requests back into `dev`, and merge `dev` into `main` after integration testing. Coordinate changes to shared files such as `backend/config/urls.py`, `frontend/src/App.jsx`, and dependency manifests.
