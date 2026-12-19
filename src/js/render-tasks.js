import refs from './refs';

// Створення розмітки елемента списку завдань
function createTaskMarkup({ title, description, id }) {
  return `<li class="task-list-item" data-id="${id}">
      <button class="task-list-item-btn">Delete</button>
      <h3>${title}</h3>
      <p>${description}</p>
    </li>`;
}

// Створення розмітки елемента списку завдань та відображення її на сторінці
export function renderTask(data) {
  refs.list.insertAdjacentHTML('afterbegin', createTaskMarkup(data));
}

// Створення розмітки елементів з масиву завдань та відображення її на сторінці
export function renderList(arr) {
  const sortedArr = arr.toSorted((a, b) => b.id - a.id);
  refs.list.innerHTML = sortedArr.map(item => createTaskMarkup(item)).join('');
}
