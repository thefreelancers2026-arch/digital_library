import { Suspense } from "react";
import { SearchBar } from "@/components/catalog/SearchBar";
import { FilterPanel } from "@/components/catalog/FilterPanel";
import { SortDropdown } from "@/components/catalog/SortDropdown";
import { BookGrid } from "@/components/catalog/BookGrid";

export default function CatalogPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-8 md:py-10">
      {/* Header: title + search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 md:mb-10">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            Library Catalog
          </h1>
          <p className="text-text-muted mt-1 text-sm md:text-[15px]">
            Discover your next great read.
          </p>
        </div>
        <Suspense
          fallback={
            <div className="h-11 w-full md:w-64 bg-surface-muted/60 animate-pulse rounded-lg" />
          }
        >
          <SearchBar />
        </Suspense>
      </div>

      {/* Mobile toolbar: filters + sort on one row */}
      <div className="flex items-center justify-between gap-3 mb-5 lg:hidden">
        <Suspense
          fallback={
            <div className="h-9 w-24 bg-surface-muted/60 animate-pulse rounded-lg" />
          }
        >
          <FilterPanel mobileOnly />
        </Suspense>
        <Suspense
          fallback={
            <div className="h-9 w-36 bg-surface-muted/60 animate-pulse rounded-lg" />
          }
        >
          <SortDropdown />
        </Suspense>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block lg:w-64 flex-shrink-0">
          <Suspense
            fallback={
              <div className="h-96 w-full bg-surface-muted/60 animate-pulse rounded-lg" />
            }
          >
            <FilterPanel desktopOnly />
          </Suspense>
        </aside>

        <div className="flex-1 min-w-0">
          {/* Desktop sort (hidden on mobile since it's in the toolbar above) */}
          <div className="hidden lg:flex justify-end mb-6">
            <Suspense
              fallback={
                <div className="h-9 w-40 bg-surface-muted/60 animate-pulse rounded-lg" />
              }
            >
              <SortDropdown />
            </Suspense>
          </div>

          <Suspense
            fallback={
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-border bg-surface-muted/30 p-1.5"
                  >
                    <div className="rounded-[calc(1rem-6px)] bg-surface overflow-hidden">
                      <div className="aspect-[2/3] w-full bg-surface-muted/60 animate-pulse" />
                      <div className="p-4 space-y-3">
                        <div className="h-4 w-2/3 bg-surface-muted/60 animate-pulse rounded" />
                        <div className="h-3 w-1/2 bg-surface-muted/60 animate-pulse rounded" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            }
          >
            <BookGrid />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
