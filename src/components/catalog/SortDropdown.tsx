"use client";

import { useRouter, useSearchParams } from "next/navigation";

const sortOptions = [
  { value: "relevance", label: "Relevance" },
  { value: "title_asc", label: "Title (A\u2013Z)" },
  { value: "title_desc", label: "Title (Z\u2013A)" },
  { value: "year_desc", label: "Year (Newest)" },
  { value: "year_asc", label: "Year (Oldest)" },
];

export function SortDropdown() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentSort = searchParams.get("sort") || "relevance";

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const currentParams = new URLSearchParams(searchParams.toString());
    if (e.target.value === "relevance") {
      currentParams.delete("sort");
    } else {
      currentParams.set("sort", e.target.value);
    }
    currentParams.set("page", "1");
    router.replace(`?${currentParams.toString()}`, { scroll: false });
  };

  return (
    <div className="flex items-center gap-2.5">
      <label
        htmlFor="sort-select"
        className="text-[13px] font-medium text-text-muted"
      >
        Sort by
      </label>
      <select
        id="sort-select"
        value={currentSort}
        onChange={handleSortChange}
        className="h-9 rounded-lg border border-border bg-surface px-3 py-1 text-sm text-foreground transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 cursor-pointer appearance-none pr-8"
        style={{
          transitionTimingFunction: "var(--ease-out)",
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2371717a' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 8px center",
        }}
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
