import { state } from "./state.js";

const STORAGE_KEY = "todo_app_v1";

export function saveState() {
  const data = {
    tasks: state.tasks,
    completedTasks: state.completedTasks,
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;

  try {
    const data = JSON.parse(raw);

    if (Array.isArray(data.tasks)) {
      state.tasks = data.tasks;
    }
    if (Array.isArray(data.completedTasks)) {
      state.completedTasks = data.completedTasks;
    }
  } catch (err) {
    console.warn("Corrupt state in localStorage", err);
  }
}
