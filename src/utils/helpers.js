// helpers for showing and filtering books.

// if there are several authors it joins them; if no authors it returns "Unknown author"
export function formatAuthors(authors) {
  if (!authors || authors.length === 0) {
    return 'Unknown author';
  }
  return authors.join(', ');
}

// returns year; if there is no year returns "Year unknown"
export function formatYear(year) {
  if (!year) {
    return 'Year unknown';
  }
  return year;
}

// pluralizing the 'book' in favorites if 1 returns "1 book", if 3 returns "3 books"
export function pluralize(count, word) {
  if (count === 1) {
    return `1 ${word}`;
  }
  return `${count} ${word}s`;
}

// returns all authors of the books, each one only once, sorted A–Z
export function getAuthors(books) {
  const authors = [];

  books.forEach((book) => {
    const bookAuthors = book.author_name || [];

    bookAuthors.forEach((author) => {
      if (!authors.includes(author)) {
        authors.push(author);
      }
    });
  });

  return authors.sort();
}

// shows only the books by the given author, returns '' for all authors
export function filterByAuthor(books, author) {
  if (author === '') {
    return books;
  }
  return books.filter((book) => book.author_name && book.author_name.includes(author));
}