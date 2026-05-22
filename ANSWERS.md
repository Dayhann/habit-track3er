# ANSWERS

## 1. How to run

Open `index.html` in any browser. No install, no build step, no server. Just double-click the file.

The project is three files — `index.html`, `style.css`, and `javascript.js` — with zero external dependencies.

## 2. Stack & design choices

I used vanilla HTML, CSS, and JavaScript because I'm a beginner and wanted to learn the fundamentals without a framework. Three separate files keep concerns cleanly split while still being runnable with zero tooling.

**Design decision 1 — Habit cards with inline heatmaps instead of a plain table.**
Each habit gets its own card with a 6-month heatmap grid (using CSS Grid with `auto-fill` on 10px cells). When you look at "Cycling," you immediately see its entire history as a colored block, dense color means consistency, gaps mean missed days. 
A table would only show one week at a time and hide the bigger picture. The heatmap uses the habit's chosen color at full opacity for checked days and 12% opacity for unchecked days, so the pattern is visible without being noisy.

**Design decision 2 — The week starts on Monday, and the checklist view shows the last 5 days instead of the full 7.**
I chose Monday-start because most people think of habits in work-week terms — the weekend feels like a reset point, not the middle of a cycle. Showing only 5 days in the checklist view keeps cells large enough to tap comfortably on a 360px phone without horizontal scrolling. On the grid view you still see the full 6-month history, so no data is hidden. The tradeoff is that weekend days only appear after navigating, but for daily habits the most recent days are what matter most when you open the app.

## 3. Responsive & accessibility

**360px phone vs 1440px laptop:**
On desktop, habit cards and heatmap cells are larger (11px cells with 2.5px gaps). The modal centers vertically in the viewport. On a 360px phone, heatmap cells shrink to 8px, the modal slides up from the bottom (feels native on mobile), and the checklist grid columns narrow to 36px. The bottom tab bar is fixed and centered with a pill shape so it's always reachable with a thumb. Edit/delete buttons on cards are always visible on mobile since there's no hover. The color picker grid stays usable at small sizes because swatches are square with `aspect-ratio: 1`.

**Accessibility handled:**
Every interactive checkbox has `role="checkbox"`, `aria-checked`, and a descriptive `aria-label` (e.g. "Cycling, Mo 18, done"). All elements — color swatches, checkboxes, buttons — have `tabindex="0"` and respond to Space/Enter keypresses. Future-day checkboxes are visually dimmed and non-interactive. All focusable elements get a visible `focus-visible` outline in indigo. Color swatches use `role="radio"` with `aria-checked` so screen readers announce the selected color. The modal traps focus visually by overlaying the rest of the page and closes on Escape.

**Knowingly skipped:**
I didn't implement full focus trapping inside the modal (Tab can still reach elements behind the overlay). For a production app I'd add a focus trap so keyboard users can't tab out of the modal while it's open. I also skipped `aria-live` announcements when toggling a checkbox, so screen reader users don't get instant confirmation that a check was saved — they'd need to re-read the element. With more time I'd add a live region that announces "Marked as done" or "Unmarked."

## 4. AI usage

I used **Claude (Anthropic)**. I wrote down a prompt and also shared screenshots of the HabitKit mobile app as a design reference and described the assessment requirements. Claude generated all three files — `index.html`, `style.css`, and `javascript.js`, with the dark theme, card layout, heatmap, color picker modal, three-view tabs, and bottom navigation bar.

**What I changed in my understanding:** The AI built a `colorWithAlpha()` helper that converts hex colors to `rgba()` strings for the heatmap and icon backgrounds. I didn't know you could parse hex digits with `parseInt(hex.slice(1,3), 16)` — the second argument tells it to read as base-16. This lets a single color value produce both the vivid checked-day squares and the subtle 20%-opacity icon backgrounds without storing two separate colors per habit. I kept this approach because it's clean and I understood the logic after reading through it.

The AI also created a `getHabitEmoji()` function that maps keywords in the habit name to emoji (e.g. "cycle" matches "🚴").
The tradeoff is that unusual habit names get the default "⚡" emoji, but it covers the common cases and I understood the matching logic.

## 5. Honest gap

The **heatmap is display-only** — you can't click individual cells to toggle past days from the grid view. You have to switch to the checklist view and navigate weeks to mark old days. With another day, I'd make each heatmap cell clickable and add a tooltip showing the date on hover. I'd also add a count label (like "45/180 days") so you can see your completion rate at a glance without counting colored squares. The heatmap would also benefit from showing month labels along the top edge so you can orient yourself in time instead of guessing which block corresponds to which month.

## 6. Additional Notes:

I had to rely on AI for most of this project, as I am currently in the middle of my final semester exams.
