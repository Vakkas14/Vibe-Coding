// Light / Dark Theme Toggle
const THEME_KEY = "vibe_landing_theme_v1";
const themeToggle = document.getElementById("theme-toggle");

function applyLandingTheme(theme) {
  const isLight = theme === "light";
  document.body.classList.toggle("light", isLight);
  if (themeToggle) {
    themeToggle.textContent = isLight ? "Dark" : "Light";
  }
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = document.body.classList.contains("light") ? "dark" : "light";
    localStorage.setItem(THEME_KEY, next);
    applyLandingTheme(next);
  });
}

applyLandingTheme(localStorage.getItem(THEME_KEY) || "dark");

// Scroll Progress Bar
const scrollProgress = document.getElementById("scroll-progress");
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = `${percent}%`;
});

// Scroll Reveal Animations
const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);
revealElements.forEach((el) => revealObserver.observe(el));

// Interactive 3D Hero Stage Tilt
const heroScene = document.getElementById("hero-scene");
const sceneStage = document.getElementById("scene-stage");

if (heroScene && sceneStage) {
  heroScene.addEventListener("mousemove", (e) => {
    const rect = heroScene.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    sceneStage.style.transform = `rotateY(${x * 26}deg) rotateX(${-y * 26}deg)`;
  });

  heroScene.addEventListener("mouseleave", () => {
    sceneStage.style.transform = "rotateY(0deg) rotateX(0deg)";
  });
}

// 3D Tilt + Dynamic Spotlight Glow on Cards
const tiltCards = document.querySelectorAll(".tilt-card");
tiltCards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    const px = relX / rect.width - 0.5;
    const py = relY / rect.height - 0.5;

    card.style.setProperty("--mx", `${relX}px`);
    card.style.setProperty("--my", `${relY}px`);
    card.style.transform = `perspective(900px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg) translateY(-4px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg) translateY(0px)";
  });
});
