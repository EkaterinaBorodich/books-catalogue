import { createBookCard, createFavoriteItem } from './cards.js';
import { pluralize } from '../utils/helpers.js';

// all page elements the app works with
export const elements = {
  searchForm: document.getElementById('search-form'),
  searchInput: document.getElementById('search-input'),
  status: document.getElementById('status'),
  authorFilter: document.getElementById('author-filter'),
  bookGrid: document.getElementById('book-grid'),
  favoritesList: document.getElementById('favorites-list'),
  favoritesCount: document.getElementById('favorites-count'),
  favoritesEmpty: document.getElementById('favorites-empty'),
  themeToggle: document.getElementById('theme-toggle'),
};

// shows the books as cards
export function renderBooks(books, favorites) {
  elements.bookGrid.innerHTML = ''; // removes the old cards

  books.forEach((book) => {
    const isFavorite = favorites.some((favorite) => favorite.key === book.key);
    const card = createBookCard(book, isFavorite);
    elements.bookGrid.append(card);
  });
}

// shows the saved books in the Favorites panel
export function renderFavorites(favorites) {
  elements.favoritesList.innerHTML = ''; // removes the old rows

  favorites.forEach((book) => {
    const item = createFavoriteItem(book);
    elements.favoritesList.append(item);
  });

  elements.favoritesCount.textContent = `${pluralize(favorites.length, 'book')} saved`;
  elements.favoritesEmpty.hidden = favorites.length > 0; // hides "No favorites yet" when there are some
}

// shows a message above the results.
// `type` used by CSS: 'loading' adding a spinner, 'error' making the text red.
export function renderStatus(message, type = '') {
  elements.status.textContent = message;
  elements.status.setAttribute('data-status', type);
}

// filling the author dropdown with the authors of the current results
export function renderAuthorFilter(authors) {
  const select = elements.authorFilter;
  select.innerHTML = '<option value="">All authors</option>'; //start with "all authors"

  authors.forEach((author) => {
    const option = document.createElement('option');//create option
    option.value = author;//fill in with aiuthor
    option.textContent = author;
    select.append(option);//add to the dropdown
  });

  select.disabled = authors.length === 0; // disabled dropdown when there are no authors
}

// adds data-theme on <html>; CSS changes the colors and moves the switch knob
export function renderTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
}