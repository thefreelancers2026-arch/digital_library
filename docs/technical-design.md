# Technical Design & Architecture — Digital Library Management Platform

## 1. Stack
- Next.js 16 (App Router) + TypeScript (project uses `src/` directory layout)
- Tailwind CSS v4 for styling
- Zod for API query-param validation
- SWR for client-side data fetching with request deduplication
- Mock data layer (JSON/in-memory) served via Next.js Route Handlers, structured so it can swap to a real DB
  (Postgres/Prisma) later without changing the frontend contract.
- Deployed on Vercel (Edge + serverless functions, built-in CDN caching for static assets).

## 2. System Architecture

```mermaid
flowchart LR
    Client["Client (Next.js / React)\nCatalog Grid + Filters + URL State"] --> API["API Routes\n/api/books, /api/filters"]
    API --> Cache["Edge Cache\n(Vercel CDN / stale-while-revalidate)"]
    API --> DB["Data Layer\n(Mock JSON now → Postgres later)"]
```

- **Client**: owns UI state, but treats the URL as the single source of truth for filters/search/sort/page.
- **API**: two endpoints — `/api/books` (paginated, filtered, sorted list) and `/api/filters` (distinct values for
  Genre/Author/Publisher/Year, used to populate filter controls without hardcoding).
- **Cache**: list responses are cacheable per unique query-string (good fit for CDN edge caching since results
  are deterministic per filter combination).

## 3. URL Search-Param Synchronization Strategy
All catalog state lives in the URL so any view is shareable and survives refresh/back-button:

```
/books?genre=fantasy,scifi&author=tolkien&year_min=1950&year_max=2000&q=ring&sort=year_desc&page=2
```

- Filters use comma-separated values for multi-select facets.
- On any UI change (filter click, search keystroke, sort change), the client updates the URL via
  `router.replace()` (not `push`) to avoid polluting browser history on every keystroke — a `push` is only used
  for pagination (so back button steps through pages).
- Search input is debounced client-side before it touches the URL/API to avoid request storms.
- On mount, the page reads `searchParams` and hydrates filter/search/sort UI state from it — this makes deep
  links and refreshes consistent with what generated them.
- "Clear All" is a single URL replace to the base path with no query params.

## 4. API Contracts

### `GET /api/books`
Query params: `genre`, `author`, `publisher`, `year_min`, `year_max`, `q`, `sort`, `page`, `pageSize`

Response:
```json
{
  "items": [
    { "id": "b_123", "title": "Dune", "author": "Frank Herbert", "genre": "Sci-Fi",
      "year": 1965, "publisher": "Chilton Books", "coverUrl": "..." }
  ],
  "page": 1,
  "pageSize": 20,
  "total": 134
}
```

### `GET /api/filters`
Returns distinct facet values so filter controls are data-driven, not hardcoded:
```json
{
  "genres": ["Fantasy", "Sci-Fi", "..."],
  "authors": ["..."],
  "publishers": ["..."],
  "yearRange": { "min": 1900, "max": 2026 }
}
```

### `GET /api/books/:id`
```json
{
  "id": "b_123", "title": "Dune", "isbn": "978-0441013593", "synopsis": "...",
  "authorBio": "...", "availability": "available", "publisher": "Chilton Books",
  "related": [{ "id": "b_456", "title": "Dune Messiah" }]
}
```

## 5. State Management
No global store needed — filter/search/sort/page state derives entirely from `useSearchParams()`; React Query
(or SWR) handles data fetching/caching keyed by the full query string, giving free request de-duplication and
background revalidation.

## 6. Performance Notes
- Debounce search (300ms).
- Virtualize the grid only if item counts exceed ~200 (not needed for MVP-scale mock data).
- Use `next/image` for cover thumbnails with responsive sizes.
