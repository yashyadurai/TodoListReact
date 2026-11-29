# Simple Todo App Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the Vite starter page with a simple React todo app that supports CRUD and saves tasks in localStorage.

**Architecture:** Keep task state in `src/App.jsx`, initialize it from localStorage, and persist changes with an effect. Use Tailwind CSS utility classes for the single-page interface.

**Tech Stack:** React 19, Vite 8, Tailwind CSS 4, Vitest, React Testing Library, jsdom.

**Spec:** `docs/superpowers/specs/2026-11-30-todo-app-design.md`

## Global Constraints

- Use Tailwind CSS and straightforward React state/hooks.
- No backend, account system, advanced task management, or additional UI/state libraries.
- Keep the UI focused on one task-entry form and a task list with edit, completion, and delete controls.
- Store tasks as JSON in localStorage; initialize from saved data and persist state changes.
- Keep implementation readable and use native controls and browser APIs.

## Review Focus

- Empty or whitespace-only submissions must not create tasks; verify in `App.test.jsx`.
- Existing saved tasks must render on load and survive updates; verify in `App.test.jsx`.
- Invalid JSON in localStorage must not prevent the app from rendering; verify in `App.test.jsx`.
- Tasks with identical text must still be independently editable and deletable; verify in `App.test.jsx`.
- Completion state must remain accurate in the UI and persisted data; verify in `App.test.jsx`.

---

## File Structure

- Modify `package.json` to add Tailwind and test scripts/dependencies.
- Modify `vite.config.js` to register the Tailwind Vite plugin and configure Vitest.
- Modify `src/index.css` to load Tailwind and keep only minimal global styles.
- Modify `src/App.jsx` to implement the form, task list, and localStorage-backed CRUD.
- Create `src/App.test.jsx` for focused interaction and persistence tests.
- Modify `index.html` to use an app-appropriate document title.

### Task 1: Configure Tailwind and the test runner

**Files:**
- Modify: `package.json`
- Modify: `vite.config.js`
- Modify: `src/index.css`
- Modify: `index.html`

**Interfaces:**
- Produces: Tailwind utility classes available to React components; `npm test -- --run` executes Vitest tests in jsdom.

- [x] **Step 1: Add required development dependencies and scripts**

Install `tailwindcss`, `@tailwindcss/vite`, `vitest`, `@testing-library/react`, and `jsdom` as development dependencies. Add `"test": "vitest"` to `package.json`.

- [x] **Step 2: Configure Tailwind and Vitest**

Register `tailwindcss()` alongside `react()` in `vite.config.js`. Import `defineConfig` from `vitest/config` and set `test.environment` to `jsdom`.

- [x] **Step 3: Replace starter global styles**

Replace the template CSS in `src/index.css` with `@import "tailwindcss";` and a minimal body/root baseline. Update the title in `index.html` to `Todo List`.

- [x] **Step 4: Verify configuration**

Run: `npm run build && npm run lint`
Expected: both commands pass with the starter app still compiling.

### Task 2: Implement and test todo CRUD with persistence

**Files:**
- Modify: `src/App.jsx`
- Test: `src/App.test.jsx`

**Interfaces:**
- Consumes: Tailwind CSS classes and Vitest/jsdom configuration from Task 1.
- Produces: The default `App` component; each task has a unique `id`, `text`, and `completed` boolean.

- [x] **Step 1: Write failing interaction tests**

Create tests for:
- adding a task and confirming it is saved to localStorage;
- refusing an empty or whitespace-only task;
- rendering saved tasks and recovering from invalid stored JSON;
- editing one of two tasks with identical text;
- toggling completion and confirming the stored completion value;
- deleting only the selected one of two tasks with identical text.

- [x] **Step 2: Run tests to confirm they fail**

Run: `npm test -- --run`
Expected: the new tests fail against the starter screen.

- [x] **Step 3: Implement the app**

Replace the starter UI with a labeled task-entry form and task list. Store tasks in React state, initialize from the `todos` localStorage key, and persist state updates. Support add, inline edit/save, completion toggle, and delete using each task's unique `id`.

- [x] **Step 4: Run focused and project checks**

Run: `npm test -- --run && npm run lint && npm run build`
Expected: all CRUD/persistence tests pass, lint has no errors, and Vite builds successfully.
