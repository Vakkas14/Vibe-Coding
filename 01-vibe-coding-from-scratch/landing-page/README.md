# Modern 3D Landing Page

A responsive, animated personal landing page with interactive **3D effects** and **Light / Dark Mode**, built as part of **Step 1: Vibe Coding from Scratch**.

## Screenshots

### Hero Section (3D Cube & Holographic Cards)
![Modern 3D Landing Page Hero Screenshot](./screenshot.png)

### Learning Journey Section
![Modern 3D Landing Page Journey Screenshot](./screenshot-journey.png)

### Featured Projects Section
![Modern 3D Landing Page Projects Screenshot](./screenshot-projects.png)

> **Demo Recording:** [`demo.mp4`](./demo.mp4) — showcases the rotating 3D cube, mouse-tracking tilt cards, animations, and sections.

---

## How We Built This Project (Step by Step)

We followed the **Vibe Coding** workflow from the course summary:

1. **Idea** – Combine the **Personal Website** idea with the course task: *"Build a responsive landing page using an AI agent."*
2. **Project Setup** – Created a dedicated `landing-page/` folder under `01-vibe-coding-from-scratch/`.
3. **Specification (`SPEC.md`)** – Defined the core sections: sticky navbar, hero, 5-step learning sequence, projects showcase, and footer.
4. **Planning** – Planned a zero-dependency **HTML5, CSS3, and Vanilla JS** layout that opens directly in any browser.
5. **Building & Modernizing**
   - [`index.html`](./index.html) – Semantic sections, 3D hero scene, animated marquee, stats strip, 5-step roadmap cards, and live-styled project previews.
   - [`style.css`](./style.css) – Dark glassmorphism + matched Light Theme, ambient aurora orbs, 3D cube & orbital rings, grid overlay, responsive breakpoints, and `prefers-reduced-motion` support.
   - [`app.js`](./app.js) – `localStorage` Light/Dark mode toggle, top scroll-progress bar, `IntersectionObserver` scroll-reveal animations, interactive 3D hero tilt, and cursor-following card spotlight glow.
6. **Testing** – Verified layout, 3D mouse interactions, scrolling reveals, and responsive resizing in Chrome.
7. **Git & Version Control** – Committed each milestone cleanly and pushed to GitHub.

---

## Build Stages

### Stage 1 – Basic Layout (`index.html` & `style.css`)
- Sticky navigation bar with brand logo and links.
- Clean hero section, 5-step learning sequence grid, projects section, and footer.

### Stage 2 – Modern 3D & Animation Upgrade (`app.js` & `style.css`)
- Added **rotating 3D glass cube**, **spinning orbital rings**, and **floating holographic cards**.
- Added **mouse-tracking 3D tilt cards** with dynamic radial spotlight glare.
- Added **scroll-progress bar**, **infinite marquee**, **aurora background orbs**, and **scroll-reveal transitions**.
- Added live-styled UI preview cards for **HabitFlow** and the **3D Landing Page**.

### Stage 3 – Light & Dark Mode
- Added a **Light / Dark** toggle button in the sticky navbar.
- Styled both themes with matched glassmorphism, contrast, and 3D cube surfaces.
- Saved user preference in `localStorage` (`vibe_landing_theme_v1`).

### Stage 4 – Documentation & Save Progress with Git
- Verified in Chrome, captured screenshot, updated documentation, and pushed to GitHub.

---

## Documentation
- [SPEC.md](./SPEC.md) – Initial project specification.
- [Vibe_Coding_Project_Architecture.docx](../docs/Vibe_Coding_Project_Architecture.docx) – Master planning, architecture, and data schema document.

---

## How to Run It

1. Open [`index.html`](./index.html) in any web browser.
2. Move your mouse over the **3D hero cube** and **cards** to interact with the 3D tilt and glow effects.
3. Click **Light / Dark** in the top navigation bar to switch themes.
4. Scroll through the page to see the reveal animations and top progress bar, and resize the window to test mobile responsiveness.
