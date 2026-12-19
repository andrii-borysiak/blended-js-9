import refs from './js/refs';
import { getTasks } from './js/local-storage-api';
import { renderList } from './js/render-tasks';
import * as tasks from './js/tasks';

document.addEventListener('DOMContentLoaded', e => {
  const tasks = getTasks();
  if (tasks.length > 0) {
    renderList(getTasks());
  }
});

refs.form.addEventListener('submit', tasks.addTask);
refs.list.addEventListener('click', tasks.deleteTask);
