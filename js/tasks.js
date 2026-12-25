export function addTask(tasks, title) {
  const newId = tasks.length > 0 ? Math.max(...tasks.map((task) => task.id)) + 1 : 1;

  return [...tasks, { id: newId, title, completed: false }];
}

export function toggleTask(tasks, id) {
  return tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task));
}

export function deleteTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}

export function getTasksByStatus(tasks, status) {
  return tasks.filter((task) => task.completed === status);
}

export function getTaskById(tasks, id) {
  return tasks.find((task) => task.id === id);
}

export function getTaskTitles(tasks) {
  return tasks.map((task) => task.title);
}

export function getTaskCounts(tasks) {
  return {
    total: tasks.length,
    completed: tasks.filter((task) => task.completed).length,
    pending: tasks.filter((task) => !task.completed).length,
  };
}
