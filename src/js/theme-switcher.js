import { saveTheme } from './local-storage-api';

// Зміна теми
export function changeTheme() {
  document.documentElement.classList.toggle('theme-dark');
  document.documentElement.classList.toggle('theme-light');
  saveTheme(document.documentElement.classList[0]);
}
