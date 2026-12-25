import { addTask, toggleTask, deleteTask, getTasksByStatus, getTaskCounts, getTaskById } from "./tasks.js";

const savedTasks = localStorage.getItem("tasks");
let tasks = savedTasks ? JSON.parse(savedTasks) : [];

const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = input.value.trim();

  if (!title) {
    return;
  }

  tasks = addTask(tasks, title);
  setActiveFilter("all");

  localStorage.setItem("tasks", JSON.stringify(tasks));

  applyFilter();
  updateTaskCount(tasks);

  input.value = "";
});

const taskList = document.querySelector("#task-list");

let activeFilter = "all";
const filterButtons = document.querySelectorAll(".filters button");
filterButtons.forEach((filter) => {
  filter.addEventListener("click", (event) => {
    setActiveFilter(event.currentTarget.dataset.filter);
    applyFilter();
  });
});

function setActiveFilter(filter) {
  activeFilter = filter;

  filterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === activeFilter);
  });
}

function applyFilter() {
  let filteredTasks = tasks;

  if (activeFilter === "pending") {
    filteredTasks = getTasksByStatus(tasks, false);
  } else if (activeFilter === "completed") {
    filteredTasks = getTasksByStatus(tasks, true);
  }

  renderTasks(filteredTasks);
}

function handleToggleTask(taskId) {
  tasks = toggleTask(tasks, taskId);

  localStorage.setItem("tasks", JSON.stringify(tasks));

  applyFilter();
  updateTaskCount(tasks);
}

function handleDeleteTask(taskId) {
  const task = getTaskById(tasks, taskId);
  if (!task) {
    return;
  }
  const confirmed = confirm(`Are you sure you want to delete "${task.title}"?`);

  if (!confirmed) {
    return;
  }
  tasks = deleteTask(tasks, taskId);

  localStorage.setItem("tasks", JSON.stringify(tasks));
  applyFilter();
  updateTaskCount(tasks);
}

function updateTaskCount(tasks) {
  const p = document.querySelector("#task-count");
  const counts = getTaskCounts(tasks);
  p.textContent = `Total: ${counts.total} | Completed: ${counts.completed} | Pending:  ${counts.pending}`;
}

function renderTasks(tasks) {
  taskList.innerHTML = "";
  if (tasks.length === 0) {
    const li = document.createElement("li");

    if (activeFilter === "all") {
      li.textContent = "No tasks yet. Add your first task!";
    } else if (activeFilter === "pending") {
      li.textContent = "No pending tasks.";
    } else if (activeFilter === "completed") {
      li.textContent = "No completed tasks.";
    }

    taskList.append(li);
    return;
  }
  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.classList.add("task-item");

    const label = document.createElement("label");
    label.classList.add("task-label");

    const checkbox = document.createElement("input");
    checkbox.dataset.id = task.id;
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    const span = document.createElement("span");
    span.textContent = task.title;

    if (task.completed) {
      span.classList.add("completed");
    }

    label.append(checkbox, span);
    li.appendChild(label);

    const deleteButton = document.createElement("button");

    deleteButton.classList.add("task-delete");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.dataset.id = task.id;

    li.appendChild(deleteButton);
    taskList.append(li);
  });
}
taskList.addEventListener("change", (event) => {
  if (event.target.matches('input[type="checkbox"]')) {
    const taskId = Number(event.target.dataset.id);
    handleToggleTask(taskId);
  }
});

taskList.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button || !taskList.contains(button)) {
    return;
  }

  const taskId = Number(button.dataset.id);
  handleDeleteTask(taskId);
});
setActiveFilter("all");
applyFilter();
updateTaskCount(tasks);
