import { mountKeychain } from './keychain.js';

const theme = document.querySelector('#theme');
const language = document.querySelector('#language');
const scene = mountKeychain(document.querySelector('#stage'), {
  paused: new URL(location.href).searchParams.get('static') === '1',
});

function syncPreferences() {
  const params = new URL(location.href).searchParams;
  const dark = params.get('theme') === 'dark';
  const english = params.get('lang') === 'en';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.documentElement.lang = english ? 'en' : 'ru';
  document.title = document.querySelector('#title').textContent = english ? 'Keychain' : 'Брелок';
  theme.setAttribute('aria-label', english ? 'Dark theme' : 'Тёмная тема');
  theme.setAttribute('aria-pressed', dark);
  language.lang = english ? 'ru' : 'en';
  language.setAttribute('aria-label', english ? 'Переключить на русский' : 'Switch to English');
  scene.setTheme(dark);
}

function toggle(parameter, value) {
  const url = new URL(location.href);
  if (url.searchParams.get(parameter) === value) url.searchParams.delete(parameter);
  else url.searchParams.set(parameter, value);
  history.pushState({}, '', url);
  syncPreferences();
}

theme.addEventListener('click', () => toggle('theme', 'dark'));
language.addEventListener('click', () => toggle('lang', 'en'));
window.addEventListener('popstate', () => {
  scene.setPaused(new URL(location.href).searchParams.get('static') === '1');
  syncPreferences();
});
syncPreferences();
