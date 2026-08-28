# UI/UX Design Specifications — Digital Library Management Platform

## 1. Component Hierarchy

```
<App>
 └─ <CatalogPage>            (/books)
     ├─ <SearchBar>
     ├─ <FilterPanel>
     │   ├─ <FilterSelect genre />
     │   ├─ <FilterSelect author />
     │   ├─ <FilterRangeSlider year />
     │   ├─ <FilterSelect publisher />
     │   └─ <ClearFiltersButton>
     ├─ <SortDropdown>
     ├─ <BookGrid>
     │   └─ <BookCard> (repeated)
     ├─ <Pagination>
     └─ <EmptyState> / <ErrorState> / <SkeletonGrid> (conditional)
 └─ <BookDetailPage>         (/books/:id)
     ├─ <BookHero>            (cover, title, author, availability badge)
     ├─ <BookMeta>            (ISBN, publisher, year, genre)
     ├─ <SynopsisSection>
     ├─ <AuthorBioSection>
     └─ <RelatedBooksCarousel>
```

## 2. Design Tokens

| Token | Value |
|---|---|
| Color / Primary | `#1E3A8A` (indigo-900) |
| Color / Accent | `#F59E0B` (amber-500) |
| Color / Surface | `#FFFFFF` |
| Color / Surface-Muted | `#F3F4F6` |
| Color / Text-Primary | `#111827` |
| Color / Text-Muted | `#6B7280` |
| Color / Error | `#DC2626` |
| Spacing scale | 4 / 8 / 12 / 16 / 24 / 32 / 48 (px) |
| Radius | 8px cards, 6px inputs, 999px pills (genre tags) |
| Font / Heading | Inter, 600 weight |
| Font / Body | Inter, 400 weight |
| Font sizes | 12 / 14 / 16 / 20 / 24 / 32 (px) |
| Grid | 4-col mobile → 8-col tablet → 12-col desktop, 24px gutter |

## 3. Responsive Behavior
- **Mobile (<640px):** filters collapse behind a "Filters" toggle button; when open, they appear as a bottom-anchored
  overlay panel. Grid is single-column.
- **Tablet (640–1024px):** 2–3 column grid; filters behind the same toggle.
- **Desktop (>1024px):** persistent left filter sidebar; 3–4 column grid.

## 4. States
- **Loading:** skeleton cards matching the grid's final layout (not a spinner) to avoid layout shift.
- **Empty (no results):** icon + "No books match your filters" + prominent "Clear filters" action.
- **Error:** inline banner with retry button; page doesn't unmount already-rendered content if it's a re-fetch.

## 5. Accessibility
- All interactive filter controls are real `<button>`/`<select>`/`<input>` elements — never `<div onClick>`.
- Filter panel uses `role="group"` with `aria-label` per facet (e.g. "Filter by genre").
- Active filter count announced via `aria-live="polite"` region when results update.
- Full keyboard navigation: Tab order follows visual order; Escape closes the mobile filter sheet; Enter/Space
  toggles filter chips.
- Book cards are focusable and activate on Enter, with visible focus rings (not just browser default suppressed).
- Color contrast meets WCAG AA (verified token pairs above against `#FFFFFF`/`#111827`).
- Images require `alt` text (book title + "cover"); decorative icons use `aria-hidden="true"`.
