import { STORAGE_KEYS } from '../utils/constants.js';

// reads a value from localStorage and returns `defaultValue` if nothing is saved or the saved data is broken.
function load(key, defaultValue) {
  const saved = localStorage.getItem(key);

  if (saved === null) {
    return defaultValue;//nothing is in the localStorage yet
  }

  try {
    return JSON.parse(saved);
  } catch {
    return defaultValue;//if saved is not a valid JSON 
  }
}
//save in localStorage as JSON
function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
//returns saved favorites or [] if there are none saved
export function loadFavorites() {
  const favorites = load(STORAGE_KEYS.FAVORITES, []);

  if (!Array.isArray(favorites)) {
    return [];
  }

  //skips broken entries, so bad saved data dont crash anything in the app
  return favorites.filter((book) => book && book.key);
}
// save favorites in local storage
export function saveFavorites(favorites) {
  save(STORAGE_KEYS.FAVORITES, favorites);
}
//returns the saved theme
export function loadTheme() {
  return load(STORAGE_KEYS.THEME, 'light');
}
//saves the theme
export function saveTheme(theme) {
  save(STORAGE_KEYS.THEME, theme);
}