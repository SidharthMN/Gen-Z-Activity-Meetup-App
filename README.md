# Gen Z Activity Meetup App

# Gen Z Activity Meetup App

A monorepo starter for the activity-first meetup app. The backend uses Django REST Framework and SimpleJWT; the frontend uses React, Vite, Tailwind CSS, and Axios.

## Project layout

```text
backend/                 Django project and API apps
frontend/                React/Vite application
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


This repository contains the Django/React monorepo structure. Implementation files are currently placeholders.

## Branch workflow

- `main` is the stable branch.
- `dev` is the shared integration branch.
- Do not commit or push directly to `main` or `dev`. Work on a feature branch and use GitHub pull requests.

### Start a feature

Run these commands from the repository root:

```powershell
git switch dev
git pull origin dev
git switch -c feat/short-task-name
```

Make changes in your assigned files. Before committing, check what will be included:

```powershell
git status
git add path\to\changed-file
git commit -m "feat: describe the change"
git push -u origin feat/short-task-name
```

Replace `path\to\changed-file` with the file or files you changed. Use `git add .` only after checking `git status` to ensure you are not including unrelated files.

### Merge a feature into `dev` on GitHub

1. Open the repository on GitHub and select **Pull requests** → **New pull request**.
2. Set **base** to `dev` and **compare** to your `feat/...` branch.
3. Review the changed files, request a teammate review, and merge the pull request into `dev`.
4. After it is merged, sync your local integration branch:

   ```powershell
   git switch dev
   git pull origin dev
   ```

### Promote tested changes from `dev` to `main` on GitHub

Only promote after the team has integrated and tested the changes on `dev`.

1. In **Pull requests** → **New pull request**, set **base** to `main` and **compare** to `dev`.
2. Review the full pull request and wait for the required approvals and checks.
3. Merge the pull request into `main` on GitHub.
4. Update your local branches when needed:

   ```powershell
   git switch dev
   git pull origin dev
   git switch main
   git pull origin main
   ```

If `dev` is not offered as a comparison branch, confirm that its pull request has been merged and that the branch exists on GitHub.
