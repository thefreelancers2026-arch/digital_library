# Digital Library Platform

A modern, dark-themed digital library catalog built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and Zod. Browse, search, filter, and sort a collection of 65+ books with full URL state synchronization.

## Live Demo

> **https://digitallibrary-iota.vercel.app**

---

## Screenshots

| Catalog (Dark Mode) | Book Detail |
|---|---|
| ![Catalog](docs/screenshots/catalog.png) | ![Detail](docs/screenshots/detail.png) |

---

## Features

- **Faceted Filtering** — Genre, Author, Publisher, Publication Year range with AND/intersection logic
- **Search** — Debounced (300ms) search across title, author, and publisher within active filters
- **Sorting** — Title A–Z / Z–A, Year Newest / Oldest, deterministic Relevance scoring
- **URL State Sync** — Every filter, search, sort, and page is reflected in the URL; shareable, bookmarkable, and survives refresh
- **Pagination** — `router.push()` for page changes (back button steps through pages), `router.replace()` for filter/sort/search
- **Book Detail** — Cover, ISBN, synopsis, author bio, availability badge, related books carousel
- **Responsive** — Mobile filter overlay, tablet 2-col, desktop 4-col with persistent sidebar
- **Zod Validation** — All 3 API endpoints validated with shared Zod schemas
- **Loading / Empty / Error States** — Skeleton cards, empty-state illustration, error with retry
- **Accessibility** — ARIA labels, `role="group"`, `aria-live="polite"`, keyboard-navigable, focus rings

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16.3.3 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4, Geist font |
| Validation | Zod 4 |
| Data Fetching | SWR |
| Data | Mock JSON (structured for Postgres swap) |
| Testing | Vitest (46 unit tests) + Playwright (E2E) |
| Deployment | Vercel |

## System Architecture

![System Architecture](docs/system-architecture.png)

> Source: [`docs/system-architecture.mermaid`](docs/system-architecture.mermaid)

```
Client (Next.js / React)          API Layer (Route Handlers)       Data Layer
┌──────────────────────┐          ┌──────────────────────┐         ┌─────────────────┐
│ Catalog Page         │──URL──▶  │ /api/books           │──────▶  │ Mock JSON       │
│  Filters + Search    │          │ /api/filters          │──────▶  │  → Postgres     │
│  Sort + Pagination   │          │ /api/books/:id        │──────▶  │    later        │
│ Book Detail Page     │──────▶   └──────────────────────┘         │ Edge Cache (CDN)│
└──────────────────────┘                                           └─────────────────┘
```

## Getting Started

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9

### Installation

```bash
git clone https://github.com/<your-username>/library-platform.git
cd library-platform
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — redirects to `/books`.

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript type checking |
| `npm run test` | Vitest unit tests (46 tests) |
| `npm run test:e2e` | Playwright end-to-end test |

### CI Pipeline

All five checks must pass before merge:

```bash
npm run lint        # 0 errors
npm run typecheck   # clean
npm run test        # 46/46 passed
npm run build       # compiled successfully
npm run test:e2e    # 1/1 passed
```

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── books/          # GET /api/books (paginated, filtered, sorted)
│   │   │   └── [id]/       # GET /api/books/:id (detail)
│   │   └── filters/        # GET /api/filters (distinct facet values)
│   ├── books/
│   │   ├── page.tsx         # Catalog page
│   │   └── [id]/
│   │       ├── page.tsx     # Book detail page
│   │       └── not-found.tsx
│   ├── globals.css          # Design tokens (dark theme)
│   └── layout.tsx           # Root layout (Geist font, nav)
├── components/
│   ├── catalog/             # SearchBar, FilterPanel, SortDropdown, BookCard, BookGrid, Pagination
│   ├── book/                # BookHero, BookMeta, RelatedBooksCarousel
│   └── ui/                  # Button, Badge, Input, Skeleton
├── lib/
│   ├── mock-data.ts         # 65 books dataset
│   ├── filter-books.ts      # Pure filter/sort/paginate logic
│   ├── schemas.ts           # Shared Zod schemas
│   └── utils.ts             # cn() utility
├── __tests__/               # 46 Vitest unit tests
e2e/
└── catalog-flow.spec.ts     # Playwright E2E: catalog → filter → search → detail
docs/
├── business-requirements.md
├── technical-design.md
├── ui-ux-design-specs.md
├── devops-and-git-strategy.md
├── system-architecture.mermaid
└── system-architecture.png
```

## Demo Notes

### URL State Sync

Every interaction updates the URL. Try these example URLs:

- **Filtered view:** `/books?genre=Fantasy&sort=year_desc`
- **Search within filter:** `/books?genre=Sci-Fi&q=dune&sort=relevance`
- **Year range:** `/books?year_min=1950&year_max=2000`
- **Page 2:** `/books?page=2`
- **Combined:** `/books?genre=Fantasy,Sci-Fi&q=the&sort=title_asc&page=1`

Copy any URL, paste in a new tab — exact same state loads.

### Filter Logic

- Filters use **AND (intersection)** logic — selecting Genre=Fantasy + Author=Tolkien shows only books matching both.
- Search operates **within** the active filter subset.
- "Clear All" resets everything to the base `/books` route.

### Relevance Sort

Deterministic scoring when a search query is active:
1. Exact title match → score 4
2. Title starts with query → score 3
3. Title contains query → score 2
4. Author contains query → score 1
5. Tiebreaker: alphabetical by title, then by ID

### Responsive Behavior

- **Mobile (<640px):** Single-column grid, filters behind a "Filters" button (bottom sheet overlay)
- **Tablet (640–1024px):** 2–3 column grid
- **Desktop (>1024px):** 4-column grid with persistent left filter sidebar

## Documentation

Detailed specs are in `/docs`:

- [Business Requirements](docs/business-requirements.md) — User stories, acceptance criteria, edge cases
- [Technical Design](docs/technical-design.md) — Architecture, API contracts, URL sync strategy
- [UI/UX Design Specs](docs/ui-ux-design-specs.md) — Component hierarchy, design tokens, responsive behavior, accessibility
- [DevOps & Git Strategy](docs/devops-and-git-strategy.md) — Branching, CI/CD, testing strategy

## License

Private — assessment submission.
