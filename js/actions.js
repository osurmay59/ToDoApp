import { state } from "./state.js";
import { saveState } from "./storage.js";
import { renderAll } from "./render.js";

function commit() {
  saveState();
  renderAll();
}

export function generateId() {
  const random = Date.now();
  return random;
}

export function addTask(task) {
  if (task.trim() === "") {
    alert("You cannot add an empty task");
    return;
  }

  let question = "Are you sure you want to add this task: " + task + "?";
  if (!confirm(question)) {
    return;
  }

  const newTask = {
    id: generateId(),
    text: task.trim(),
    completed: false,
  };

  state.tasks = [newTask, ...state.tasks];

  commit();

  return state.lenght;
}

export function deleteTask(id) {
  const index = state.tasks.findIndex((task) => task.id === id);

  let question =
    "Are you sure you want to delete task: " + state.tasks[index].text + "?";
  if (!confirm(question)) {
    return;
  }
  state.tasks = state.tasks.filter((task) => task.id !== id);
  commit();
}

export function updateTask(id) {
  const index = state.tasks.findIndex((task) => task.id === id);
  const newText = prompt(
    "Enter the new text for task:",
    state.tasks[index].text,
  );
  if (newText === null) {
    return;
  }

  let CleannedText = newText.trim();

  if (CleannedText !== "" && CleannedText !== state.tasks[index].text) {
    state.tasks[index].text = CleannedText;
    commit();
  } else {
    alert("Empty value or no change, task not updated.");
    return;
  }
}

export function clearTasks() {
  if (state.tasks.length === 0) {
    alert("No tasks to clear");
    return;
  }
  let question = "Are you sure you want to clear all pending tasks?";
  if (!confirm(question)) {
    return;
  }

  state.tasks = [];
  commit();
}

export function completeTasks(id) {
  let index = state.tasks.findIndex((task) => task.id === id);

  let question =
    "Are you sure you want to mark task " + (index + 1) + " as completed?";

  if (!confirm(question)) {
    return false;
  }

  index = parseInt(index);

  state.completedTasks = [
    ...state.completedTasks,
    {
      id: state.tasks[index].id,
      text: state.tasks[index].text,
      completedOn: new Date(),
    },
  ];
  state.tasks = state.tasks.filter((task) => task.id !== id);

  commit();
}

export function deleteCompletedTask(id) {
  let index = state.completedTasks.findIndex((task) => task.id === id);

  let question =
    "Are you sure you want to delete completed task " +
    (index + 1) +
    ": " +
    state.completedTasks[index].text +
    "?";
  if (!confirm(question)) {
    return false;
  }

  state.completedTasks = state.completedTasks.filter((task) => task.id !== id);

  commit();
}
