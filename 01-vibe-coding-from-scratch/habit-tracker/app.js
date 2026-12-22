const STORAGE_KEY = "vibe_coding_habits_v1";
const THEME_STORAGE_KEY = "vibe_coding_theme_v1";
const RING_CIRCUMFERENCE = 2 * Math.PI * 50;

const todayDateEl = document.getElementById("today-date");
const themeToggleBtn = document.getElementById("theme-toggle");
const exportBtn = document.getElementById("export-btn");
const importTrigger = document.getElementById("import-trigger");
const importFile = document.getElementById("import-file");

const ringFillEl = document.getElementById("ring-fill");
const ringPercentEl = document.getElementById("ring-percent");
const progressTextEl = document.getElementById("progress-text");
const progressMessageEl = document.getElementById("progress-message");
const bestStreakEl = document.getElementById("best-streak");
const weeklyRateEl = document.getElementById("weekly-rate");
const heatmapGridEl = document.getElementById("heatmap-grid");

const habitForm = document.getElementById("habit-form");
const habitInput = document.getElementById("habit-input");
const habitTimeInput = document.getElementById("habit-time");
const habitCategoryInput = document.getElementById("habit-category");
const filterChips = document.querySelectorAll(".filter-chip");
const habitList = document.getElementById("habit-list");
const emptyState = document.getElementById("empty-state");
const toastEl = document.getElementById("toast");

let activeFilter = "all";
let lastPercent = 0;

function toDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getTodayKey() {
  return toDateKey(new Date());
}

function formatTodayDate() {
  return new Date().toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function normalizeHabit(raw) {
  const dates = Array.isArray(raw.completedDates)
    ? [...new Set(raw.completedDates)]
    : raw.completedDate
      ? [raw.completedDate]
      : [];

  return {
    id: raw.id || (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())),
    name: String(raw.name || "").trim(),
    timeOfDay: raw.timeOfDay || "anytime",
    category: raw.category || "personal",
    completedDates: dates,
  };
}

function loadHabits() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.map(normalizeHabit).filter((h) => h.name) : [];
  } catch {
    return [];
  }
}

function saveHabits() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

