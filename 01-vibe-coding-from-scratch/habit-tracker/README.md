# Habit Tracker App

A simple, single-user Habit Tracker web app built locally as part of **Step 1: Vibe Coding from Scratch**.

## Screenshot

![Habit Tracker App Screenshot](./screenshot.png)

---

## How We Built This Project (Step by Step)

We followed the **Vibe Coding** workflow from the course summary:

1. **Idea** – Chose a small, single-user local app that solves an everyday problem (tracking daily habits).
2. **Project Setup** – Created a dedicated `habit-tracker/` folder for the project.
3. **Specification (`SPEC.md`)** – Wrote down the goal and core features (add, complete, track daily progress, delete).
4. **Planning** – Prepared a simple build plan using plain **HTML, CSS, and JavaScript** with `localStorage` for saving habits locally (zero extra setup required).
5. **Building**
   - [`index.html`](./index.html) – App structure (date header, progress card, add-habit form, habit list, empty state).
   - [`style.css`](./style.css) – Clean card layout, contrasting **Add** button, completed habit styling, and smooth progress bar.
   - [`app.js`](./app.js) – Interactive logic for adding, toggling, deleting habits, calculating daily progress, and persisting data with `localStorage`.
6. **Testing** – Opened `index.html` in a browser to test adding, checking off, deleting, and refreshing the page.
7. **Git & Version Control** – Initialized Git, committed the working version, organized it under `01-vibe-coding-from-scratch/`, and pushed it to GitHub.

---

## Build Stages

### Stage 1 – Basic Layout (`index.html` & `style.css`)
- Clean header with title and today's date.
- Input box + **Add** button to add a new habit.
- List area to display habits.
- Daily progress summary (e.g., `2 / 5 completed`).

### Stage 2 – Core Functionality (`app.js`)
- Add a new habit.
- Mark/unmark a habit as completed for today.
- Delete a habit.
- Update the daily progress bar and count automatically.
- Save and load habits using `localStorage`.

### Stage 3 – Polish & Testing
- Test adding, completing, deleting, and refreshing the page.
- Fix any visual or functional issues.

### Stage 4 – Save Progress with Git
- Initialize Git in `habit-tracker/` and make the first commit once everything works.

---

## How to Run It

1. Open [`index.html`](./index.html) in any web browser.
2. Type a habit in the input box and click **Add**.
3. Check the box next to a habit to mark it completed for today.
4. Click **Delete** to remove a habit.
5. Refresh the page anytime — your habits are saved automatically in your browser's `localStorage`.
