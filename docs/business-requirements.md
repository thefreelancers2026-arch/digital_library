# Business & Functional Requirements — Digital Library Management Platform

## 1. Purpose
A public-facing catalog that lets readers discover books through faceted search/filtering and view detailed
metadata per title, with all view state shareable via URL.

## 2. Personas

### Persona A — "Browsing Reader" (Priya, 28)
- Doesn't know exactly what she wants; explores by genre and publication year.
- Needs: fast filtering, clear empty states, ability to bookmark/share a filtered view with a friend.

### Persona B — "Targeted Searcher" (Arun, 41, librarian)
- Knows the title/author he's looking for.
- Needs: instant, forgiving search across title/author/publisher; fast path to detail page.

### Persona C — "Cataloguer / Admin" (out of scope for MVP, noted for future)
- Would need CRUD on catalog entries. Not built in this assessment — read-only catalog only.

## 3. User Stories & Acceptance Criteria

**US-1: As a reader, I can browse a paginated grid of books so I can discover titles.**
- AC: Grid shows cover, title, author, genre, year, publisher for each item.
- AC: Pagination controls do not full-page-reload.

**US-2: As a reader, I can filter by Genre, Author, Publication Year, and Publisher, combined.**
- AC: Selecting multiple filters narrows results using AND (intersecting) logic.
- AC: Filter state is reflected in the URL query string.

**US-3: As a reader, I can search by title/author/publisher, and the search respects active filters.**
- AC: Searching "Tolkien" while Genre=Fantasy is active only returns Fantasy results matching Tolkien.
- AC: Search is debounced (≥300ms) to avoid excessive re-renders/requests.

**US-4: As a reader, I can clear all filters and search in one action.**
- AC: "Clear All" resets filters, search, sort, and pagination to default and updates the URL.

**US-5: As a reader, I can sort results by Title (A–Z/Z–A), Publication Year (Newest/Oldest), and Relevance.**
- AC: Sort selection persists in the URL and survives page refresh.

**US-6: As a reader, I can open a book's detail page to see full metadata.**
- AC: Route `/books/:id` shows cover, ISBN, synopsis, author bio, availability, publisher, related titles.
- AC: Invalid/missing ID shows a clear "not found" state, not a crash.

## 4. MVP Scope
**In scope:** catalog grid, filters, search, sort, URL sync, detail page, responsive layout, loading/empty/error states.
**Out of scope:** authentication, borrowing/reservation workflow, admin CRUD, reviews/ratings, payments.

## 5. Edge Cases to Handle
- Zero results after filter+search combination → distinct empty state with a "clear filters" shortcut.
- Slow/failed API response → skeleton loaders, retry affordance on error.
- Deep-linking directly to a filtered URL (e.g. shared link) must render the same state on load.
- Book with missing optional fields (no synopsis, no cover) degrades gracefully.
