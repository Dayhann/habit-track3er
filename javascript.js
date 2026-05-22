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
// habit: { id, name, description, color, checks: { "YYYY-MM-DD": true } }
let habits = [];
let currentView = "grid";
let weekOffset = 0;
let selectedColor = COLORS[0];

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
console.log("HabitTrack: data layer ready, habits:", habits.length);
