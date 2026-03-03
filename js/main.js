import { DOM } from "./DOM.js";
import {
  addTask,
  deleteTask,
  updateTask,
  clearTasks,
  completeTasks,
  deleteCompletedTask,
} from "./actions.js";
import { loadState } from "./storage.js";
import { renderAll } from "./render.js";

function focusInput() {
  DOM.inputTask.focus();
}

function init() {
  DOM.btnAddTask.addEventListener("click", () => {
    addTask(DOM.inputTask.value);
    DOM.inputTask.value = "";
    DOM.btnClearTasks.disabled = false;
    focusInput();
  });

  DOM.inputTask.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      addTask(DOM.inputTask.value);
      DOM.inputTask.value = "";
      DOM.btnClearTasks.disabled = false;
      focusInput();
    }
  });
  DOM.btnClearTasks.addEventListener("click", () => {
    clearTasks();
    focusInput();
    DOM.btnClearTasks.disabled = true;
  });

  DOM.tasksList.addEventListener("click", (event) => {
    if (event.target.classList.value === "task__delete") {
      deleteTask(Number(event.target.dataset.id));
    } else if (event.target.classList.value === "task__complete") {
      let result = completeTasks(Number(event.target.dataset.id));
      if (!result) {
        focusInput();
      }
    } else if (event.target.classList.value === "task__update") {
      updateTask(Number(event.target.dataset.id));
    }
  });

  DOM.tasksCompleted.addEventListener("click", (event) => {
    let result = deleteCompletedTask(Number(event.target.dataset.id));
    if (!result) {
      focusInput();
    }
  });

  loadState();
  renderAll();
  focusInput();
}

init();
