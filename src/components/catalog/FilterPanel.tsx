"use client";

import { useCallback, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import useSWR from "swr";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal, X } from "lucide-react";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

interface FiltersData {
  genres: string[];
  authors: string[];
  publishers: string[];
  yearRange: { min: number; max: number };
}

export function FilterPanel({
  mobileOnly,
  desktopOnly,
}: {
  mobileOnly?: boolean;
  desktopOnly?: boolean;
} = {}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data, error, isLoading } = useSWR<FiltersData>(
    "/api/filters",
    fetcher
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeGenres =
    searchParams.get("genre")?.split(",").filter(Boolean) || [];
  const activeAuthors =
    searchParams.get("author")?.split(",").filter(Boolean) || [];
  const activePublishers =
    searchParams.get("publisher")?.split(",").filter(Boolean) || [];
  const minYear = searchParams.get("year_min");
  const maxYear = searchParams.get("year_max");

  const updateFilters = useCallback(
    (key: string, values: string[]) => {
      const currentParams = new URLSearchParams(searchParams.toString());
      if (values.length > 0) {
        currentParams.set(key, values.join(","));
      } else {
        currentParams.delete(key);
      }
      currentParams.set("page", "1");
      router.replace(`?${currentParams.toString()}`, { scroll: false });
    },
    [router, searchParams]
  );

  const toggleFacet = (key: string, value: string, activeList: string[]) => {
    const isSelected = activeList.includes(value);
    const newValues = isSelected
      ? activeList.filter((v) => v !== value)
      : [...activeList, value];
    updateFilters(key, newValues);
  };

  const clearFilters = () => {
    router.replace("/books", { scroll: false });
  };

  const hasActiveFilters = Array.from(searchParams.keys()).some(
    (k) => !["page", "pageSize"].includes(k)
  );

  const activeFilterCount =
    activeGenres.length +
    activeAuthors.length +
    activePublishers.length +
    (minYear ? 1 : 0) +
    (maxYear ? 1 : 0) +
    (searchParams.get("q") ? 1 : 0) +
    (searchParams.get("sort") ? 1 : 0);

  if (isLoading) {
    if (mobileOnly) {
      return <div className="h-9 w-24 bg-surface-muted/60 animate-pulse rounded-lg" />;
    }
    if (desktopOnly) {
      return (
        <div className="space-y-5 animate-pulse">
          <div className="h-5 w-20 bg-surface-muted/60 rounded" />
          <div className="h-32 bg-surface-muted/60 rounded-lg" />
          <div className="h-24 bg-surface-muted/60 rounded-lg" />
        </div>
      );
    }
    return null;
  }

  if (error || !data) {
    return <div className="text-error text-sm">Failed to load filters.</div>;
  }

  const filterContent = (
    <div
      className="space-y-6 w-full lg:w-64 flex-shrink-0"
      role="group"
      aria-label="Filters"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-text-muted">
          Filters
        </h2>
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="text-xs h-auto py-1 text-primary hover:text-primary"
            >
              Clear All
            </Button>
          )}
          <button
            className="lg:hidden p-1 text-text-muted hover:text-foreground transition-colors duration-200"
            onClick={() => setMobileOpen(false)}
            aria-label="Close filters"
            style={{ transitionTimingFunction: "var(--ease-out)" }}
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <FacetGroup
        title="Genre"
        ariaLabel="Filter by genre"
        items={data.genres}
        activeItems={activeGenres}
        onToggle={(val) => toggleFacet("genre", val, activeGenres)}
      />

      <FacetGroup
        title="Author"
        ariaLabel="Filter by author"
        items={data.authors}
        activeItems={activeAuthors}
        onToggle={(val) => toggleFacet("author", val, activeAuthors)}
      />

      <FacetGroup
        title="Publisher"
        ariaLabel="Filter by publisher"
        items={data.publishers}
        activeItems={activePublishers}
        onToggle={(val) => toggleFacet("publisher", val, activePublishers)}
      />

      {/* Year Range Filter */}
      <div
        className="space-y-3"
        role="group"
        aria-label="Filter by publication year"
      >
        <h3 className="font-medium text-[13px] text-text-muted">
          Publication Year
        </h3>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder={data.yearRange.min.toString()}
            className="w-full h-8 px-2.5 text-sm border border-border rounded-lg bg-surface text-foreground placeholder:text-text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition-colors duration-200 font-mono tabular-nums"
            style={{ transitionTimingFunction: "var(--ease-out)" }}
            value={minYear || ""}
            onChange={(e) => {
              const currentParams = new URLSearchParams(
                searchParams.toString()
              );
              if (e.target.value)
                currentParams.set("year_min", e.target.value);
              else currentParams.delete("year_min");
              currentParams.set("page", "1");
              router.replace(`?${currentParams.toString()}`, {
                scroll: false,
              });
            }}
            aria-label="Minimum year"
          />
          <span className="text-text-muted/50 text-xs">{"\u2013"}</span>
          <input
            type="number"
            placeholder={data.yearRange.max.toString()}
            className="w-full h-8 px-2.5 text-sm border border-border rounded-lg bg-surface text-foreground placeholder:text-text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition-colors duration-200 font-mono tabular-nums"
            style={{ transitionTimingFunction: "var(--ease-out)" }}
            value={maxYear || ""}
            onChange={(e) => {
              const currentParams = new URLSearchParams(
                searchParams.toString()
              );
              if (e.target.value)
                currentParams.set("year_max", e.target.value);
              else currentParams.delete("year_max");
              currentParams.set("page", "1");
              router.replace(`?${currentParams.toString()}`, {
                scroll: false,
              });
            }}
            aria-label="Maximum year"
          />
        </div>
      </div>
    </div>
  );

  // Mobile-only: just the toggle button + overlay
  if (mobileOnly) {
    return (
      <>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setMobileOpen(true)}
          className="flex items-center gap-2"
        >
          <SlidersHorizontal className="w-4 h-4" strokeWidth={1.5} />
          Filters
          {activeFilterCount > 0 && (
            <span className="bg-primary text-white text-[10px] font-medium rounded-full w-5 h-5 flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </Button>

        {mobileOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm">
            <div className="absolute bottom-0 left-0 right-0 bg-surface border-t border-border rounded-t-2xl p-6 max-h-[80vh] overflow-y-auto animate-in slide-in-from-bottom">
              {filterContent}
            </div>
          </div>
        )}
      </>
    );
  }

  // Desktop-only: inline sidebar
  if (desktopOnly) {
    return <>{filterContent}</>;
  }

  // Fallback: both (shouldn't be used with new layout, but safe)
  return (
    <>
      <div className="lg:hidden mb-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setMobileOpen(true)}
          className="flex items-center gap-2"
        >
          <SlidersHorizontal className="w-4 h-4" strokeWidth={1.5} />
          Filters
          {activeFilterCount > 0 && (
            <span className="bg-primary text-white text-[10px] font-medium rounded-full w-5 h-5 flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </Button>
      </div>
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm">
          <div className="absolute bottom-0 left-0 right-0 bg-surface border-t border-border rounded-t-2xl p-6 max-h-[80vh] overflow-y-auto animate-in slide-in-from-bottom">
            {filterContent}
          </div>
        </div>
      )}
      <div className="hidden lg:block">{filterContent}</div>
    </>
  );
}

