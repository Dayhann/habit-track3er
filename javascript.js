// ===== CONSTANTS =====
const STORAGE_KEY = "habitTracker_data";
const DAY_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DAY_NAMES_SHORT = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

const COLORS = [
  "#ef4444", "#f97316", "#eab308", "#f59e0b",
  "#84cc16", "#22c55e", "#10b981",
  "#14b8a6", "#06b6d4", "#3b82f6", "#6366f1",
  "#8b5cf6", "#a855f7", "#d946ef",
  "#ec4899", "#f43f5e", "#78716c", "#9ca3af",
  "#64748b", "#cbd5e1", "#a8a29e"
];

// ===== STATE =====
let habits = [];
let currentView = "grid";
let weekOffset = 0;
let selectedColor = COLORS[0];

// ===== DATE HELPERS =====
function getMonday(date) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

function getWeekDays() {
  const today = new Date();
  const monday = getMonday(today);
  monday.setDate(monday.getDate() + weekOffset * 7);
  const days = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    days.push(d);
  }
  return days;
}

function getLastNDays(n) {
  const days = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const base = new Date(today);
  base.setDate(base.getDate() + weekOffset * 7);
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(base);
    d.setDate(base.getDate() - i);
    days.push(d);
  }
  return days;
}

function formatDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function isToday(d) {
  return formatDate(d) === formatDate(new Date());
}

function isFuture(d) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const compare = new Date(d);
  compare.setHours(0, 0, 0, 0);
  return compare > today;
}

function isThisWeek() {
  return weekOffset === 0;
}

// ===== STREAK CALCULATION =====
function calculateStreak(habit) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayStr = formatDate(today);

  let startDate;
  if (habit.checks[todayStr]) {
    startDate = new Date(today);
  } else {
    startDate = new Date(today);
    startDate.setDate(startDate.getDate() - 1);
  }

  let streak = 0;
  let d = new Date(startDate);
  while (true) {
    const key = formatDate(d);
    if (habit.checks[key]) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

// ===== PERSISTENCE =====
function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
}

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(data)) {
      habits = data.map(h => ({
        color: COLORS[0],
        description: "",
        ...h
      }));
    }
  } catch (e) {
    habits = [];
  }
}

// ===== HELPERS =====
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function generateId() {
  return "h_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

function colorWithAlpha(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

function checkSvg(size) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
}

// ===== INIT =====
load();
