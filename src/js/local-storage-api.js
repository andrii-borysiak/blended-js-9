// Збереження завдання в localStorage
export function saveTask(obj) {
  const tasks = getTasks();
  tasks.push(obj);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Отримання списку завдань з localStorage
export function getTasks() {
  return JSON.parse(localStorage.getItem('tasks')) ?? [];
}

// Видалення завдання з localStorage
export function deleteTask(taskId) {
  const tasks = getTasks().filter(({ id }) => id !== taskId);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}
