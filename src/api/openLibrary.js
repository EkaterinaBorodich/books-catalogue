// constants that talk to the Open Library API
import { API_URL, COVERS_URL, RESULTS_LIMIT } from '../utils/constants.js';

// searches books by title, author or keyword and returns the list of books.
// `signal` cancels the request when a newer search starts.
export async function searchBooks(query, signal) {
  // Builds the part after "?" in the URL, e.g. q=harry+potter&fields=...&limit=24
  const params = new URLSearchParams({
    q: query,
    fields: 'key,title,author_name,first_publish_year,cover_i',
    limit: RESULTS_LIMIT,
  });

  const response = await fetch(`${API_URL}?${params}`, { signal });

  // check the status of the response
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  const data = await response.json();
  return data.docs; // the data are in the `docs` array
}

// address of a book's cover image medium size
export function getCoverUrl(coverId) {
  return `${COVERS_URL}/${coverId}-M.jpg`;
}