function FacetGroup({
  title,
  ariaLabel,
  items,
  activeItems,
  onToggle,
}: {
  title: string;
  ariaLabel: string;
  items: string[];
  activeItems: string[];
  onToggle: (val: string) => void;
}) {
  return (
    <div className="space-y-3" role="group" aria-label={ariaLabel}>
      <h3 className="font-medium text-[13px] text-text-muted">{title}</h3>
      <div className="flex flex-col gap-1.5 max-h-48 overflow-y-auto pr-2">
        {items.map((item) => (
          <label
            key={item}
            className="flex items-center gap-2.5 cursor-pointer group py-0.5"
          >
            <div className="relative flex items-center justify-center w-4 h-4">
              <input
                type="checkbox"
                className="peer sr-only"
                checked={activeItems.includes(item)}
                onChange={() => onToggle(item)}
              />
              <div className="w-4 h-4 border border-border rounded bg-surface peer-checked:bg-primary peer-checked:border-primary transition-all duration-200 group-hover:border-text-muted" />
              {activeItems.includes(item) && (
                <svg
                  className="absolute w-3 h-3 text-white pointer-events-none"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              )}
            </div>
            <span
              className="text-sm text-text-muted transition-colors duration-200 group-hover:text-foreground"
              style={{ transitionTimingFunction: "var(--ease-out)" }}
            >
              {item}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}
