# Gen Z Activity Meetup App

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
