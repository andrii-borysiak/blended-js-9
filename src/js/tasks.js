import { renderTask } from './render-tasks';
import * as storage from './local-storage-api';

// Додавання завдання
export function addTask(e) {
  e.preventDefault();
  const formData = new FormData(e.currentTarget);
  const data = {
    title: formData.get('taskName').trim(),
    description: formData.get('taskDescription').trim(),
    id: Date.now(),
  };
  if (!data.title || !data.description) {
    return alert('Заповніть будь-ласка всі поля.');
  }
  renderTask(data);
  storage.saveTask(data);
  e.currentTarget.reset();
}

// Видалення завдання
export function deleteTask(e) {
  if (e.target.nodeName !== 'BUTTON') {
    return;
  }
  const item = e.target.closest('.task-list-item');
  storage.deleteTask(Number(item.dataset.id));
  item.remove();
}
