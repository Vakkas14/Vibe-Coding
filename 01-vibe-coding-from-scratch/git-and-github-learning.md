# Git and GitHub Learning

## What This Course Teaches About Git

From Section 8 of the Vibe Coding course summary ([README.md](./README.md)):

- **Purpose:** Save your project's progress and return to an earlier working version if something breaks.
- **Three Key Terms:**
  - **Commit:** Saves a snapshot of the current state of your project.
  - **Branch:** Creates a separate line of work so you can try changes safely.
  - **Rollback:** Returns your project to an earlier saved state.
- **Main Rule:** *Whenever something works correctly, commit it.*

> **Note:** **Git** runs locally on your computer to track versions. **GitHub** is the online platform where you store a backup of your Git repository, share it, and sync across devices.

---

## Step-by-Step: How to Use Git & GitHub

### 1. Initialize Git in Your Project Folder
Run this inside your project folder (or ask Antigravity to do it):
```powershell
git init
```

### 2. Stage Your Files
Choose which files to include in the snapshot:
```powershell
git add .
```

### 3. Commit Your Changes
Save a checkpoint with a clear message:
```powershell
git commit -m "Initial working version"
```

### 4. Check Your Status and History Anytime
```powershell
git status
git log --oneline
```

### 5. Create a Branch for a New Feature
Keep `main` safe while working on a new feature:
```powershell
git checkout -b dark-theme
```
When the feature works, merge it back into `main`:
```powershell
git checkout main
git merge dark-theme
```

### 6. Connect and Push to GitHub
Create a new empty repository on [github.com](https://github.com) first, then run:
```powershell
git remote add origin https://github.com/<your-username>/<repo-name>.git
git branch -M main
git push -u origin main
```

### 7. Save Future Changes
Repeat these three commands after each working change:
```powershell
git add .
git commit -m "Describe what changed"
git push
```

### 8. Rollback If Something Breaks
- Undo uncommitted edits in a specific file:
  ```powershell
  git checkout -- <filename>
  ```
- Go back to an earlier commit: check `git log --oneline` to find the commit ID, and ask Antigravity to safely revert to that commit.
