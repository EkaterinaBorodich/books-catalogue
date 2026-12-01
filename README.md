# Simple Books Catalogue

A small web application for searching books through the [Open Library API](https://openlibrary.org/developers/api),
viewing the results as cards and saving favorite books. Favorites and the selected theme are stored in `localStorage`,
so they are restored after a page reload.

Written in plain JavaScript (ES6+), HTML and CSS, with no frameworks or third-party libraries.
Vite is used only as the build tool.

**Live demo:** (https://books-catalogue-delta.vercel.app/)

## Task

Build a simple books catalogue in plain JavaScript (no frameworks or libraries), bundled with Vite or Webpack.

- Search books by title, author or keyword with the [Open Library Search API](https://openlibrary.org/dev/docs/api/search) using `fetch`
- Show the results as cards: cover (or a "No cover" placeholder), title, author(s), first publish year and an "Add to Favorites" button
- Save favorites in `localStorage`, restore them after a reload and show them in a separate section where they can be removed
- Show the states: loading, error ("Nothing found", network error) and empty input ("Enter a query")
- Responsive layout, clean folder structure, logic separated from presentation

Bonus: filter by author, theme switch, live search with debounce, deployment.

## How to run the app

Requirements: [Node.js](https://nodejs.org/) 20.19+ or 22.12+ and npm.

```bash
# 1. Install dependencies (only Vite, as a dev dependency)
npm install

# 2. Start the development server at http://localhost:5173
npm run dev

# 3. Build the optimized production version into dist/
npm run build

# 4. Preview the production build locally at http://localhost:4173
npm run preview
```

The production build contains only three items:

```
dist/
├── index.html   # page markup
├── bundle.js    # all JavaScript and CSS, minified
└── assets/      # icons
```

## Features

- Search by title, author or keyword with the **Find** button or the Enter key
- **Live search** while typing (800 ms debounce); an outdated request is cancelled with `AbortController`
- Book cards with cover, title, author(s), year of first publication and an "Add to Favorites" button;
  a heart on the cover shows saved books and works as a shortcut
- "No cover" placeholder for books without a cover
- Favorites section: view saved books and remove them; saved in `localStorage` and restored on reload
- States: loading, nothing found, network error, empty input ("Enter a query")
- **Filter by author** within the current results
- **Light / dark theme** switch, saved in `localStorage`
- Responsive layout for desktop, tablet and mobile

## Folder structure

```
├── index.html               # page markup + <template>s for the book card and the favorites item
├── vite.config.js           # build config: output = index.html + bundle.js + assets/
├── package.json
└── src/
    ├── main.js              # adds the CSS and starts the app
    ├── app.js               # app state and what happens on search, clicks and theme switch
    ├── api/
    │   └── openLibrary.js   # request to the Open Library API
    ├── storage/
    │   └── storage.js       # favorites and theme in localStorage
    ├── components/
    │   ├── cards.js         # fills the book card and favorites item templates
    │   └── view.js          # renders results, favorites, status, author filter and theme
    ├── utils/
    │   ├── constants.js     # API URLs and search settings
    │   ├── debounce.js      # delays the live search until the user stops typing
    │   └── helpers.js       # formatting and filtering books
    ├── assets/              # SVG icons
    └── style.css            # all styles: variables, themes, layout, components
```

## Deployment

The app is deployed on [Vercel](https://vercel.com), connected to the project's GitHub repository.
Vercel detects Vite, runs `npm run build` and publishes the `dist/` folder.
Every push to the `main` branch updates the live site automatically.