function getHabitStreak(habit) {
  const set = new Set(habit.completedDates);
  const cursor = new Date();
  if (!set.has(toDateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  let streak = 0;
  while (set.has(toDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function getBestStreakAll() {
  if (habits.length === 0) return 0;
  return Math.max(...habits.map(getHabitStreak), 0);
}

function getWeeklyConsistency() {
  if (habits.length === 0) return 0;
  let totalPossible = habits.length * 7;
  let totalDone = 0;
  for (let i = 0; i < 7; i += 1) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = toDateKey(d);
    habits.forEach((h) => {
      if (h.completedDates.includes(key)) totalDone += 1;
    });
  }
  return Math.round((totalDone / totalPossible) * 100);
}

function renderHeatmap() {
  heatmapGridEl.innerHTML = "";
  const totalDays = 84; // 12 weeks
  const today = new Date();

  for (let i = totalDays - 1; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = toDateKey(d);
    const doneCount = habits.filter((h) => h.completedDates.includes(key)).length;
    const ratio = habits.length > 0 ? doneCount / habits.length : 0;

    let level = 0;
    if (doneCount > 0) {
      if (ratio >= 1) level = 4;
      else if (ratio >= 0.7) level = 3;
      else if (ratio >= 0.35) level = 2;
      else level = 1;
    }

    const cell = document.createElement("div");
    cell.className = `heat-cell lvl-${level}`;
    cell.title = `${key}: ${doneCount}/${habits.length} completed`;
    heatmapGridEl.appendChild(cell);
  }
}

function fireConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#4f46e5", "#10b981", "#22d3ee", "#f59e0b", "#ec4899"];
  const pieces = Array.from({ length: 65 }, () => ({
    x: Math.random() * canvas.width,
    y: -10 - Math.random() * 60,
    vx: (Math.random() - 0.5) * 5,
    vy: 3 + Math.random() * 4,
    size: 5 + Math.random() * 5,
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * Math.PI,
  }));

  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += 0.12;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    });
    frame += 1;
    if (frame < 110) requestAnimationFrame(animate);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  animate();
}

let habits = loadHabits();
const todayKey = getTodayKey();

function render() {
  const filtered =
    activeFilter === "all"
      ? habits
      : habits.filter((h) => h.timeOfDay === activeFilter);

  habitList.innerHTML = "";

  filtered.forEach((habit, idx) => {
    const isCompleted = habit.completedDates.includes(todayKey);
    const streak = getHabitStreak(habit);

    const li = document.createElement("li");
    li.className = `habit-item${isCompleted ? " completed" : ""}`;
    li.style.animationDelay = `${Math.min(idx * 35, 250)}ms`;

    const checkBtn = document.createElement("button");
    checkBtn.type = "button";
    checkBtn.className = "check-btn";
    checkBtn.textContent = "✓";
    checkBtn.setAttribute("aria-label", `Toggle "${habit.name}"`);
    checkBtn.addEventListener("click", () => toggleHabit(habit.id));

    const body = document.createElement("div");
    body.className = "habit-body";

    const nameEl = document.createElement("div");
    nameEl.className = "habit-name";
    nameEl.textContent = habit.name;

    const tags = document.createElement("div");
    tags.className = "habit-tags";

    const timeTag = document.createElement("span");
    timeTag.className = "tag";
    timeTag.textContent = habit.timeOfDay;

    const catTag = document.createElement("span");
    catTag.className = "tag";
    catTag.textContent = habit.category;

    tags.appendChild(timeTag);
    tags.appendChild(catTag);
    body.appendChild(nameEl);
    body.appendChild(tags);

    const streakBadge = document.createElement("span");
    streakBadge.className = "streak-badge";
    streakBadge.textContent = `${streak}d streak`;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-delete";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => deleteHabit(habit.id));

    li.appendChild(checkBtn);
    li.appendChild(body);
    li.appendChild(streakBadge);
    li.appendChild(deleteBtn);
    habitList.appendChild(li);
  });

  const total = habits.length;
  const completedCount = habits.filter((h) => h.completedDates.includes(todayKey)).length;
  const percent = total === 0 ? 0 : Math.round((completedCount / total) * 100);

  ringPercentEl.textContent = `${percent}%`;
  ringFillEl.style.strokeDashoffset = RING_CIRCUMFERENCE * (1 - percent / 100);
  progressTextEl.textContent = `${completedCount} / ${total} completed`;

  if (total === 0) progressMessageEl.textContent = "Add a habit to start your streak.";
  else if (percent === 100) progressMessageEl.textContent = "All done today! Amazing consistency.";
  else if (percent >= 50) progressMessageEl.textContent = "Great momentum—keep going!";
  else progressMessageEl.textContent = "Every checkmark builds the habit.";

  bestStreakEl.textContent = String(getBestStreakAll());
  weeklyRateEl.textContent = `${getWeeklyConsistency()}%`;
  emptyState.classList.toggle("hidden", filtered.length > 0);

  renderHeatmap();

  if (total > 0 && percent === 100 && lastPercent < 100) {
    fireConfetti();
    showToast("100% Daily Goal Complete!");
  }
  lastPercent = percent;
}

function addHabit(name, timeOfDay, category) {
  const trimmed = name.trim();
  if (!trimmed) return;

  habits.push({
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    name: trimmed,
    timeOfDay,
    category,
    completedDates: [],
  });
  saveHabits();
  render();
  showToast("Habit added");
}

function toggleHabit(id) {
  habits = habits.map((h) => {
    if (h.id !== id) return h;
    const exists = h.completedDates.includes(todayKey);
    const updatedDates = exists
      ? h.completedDates.filter((d) => d !== todayKey)
      : [...h.completedDates, todayKey];
    return { ...h, completedDates: updatedDates };
  });
  saveHabits();
  render();
}

function deleteHabit(id) {
  habits = habits.filter((h) => h.id !== id);
  saveHabits();
  render();
  showToast("Habit removed");
}

habitForm.addEventListener("submit", (e) => {
  e.preventDefault();
  addHabit(habitInput.value, habitTimeInput.value, habitCategoryInput.value);
  habitInput.value = "";
  habitInput.focus();
});

filterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    filterChips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    activeFilter = chip.dataset.filter;
    render();
  });
});

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  themeToggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
}

themeToggleBtn.addEventListener("click", () => {
  const next = document.body.classList.contains("dark") ? "light" : "dark";
  localStorage.setItem(THEME_STORAGE_KEY, next);
  applyTheme(next);
});

exportBtn.addEventListener("click", () => {
  const data = { exportedAt: new Date().toISOString(), habits };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `habits-${getTodayKey()}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("Exported habits JSON");
});

importTrigger.addEventListener("click", () => importFile.click());
importFile.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      const list = Array.isArray(parsed) ? parsed : parsed.habits;
      if (!Array.isArray(list)) throw new Error("Invalid format");
      habits = list.map(normalizeHabit).filter((h) => h.name);
      saveHabits();
      render();
      showToast("Imported habits JSON");
    } catch {
      showToast("Invalid JSON file");
    }
  };
  reader.readAsText(file);
  importFile.value = "";
});

applyTheme(localStorage.getItem(THEME_STORAGE_KEY) || "light");
todayDateEl.textContent = formatTodayDate();
render();
