# HabitTrack

A dark-themed weekly habit tracker built with vanilla HTML, CSS, and JavaScript. Inspired by the HabitKit mobile app.

## How to run

1. Clone or download this repo
2. Open `index.html` in any modern browser (Chrome, Firefox, Safari, Edge)

No build tools, no dependencies, no server needed. Just double-click the file.

## Features

- Dark theme UI with card-based layout
- Three views: Grid (heatmap cards), Checklist (weekly grid), and List (streaks)
- Add habits with a name, description, and custom color via a slide-up modal
- 21-color picker when creating habits
- Auto-assigned emoji icons based on habit name
- 6-month heatmap grid on each habit card
- Big today-check button on each card
- Weekly checklist with 5-day columns and week navigation
- Streak counter tracking consecutive days
- Bottom tab bar for switching views
- Data persists in localStorage across page reloads
- Responsive layout for phones (360px) through laptops (1440px)
- Keyboard accessible with ARIA labels and focus styles
- Empty state with "Get started" prompt
- Backwards compatible with older habit data (auto-migrates missing fields)
