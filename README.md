# Task 3: Front-End Framework Basics — React To-Do App

**Intern:** Isaac Onjefu Victor (Jeff Victor)  
**Program:** SaiKet Systems Full Stack Development Internship  
**Live Demo:** https://saiket-task-3-react-todo.vercel.app/  
**Repository:** https://github.com/realjeffvictor/saiket-task-3-react-todo  

## Overview
A responsive To-Do List application built with **React 18** and **Vite** to demonstrate core front-end framework concepts including component composition, controlled inputs, state hooks, derived state filtering, and browser persistence.

## Key Features
- **Add Tasks:** Controlled form input with minimum-length validation and clear inline error feedback.
- **Edit Inline:** Edit any task in place with keyboard shortcuts (`Enter` to save, `Escape` to cancel).
- **Toggle & Filter:** Mark tasks complete/incomplete and filter across `All`, `Active`, and `Completed` views with a live remaining-task counter.
- **Delete & Bulk Clear:** Remove individual tasks or clear all completed items at once.
- **Persistence:** Automatically syncs state to `localStorage` so tasks survive page reloads.
- **Custom Theme:** Styled with CSS3 custom properties in Midnight Slate (`#0B0F19`) and Radiant Gold (`#F59E0B`).

## Tech Stack
- **Framework:** React 18 (`useState`, `useEffect`, `useMemo`)
- **Build Tool:** Vite + `@vitejs/plugin-react`
- **Styling:** CSS3
- **Hosting:** Vercel (auto-deploys from GitHub `main`)

## Project Structure
- `index.html` — Vite HTML entry point
- `vite.config.js` — Vite configuration with React plugin
- `src/main.jsx` — React root mount and global stylesheet import
- `src/App.jsx` — Core task state, `localStorage` sync, and filter logic
- `src/components/TodoForm.jsx` — Controlled form component with validation
- `src/components/TodoItem.jsx` — Task row component with inline edit, toggle, and delete
- `src/styles.css` — Midnight Slate & Radiant Gold responsive styles

## Run Locally
```bash
npm install
npm run dev
