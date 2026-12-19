import { mountKeychain } from './keychain.js';

const motion = document.querySelector('#motion');
const theme = document.querySelector('#theme');
const language = document.querySelector('#language');
let paused = new URL(location.href).searchParams.get('static') === '1';
const scene = mountKeychain(document.querySelector('#stage'), {
  paused,
  onMotionAvailability: available => { motion.hidden = !available; },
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
  motion.textContent = english
    ? (paused ? 'Enable motion' : 'Pause motion')
    : (paused ? 'Включить движение' : 'Приостановить движение');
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
motion.addEventListener('click', () => {
  paused = !paused;
  scene.setPaused(paused);
  syncPreferences();
});
window.addEventListener('popstate', () => {
  paused = new URL(location.href).searchParams.get('static') === '1';
  scene.setPaused(paused);
  syncPreferences();
});
syncPreferences();
