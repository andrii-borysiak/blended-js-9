import refs from './js/refs';
import { getTasks } from './js/local-storage-api';
import { renderList } from './js/render-tasks';
import * as tasks from './js/tasks';
import { changeTheme } from './js/theme-switcher';

document.addEventListener('DOMContentLoaded', e => {
  const tasks = getTasks();
  if (tasks.length > 0) {
    renderList(getTasks());
  }
});

refs.form.addEventListener('submit', tasks.addTask);
refs.list.addEventListener('click', tasks.deleteTask);
refs.btn.addEventListener('click', changeTheme);
