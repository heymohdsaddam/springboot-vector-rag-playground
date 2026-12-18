# MovieMatch | React + Vite

React conversion of the original MovieMatch HTML page. The original styling and all 30 movie records (including descriptions, years, industries and poster URLs) are retained.

## Run locally

Install Node.js 22 LTS (or another supported Vite 6 version). In this folder:

```sh
npm install
npm run dev
```

Open the URL printed by Vite (normally http://localhost:5173).

Start your existing backend separately. The Vite proxy forwards `/movies` requests to `http://localhost:3000` by default. If your backend uses a different port, copy `.env.example` to `.env`, change `BACKEND_URL`, and restart Vite. On PowerShell: `Copy-Item .env.example .env`.

## Existing backend contract

- `GET /movies/search?query=<text>`
- `GET /movies/<encoded movie title>/similar`

Both endpoints are expected to return an array like:

```json
[{"title":"Interstellar","match":0.85}]
```

The frontend matches returned titles against the local catalog (case-insensitively). No embeddings or similarity calculations take place in React. The backend is not included in the original upload, so you must run your own implementation. The catalog and filters work without the backend; semantic search and recommendations require it. Poster images require internet access; an SVG placeholder is used on image errors.

## Production

```sh
npm run build
npm run preview
```

The output is in `dist/`. The Vite development/preview proxy does not become part of the static build. For production, serve `dist/` through your backend or configure your hosting/reverse proxy to forward `/movies` to the backend on the same origin.

## Structure

- `src/App.jsx`: search and selected movie state
- `src/components/`: reusable UI components
- `src/data/movies.js`: original movie catalog
- `src/services/movieApi.js`: API requests
- `src/utils/poster.js`: image fallback
- `src/index.css`: original responsive stylesheet
- `vite.config.js`: React plugin and API proxy
