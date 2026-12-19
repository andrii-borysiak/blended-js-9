import { nanoid } from 'nanoid';
import { renderTask } from './render-tasks';

// Додавання завдання
export function addTask(e) {
  e.preventDefault();
  const formData = new FormData(e.currentTarget);
  const data = {
    title: formData.get('taskName').trim(),
    description: formData.get('taskDescription').trim(),
    id: nanoid(),
  };
  if (!data.title || !data.description) {
    return alert('Заповніть будь-ласка всі поля.');
  }
  renderTask(data);
  e.currentTarget.reset();
}

// Видалення завдання
export function deleteTask(e) {
  if (e.target.nodeName !== 'BUTTON') {
    return;
  }
  const item = e.target.closest('.task-list-item');
  item.remove();
}
