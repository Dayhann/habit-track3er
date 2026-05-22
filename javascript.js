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

function isToday(d) { return formatDate(d) === formatDate(new Date()); }
function isFuture(d) {
  const today = new Date(); today.setHours(0,0,0,0);
  const compare = new Date(d); compare.setHours(0,0,0,0);
  return compare > today;
}
function isThisWeek() { return weekOffset === 0; }

// ===== STREAK CALCULATION =====
function calculateStreak(habit) {
  const today = new Date(); today.setHours(0,0,0,0);
  const todayStr = formatDate(today);
  let startDate = habit.checks[todayStr] ? new Date(today) : new Date(today);
  if (!habit.checks[todayStr]) startDate.setDate(startDate.getDate() - 1);
  let streak = 0, d = new Date(startDate);
  while (habit.checks[formatDate(d)]) { streak++; d.setDate(d.getDate() - 1); }
  return streak;
}

// ===== PERSISTENCE =====
function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(habits)); }
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(data)) habits = data.map(h => ({ color: COLORS[0], description: "", ...h }));
  } catch(e) { habits = []; }
}

// ===== HELPERS =====
function escapeHtml(str) { const d = document.createElement("div"); d.textContent = str; return d.innerHTML; }
function generateId() { return "h_" + Date.now().toString(36) + Math.random().toString(36).slice(2,6); }
function colorWithAlpha(hex, alpha) {
  const r = parseInt(hex.slice(1,3),16), g = parseInt(hex.slice(3,5),16), b = parseInt(hex.slice(5,7),16);
  return `rgba(${r},${g},${b},${alpha})`;
}
function checkSvg(size) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
}

function getHabitEmoji(name) {
  const lower = name.toLowerCase();
  const map = {
    "read":"📖","book":"📖","study":"📖","exercise":"💪","gym":"💪","workout":"💪","lift":"💪",
    "run":"🏃","jog":"🏃","walk":"🚶","steps":"🚶","meditat":"🧘","mindful":"🧘",
    "water":"💧","drink":"💧","hydrat":"💧","sleep":"😴","bed":"😴","code":"💻",
    "program":"💻","dev":"💻","write":"✍️","journal":"✍️","cook":"🍳","meal":"🍳",
    "clean":"🧹","music":"🎵","piano":"🎵","guitar":"🎵","practic":"🎵","cycle":"🚴",
    "bike":"🚴","swim":"🏊","yoga":"🧘","stretch":"🤸","pray":"🙏","gratitud":"🙏",
    "vitamin":"💊","medicine":"💊","pill":"💊","fruit":"🍎","veget":"🥗","salad":"🥗",
    "eat":"🍽️","paint":"🎨","draw":"🎨","art":"🎨","language":"🗣️","spanish":"🗣️","french":"🗣️",
  };
  for (const [k,e] of Object.entries(map)) if (lower.includes(k)) return e;
  return "⚡";
}

// ===== ACTIONS =====
function addHabit(name, description, color) {
  const trimmed = name.trim();
  if (!trimmed) return;
  habits.push({ id: generateId(), name: trimmed, description: (description||"").trim(), color: color||COLORS[0], checks: {} });
  save(); render();
}

function deleteHabit(id) {
  if (!confirm("Delete this habit? This can't be undone.")) return;
  habits = habits.filter(h => h.id !== id);
  save(); render();
}

function renameHabit(id) {
  const habit = habits.find(h => h.id === id); if (!habit) return;
  const newName = prompt("Rename habit:", habit.name);
  if (newName !== null && newName.trim() !== "") { habit.name = newName.trim(); save(); render(); }
}

function toggleCheck(id, dateKey) {
  const habit = habits.find(h => h.id === id); if (!habit) return;
  if (habit.checks[dateKey]) delete habit.checks[dateKey]; else habit.checks[dateKey] = true;
  save(); render();
}

function handleCheckKey(event, id, dateKey) {
  if (event.key === " " || event.key === "Enter") { event.preventDefault(); toggleCheck(id, dateKey); }
}

// ===== RENDER =====
function render() {
  const content = document.getElementById("content");
  if (habits.length === 0) {
    content.innerHTML = `<div class="empty-state"><div class="empty-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg></div><h2>No habit found</h2><p>Create a new habit to track your progress</p><button class="get-started-btn" onclick="openModal()">Get started</button></div>`;
    return;
  }
  renderGridView(content);
}

function renderGridView(container) {
  const today = new Date(); today.setHours(0,0,0,0);
  const todayStr = formatDate(today);
  let html = "";
  for (const habit of habits) {
    const isCheckedToday = habit.checks[todayStr] || false;
    const btnClass = isCheckedToday ? "checked" : "unchecked";
    const btnBg = isCheckedToday ? `background:${habit.color}` : "";
    html += `<div class="habit-card">
      <div class="habit-card-header">
        <div class="habit-icon" style="background:${colorWithAlpha(habit.color,0.2)}"><span style="color:${habit.color}">${getHabitEmoji(habit.name)}</span></div>
        <div class="habit-card-info">
          <div class="habit-card-name">${escapeHtml(habit.name)}</div>
          ${habit.description ? `<div class="habit-card-desc">${escapeHtml(habit.description)}</div>` : ""}
        </div>
        <div class="habit-card-actions">
          <button onclick="renameHabit('${habit.id}')" title="Rename">&#9998;</button>
          <button class="delete-action" onclick="deleteHabit('${habit.id}')" title="Delete">&times;</button>
        </div>
        <button class="check-today-btn ${btnClass}" style="${btnBg}" onclick="toggleCheck('${habit.id}','${todayStr}')">${checkSvg(24)}</button>
      </div>
      ${renderHeatmap(habit)}
    </div>`;
  }
  container.innerHTML = html;
}

function renderHeatmap(habit) {
  const today = new Date(); today.setHours(0,0,0,0);
  let cells = "";
  for (let i = 179; i >= 0; i--) {
    const d = new Date(today); d.setDate(today.getDate() - i);
    const key = formatDate(d);
    const checked = habit.checks[key] || false;
    cells += `<div class="heatmap-cell" style="background:${colorWithAlpha(habit.color, checked ? 1 : 0.12)}" title="${key}${checked?' ✓':''}"></div>`;
  }
  return `<div class="heatmap">${cells}</div>`;
}

// ===== MODAL (stub) =====
function openModal() { document.getElementById("modalOverlay").classList.remove("hidden"); }
function closeModal() { document.getElementById("modalOverlay").classList.add("hidden"); }

// ===== INIT =====
load(); render();
