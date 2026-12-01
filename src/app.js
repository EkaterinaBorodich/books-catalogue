import { searchBooks } from './api/openLibrary.js';
import { loadFavorites, saveFavorites, loadTheme, saveTheme } from './storage/storage.js';
import {
  elements,
  renderBooks,
  renderFavorites,
  renderStatus,
  renderAuthorFilter,
  renderTheme,
} from './components/view.js';
import { debounce } from './utils/debounce.js';
import { getAuthors, filterByAuthor, pluralize } from './utils/helpers.js';
import { DEBOUNCE_DELAY } from './utils/constants.js';

// app state
const state = {
  books: [], // results of the last search
  author: '', // selected author, '' for all authors
  favorites: loadFavorites(),
  theme: loadTheme(),
};

// search that is loading currently, so a new search can cancel it
let currentRequest = null;

// shows the search results filtered by the selected author
function showBooks() {
  const books = filterByAuthor(state.books, state.author);
  renderBooks(books, state.favorites);
}

// searches books and shows the result
async function search(text, message) {
  const query = text.trim();

  // сancel the previous search
  if (currentRequest) {
    currentRequest.abort();
  }

  // Clear the old results
  state.books = [];
  state.author = '';
  renderAuthorFilter([]);
  showBooks();

  if (query === '') {
    renderStatus('Enter a query.');
    return;
  }

  // Open Library rejects queries that are too short (422 error)
  if (query.length < 3) {
    renderStatus('Enter at least 3 characters.');
    return;
  }

  renderStatus('Loading…', 'loading');
  currentRequest = new AbortController();

  try {
    state.books = await searchBooks(query, currentRequest.signal);
  } catch (error) {
    // AbortError when a newer search cancelled current
    if (error.name !== 'AbortError') {
      renderStatus('Network error. Check your connection and try again.', 'error');
    }
    return;
  }

  if (state.books.length === 0) {
    renderStatus(`Nothing found for “${query}”.`);
    return;
  }

  if (message) {
    renderStatus(message);
  } else {
    renderStatus(`Found ${pluralize(state.books.length, 'book')} for “${query}”.`);
  }

  renderAuthorFilter(getAuthors(state.books));
  showBooks();
}

// save the new favorites list and update the page
function setFavorites(favorites) {
  state.favorites = favorites;
  saveFavorites(favorites);
  renderFavorites(favorites);
  showBooks(); // update the hearts and buttons on the cards
}

// add the book to favorites or remove it 
function toggleFavorite(bookKey) {
  const isSaved = state.favorites.some((book) => book.key === bookKey);

  if (isSaved) {
    removeFavorite(bookKey);
  } else {
    const book = state.books.find((item) => item.key === bookKey);
    setFavorites([book, ...state.favorites]); // the new book followed by the old ones
  }
}
//remove from favorites
function removeFavorite(bookKey) {
  const favorites = state.favorites.filter((book) => book.key !== bookKey);
  setFavorites(favorites);
}
//change theme
function toggleTheme() {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  saveTheme(state.theme);
  renderTheme(state.theme);
}

export function initApp() {
  const searchWhileTyping = debounce(search, DEBOUNCE_DELAY);

  // search while typing once the user stops 
  elements.searchInput.addEventListener('input', () => {
    searchWhileTyping(elements.searchInput.value);
  });

  // "Find" button or Enter search
  elements.searchForm.addEventListener('submit', (event) => {
    event.preventDefault(); // don't reload the page
    searchWhileTyping.cancel(); // currently running the search so no need to run it again after the pause
    search(elements.searchInput.value);
  });

  elements.authorFilter.addEventListener('change', () => {
    state.author = elements.authorFilter.value;
    showBooks();
  });

  // one click listener for all cards 
  // both the "Add to Favorites" button and the heart add or remove the book
  elements.bookGrid.addEventListener('click', (event) => {
    const button = event.target.closest('.favorite-button, .heart-button');
    if (button) {
      const card = button.closest('.book-card');
      toggleFavorite(card.getAttribute('data-key'));
    }
  });

  // one click listener for all "Remove" buttons in the favorites list
  elements.favoritesList.addEventListener('click', (event) => {
    const button = event.target.closest('.favorite-item__remove');
    if (button) {
      removeFavorite(button.getAttribute('data-key'));
    }
  });

  elements.themeToggle.addEventListener('click', toggleTheme);

  // first render that restores the theme and favorites from localStorage
  renderTheme(state.theme);
  renderFavorites(state.favorites);

  // shows some books right away
  search('classics', 'Popular classics to get you started.');
}