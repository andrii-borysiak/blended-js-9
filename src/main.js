import refs from './js/refs';
import * as tasks from './js/tasks';

refs.form.addEventListener('submit', tasks.addTask);
refs.list.addEventListener('click', tasks.deleteTask);
