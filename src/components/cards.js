import { getCoverUrl } from '../api/openLibrary.js';
import { formatAuthors, formatYear } from '../utils/helpers.js';

// template elements from index.html
const cardTemplate = document.getElementById('book-card-template');
const favoriteTemplate = document.getElementById('favorite-item-template');

// returns a new copy of a template's content to be filled with data
function copyTemplate(template) {
  return template.content.firstElementChild.cloneNode(true);
}

// Shows the book's cover image, or the "No cover" placeholder if there is no cover.
// `coverBox` is the element that holds both the image and the placeholder.
function fillCover(coverBox, book) {
  const image = coverBox.querySelector('.cover');
  const placeholder = coverBox.querySelector('.cover-placeholder');

  if (book.cover_i) {
    image.src = getCoverUrl(book.cover_i);
    image.alt = `Cover of ${book.title}`;
  } else {
    image.hidden = true;
    placeholder.hidden = false;
  }
}

// create a card for the search results
export function createBookCard(book, isFavorite) {
  const card = copyTemplate(cardTemplate);
  card.setAttribute('data-key', book.key); // identifies which book the card shows

  // textContent to prevent text from the API inject HTML into the page
  card.querySelector('.book-card__title').textContent = book.title;
  card.querySelector('.book-card__authors').textContent = formatAuthors(book.author_name);
  card.querySelector('.book-card__year').textContent = formatYear(book.first_publish_year);

  if (isFavorite) {
    card.classList.add('is-favorite'); // CSS shows the filled heart
    card.querySelector('.favorite-button').textContent = 'Remove from Favorites';
  }

  const coverBox = card.querySelector('.book-card__cover');
  fillCover(coverBox, book);

  return card;
}

// create a row for the favorites list
export function createFavoriteItem(book) {
  const item = copyTemplate(favoriteTemplate);

  item.querySelector('.favorite-item__title').textContent = book.title;
  item.querySelector('.favorite-item__authors').textContent = formatAuthors(book.author_name);
  item.querySelector('.favorite-item__year').textContent = formatYear(book.first_publish_year);
  item.querySelector('.favorite-item__remove').setAttribute('data-key', book.key);

  const coverBox = item.querySelector('.favorite-item__cover');
  fillCover(coverBox, book);

  return item;
}