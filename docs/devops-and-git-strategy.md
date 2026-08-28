# Git & DevOps Strategy — Digital Library Management Platform

## 1. Branching Strategy
**Trunk-based, lightweight** (appropriate for a solo/small take-home; GitFlow's long-lived release branches are
overkill here):
- `main` — always deployable; protected, requires PR + passing CI.
- `feat/<short-name>` — short-lived feature branches, e.g. `feat/catalog-filters`, `feat/book-detail-page`.
- Merge via squash-merge to keep `main` history linear and readable.

## 2. PR Rules
- Every PR must pass lint + typecheck + tests before merge (enforced by CI, not manually).
- PR description includes: what changed, why, and a screenshot/GIF for UI changes.
- Self-review checklist in PR template: no `console.log`, no `any` types without justification, loading/error
  states covered for new data-fetching code.

## 3. CI/CD Pipeline (GitHub Actions)
```yaml
name: CI
on: [pull_request, push]
jobs:
  build-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm run test
      - run: npm run build
```
- On merge to `main`: Vercel auto-deploys to production.
- On PR open: Vercel generates a unique preview deployment URL, posted as a PR comment — lets a reviewer click
  through the actual filtered/search UI before approving.

## 4. Environment Isolation
| Env | Branch/Trigger | Data source | Purpose |
|---|---|---|---|
| Development | local | mock JSON | day-to-day dev |
| Preview | any open PR | mock JSON / seeded test DB | review & demo per-PR |
| Production | `main` | production data source | live submission URL |

Environment variables (API base URL, feature flags) are managed via Vercel's per-environment env var settings,
never committed to the repo. `.env.example` documents required keys without values.

## 5. Testing Strategy
- Unit tests (Vitest/Jest) for the filter-reducer/URL-param parsing logic — this is the highest-risk correctness
  area (combined filter+search+sort logic).
- Component tests (React Testing Library) for `FilterPanel` and `BookGrid` empty/loading/error states.
- One end-to-end smoke test (Playwright) covering: load catalog → apply filter → search → open detail page.
