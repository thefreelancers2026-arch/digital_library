import { describe, it, expect } from "vitest";
import { getFilters, mockBooks } from "@/lib/mock-data";

describe("getFilters", () => {
  it("returns sorted unique genres", () => {
    const filters = getFilters();
    expect(filters.genres.length).toBeGreaterThan(5);
    // Sorted
    for (let i = 1; i < filters.genres.length; i++) {
      expect(filters.genres[i - 1].localeCompare(filters.genres[i])).toBeLessThanOrEqual(0);
    }
    // Unique
    expect(new Set(filters.genres).size).toBe(filters.genres.length);
  });

  it("returns sorted unique authors", () => {
    const filters = getFilters();
    expect(filters.authors.length).toBeGreaterThan(10);
    expect(new Set(filters.authors).size).toBe(filters.authors.length);
  });

  it("returns sorted unique publishers", () => {
    const filters = getFilters();
    expect(filters.publishers.length).toBeGreaterThan(5);
    expect(new Set(filters.publishers).size).toBe(filters.publishers.length);
  });

  it("returns correct year range", () => {
    const filters = getFilters();
    const minYear = Math.min(...mockBooks.map((b) => b.year));
    const maxYear = Math.max(...mockBooks.map((b) => b.year));
    expect(filters.yearRange.min).toBe(minYear);
    expect(filters.yearRange.max).toBe(maxYear);
  });
});
