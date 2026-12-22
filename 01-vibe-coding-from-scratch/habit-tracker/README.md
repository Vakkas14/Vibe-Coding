# HabitFlow – Modern Habit Tracker App

A modern, single-user Habit Tracker web app built locally as part of **Step 1: Vibe Coding from Scratch**.

## Screenshot

![HabitFlow App Screenshot](./screenshot.png)

> **Demo Recording:** [`demo.mp4`](./demo.mp4) — shows the live Bento dashboard, progress ring, heatmap, and check-ins.

---

## How We Built This Project (Step by Step)

We followed the **Vibe Coding** workflow from the course summary:

1. **Idea** – Chose a small, single-user local app that solves an everyday problem (tracking daily habits and long-term consistency).
2. **Project Setup** – Created a dedicated `habit-tracker/` folder under `01-vibe-coding-from-scratch/`.
3. **Specification (`SPEC.md`)** – Wrote down the goal and core features (add, complete, track daily progress, delete).
4. **Planning** – Prepared a simple build plan using plain **HTML, CSS, and JavaScript** with `localStorage` for zero-setup persistence.
5. **Building & Modernizing**
   - [`index.html`](./index.html) – Bento-grid dashboard, SVG progress ring, heatmap container, smart composer, and filter chips.
   - [`style.css`](./style.css) – Refined Light & Dark themes, snap-fill squircle checkboxes, smooth transitions, and responsive breakpoints.
   - [`app.js`](./app.js) – Multi-day history tracking, streak calculation, 7-day consistency, 12-week heatmap, confetti burst at 100%, toast notifications, and JSON Import/Export with auto-migration.
   - [`sample-habits.json`](./sample-habits.json) – Medium realistic test dataset (8 habits across 40–75 days).
6. **Testing** – Verified in Chrome with realistic sample habits, checked Light/Dark mode, heatmap tooltips, streaks, and progress ring updates.
7. **Git & Version Control** – Built core version on `main`, practiced feature branches (`dark-theme`, `data-export`), merged cleanly, modernized to **HabitFlow**, and pushed to GitHub.

---

## Build Stages

### Stage 1 – Basic Layout (`index.html` & `style.css`)
- Clean header with title and today's date.
- Input box + **Add** button to add a new habit.
- List area to display habits.
- Daily progress summary.

### Stage 2 – Core Functionality (`app.js`)
- Add, complete/uncomplete, and delete habits.
- Update the daily progress bar and count automatically.
- Save and load habits using `localStorage`.

### Stage 3 – Polish, Branches & Testing
- Added **Dark Mode** on branch `dark-theme` and merged into `main`.
- Added **JSON Data Export** on branch `data-export` and merged into `main`.
- Tested in Chrome and captured screenshots.

### Stage 4 – Save Progress with Git
- Committed every working stage cleanly and pushed to GitHub.

### Stage 5 – HabitFlow Modernization
- Upgraded to a **Bento-Grid Dashboard** with SVG circular progress ring.
- Added **12-week GitHub-style activity heatmap**, **streaks**, and **7-day consistency**.
- Added **Time-of-Day filters**, **Category tags**, **JSON Import**, **confetti burst**, **toast notifications**, and `sample-habits.json`.

---

## Documentation
- [MODERNIZATION_REPORT.md](./MODERNIZATION_REPORT.md) – Research from modern habit trackers (Habitify, HabitKit, Streaks) and UI/animation upgrades.
- [FUNCTIONALITY_COMPARISON.md](./FUNCTIONALITY_COMPARISON.md) – Side-by-side comparison of **Previous vs. Updated Functionalities** and data schema changes.
- [Vibe_Coding_Project_Architecture.docx](../docs/Vibe_Coding_Project_Architecture.docx) – Master planning, architecture, and data schema document.

---

## How to Run It

1. Open [`index.html`](./index.html) in any web browser.
2. *(Optional)* Click **Import** and choose [`sample-habits.json`](./sample-habits.json) to load medium test data instantly.
3. Add habits with optional **Time of Day** and **Category**, or filter using the pill tabs.
4. Click the squircle checkbox to mark a habit completed and watch the **progress ring, streaks, and heatmap** update live.
5. Use **Dark Mode / Light Mode**, **Export JSON**, and **Import** anytime.
