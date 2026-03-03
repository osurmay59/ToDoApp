import { state } from "./state.js";
import { DOM } from "./DOM.js";

export function renderAll() {
  render();
  renderCompletedTasks();
  calculateProgress();
}

export function render() {
  DOM.tasksList.innerHTML = "";

  if (state.tasks.length === 0) {
    let mensaje = document.createElement("p");
    mensaje.textContent = "No tasks yet. Add one!";
    DOM.tasksList.appendChild(mensaje);
    return;
  }

  DOM.btnClearTasks.disabled = false;
  let counter = 0;

  state.tasks.forEach((task) => {
    counter++;
    const li = document.createElement("li");
    li.innerHTML = `    
        <div class="task__content">
            <span class="task__text">${counter}. ${task.text}</span>      
            <button class="task__delete" data-id="${task.id}">Delete</button>
            <button class="task__complete" data-id="${task.id}">Complete</button>
            <button class="task__update" data-id="${task.id}">Update</button>
        </div>    
    `;
    DOM.tasksList.appendChild(li);
  });
}

export function renderCompletedTasks() {
  DOM.tasksCompleted.innerHTML = "";

  if (state.completedTasks.length === 0) {
    let mensaje = document.createElement("p");
    mensaje.textContent =
      "No completed tasks yet, you still missing " +
      state.tasks.length +
      " tasks to complete.";
    DOM.tasksCompleted.appendChild(mensaje);
    return;
  }

  let counter = 0;

  state.completedTasks.forEach((task) => {
    counter++;
    const li = document.createElement("li");
    li.innerHTML = `    
        <div class="task__content">
            <span class="task__text">${counter}. ${task.text} (Completed on: ${new Date(task.completedOn).toLocaleString()})</span>      
            <button class="delete_CompletedTask" data-id="${task.id}">Delete</button>
        </div>    
    `;
    DOM.tasksCompleted.appendChild(li);
  });
}

function calculateProgress() {
  let totalTasks = state.tasks.length + state.completedTasks.length;

  if (totalTasks > 0) {
    DOM.progressBar.value = (state.completedTasks.length / totalTasks) * 100;
    DOM.progressPercent.textContent = `${(
      (state.completedTasks.length / totalTasks) *
      100
    ).toFixed(2)}%`;
  }
}
