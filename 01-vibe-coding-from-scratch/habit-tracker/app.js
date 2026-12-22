const STORAGE_KEY = "vibe_coding_habits_v1";
const THEME_STORAGE_KEY = "vibe_coding_theme_v1";

const themeToggleBtn = document.getElementById("theme-toggle");
const exportBtn = document.getElementById("export-btn");

const todayDateEl = document.getElementById("today-date");
const progressTextEl = document.getElementById("progress-text");
const progressBarFillEl = document.getElementById("progress-bar-fill");
const habitForm = document.getElementById("habit-form");
const habitInput = document.getElementById("habit-input");
const habitList = document.getElementById("habit-list");
const emptyState = document.getElementById("empty-state");

function getTodayKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatTodayDate() {
  return new Date().toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function loadHabits() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveHabits(habits) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
}

let habits = loadHabits();
const todayKey = getTodayKey();

function render() {
  habitList.innerHTML = "";

  habits.forEach((habit) => {
    const isCompleted = habit.completedDate === todayKey;

    const li = document.createElement("li");
    li.className = `habit-item${isCompleted ? " completed" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "habit-checkbox";
    checkbox.checked = isCompleted;
    checkbox.setAttribute("aria-label", `Mark "${habit.name}" as completed`);
    checkbox.addEventListener("change", () => toggleHabit(habit.id));

    const span = document.createElement("span");
    span.className = "habit-name";
    span.textContent = habit.name;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-delete";
    deleteBtn.textContent = "Delete";
    deleteBtn.setAttribute("aria-label", `Delete "${habit.name}"`);
    deleteBtn.addEventListener("click", () => deleteHabit(habit.id));

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    habitList.appendChild(li);
  });

  const total = habits.length;
  const completedCount = habits.filter((h) => h.completedDate === todayKey).length;
  const percent = total === 0 ? 0 : Math.round((completedCount / total) * 100);

  progressTextEl.textContent = `${completedCount} / ${total} completed`;
  progressBarFillEl.style.width = `${percent}%`;
  emptyState.classList.toggle("hidden", total > 0);
}

function addHabit(name) {
  const trimmed = name.trim();
  if (!trimmed) return;

  habits.push({
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    name: trimmed,
    completedDate: null,
  });

  saveHabits(habits);
  render();
}

function toggleHabit(id) {
  habits = habits.map((habit) => {
    if (habit.id !== id) return habit;
    const isCompleted = habit.completedDate === todayKey;
    return { ...habit, completedDate: isCompleted ? null : todayKey };
  });

  saveHabits(habits);
  render();
}

function deleteHabit(id) {
  habits = habits.filter((habit) => habit.id !== id);
  saveHabits(habits);
  render();
}

habitForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addHabit(habitInput.value);
  habitInput.value = "";
  habitInput.focus();
});

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  themeToggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
}

themeToggleBtn.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  applyTheme(nextTheme);
});

exportBtn.addEventListener("click", () => {
  const data = {
    exportedAt: new Date().toISOString(),
    habits,
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `habits-${getTodayKey()}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || "light";
applyTheme(savedTheme);

todayDateEl.textContent = formatTodayDate();
render();
