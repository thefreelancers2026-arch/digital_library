import { describe, it, expect } from "vitest";
import { filterBooks } from "@/lib/filter-books";
import { mockBooks } from "@/lib/mock-data";

describe("filterBooks", () => {
  // ── Dataset sanity ────────────────────────────────────────
  it("should have at least 60 books in the mock data", () => {
    expect(mockBooks.length).toBeGreaterThanOrEqual(60);
  });

  // ── Filters ───────────────────────────────────────────────
  describe("genre filter", () => {
    it("filters by a single genre", () => {
      const result = filterBooks({ genre: "Horror" });
      expect(result.items.length).toBeGreaterThan(0);
      result.items.forEach((b) => expect(b.genre).toBe("Horror"));
    });

    it("filters by multiple genres (OR within facet)", () => {
      const result = filterBooks({ genre: "Horror,Dystopian", pageSize: 100 });
      expect(result.items.length).toBeGreaterThan(0);
      result.items.forEach((b) =>
        expect(["Horror", "Dystopian"]).toContain(b.genre)
      );
    });
  });

  describe("author filter", () => {
    it("filters by author", () => {
      const result = filterBooks({ author: "George Orwell" });
      expect(result.items.length).toBe(2); // 1984, Animal Farm
      result.items.forEach((b) => expect(b.author).toBe("George Orwell"));
    });
  });

  describe("publisher filter", () => {
    it("filters by publisher", () => {
      const result = filterBooks({ publisher: "Allen & Unwin" });
      expect(result.items.length).toBe(3); // Tolkien trilogy
      result.items.forEach((b) => expect(b.publisher).toBe("Allen & Unwin"));
    });
  });

  describe("year range filter", () => {
    it("filters by minimum year", () => {
      const result = filterBooks({ year_min: 2000, pageSize: 100 });
      result.items.forEach((b) => expect(b.year).toBeGreaterThanOrEqual(2000));
    });

    it("filters by maximum year", () => {
      const result = filterBooks({ year_max: 1900, pageSize: 100 });
      result.items.forEach((b) => expect(b.year).toBeLessThanOrEqual(1900));
    });

    it("filters by year range", () => {
      const result = filterBooks({
        year_min: 1950,
        year_max: 1970,
        pageSize: 100,
      });
      result.items.forEach((b) => {
        expect(b.year).toBeGreaterThanOrEqual(1950);
        expect(b.year).toBeLessThanOrEqual(1970);
      });
    });
  });

  describe("AND logic across facets", () => {
    it("applies AND between genre and author", () => {
      const result = filterBooks({
        genre: "Sci-Fi",
        author: "Frank Herbert",
        pageSize: 100,
      });
      expect(result.items.length).toBe(3); // Dune, Dune Messiah, Children of Dune
      result.items.forEach((b) => {
        expect(b.genre).toBe("Sci-Fi");
        expect(b.author).toBe("Frank Herbert");
      });
    });

    it("genre+author combination yielding zero results", () => {
      const result = filterBooks({
        genre: "Romance",
        author: "Frank Herbert",
      });
      expect(result.items.length).toBe(0);
      expect(result.total).toBe(0);
    });
  });

  // ── Search ────────────────────────────────────────────────
  describe("search", () => {
    it("searches by title", () => {
      const result = filterBooks({ q: "dune", pageSize: 100 });
      expect(result.items.length).toBeGreaterThanOrEqual(3);
      result.items.forEach((b) => {
        const lower = `${b.title} ${b.author} ${b.publisher}`.toLowerCase();
        expect(lower).toContain("dune");
      });
    });

    it("searches by author", () => {
      const result = filterBooks({ q: "tolkien", pageSize: 100 });
      expect(result.items.length).toBe(3);
      result.items.forEach((b) =>
        expect(b.author.toLowerCase()).toContain("tolkien")
      );
    });

    it("searches by publisher", () => {
      const result = filterBooks({ q: "gnome", pageSize: 100 });
      result.items.forEach((b) =>
        expect(b.publisher.toLowerCase()).toContain("gnome")
      );
    });
  });

  describe("combined search + filter", () => {
    it("search within filtered genre", () => {
      const result = filterBooks({
        genre: "Fantasy",
        q: "tolkien",
        pageSize: 100,
      });
      expect(result.items.length).toBe(3);
      result.items.forEach((b) => {
        expect(b.genre).toBe("Fantasy");
        expect(b.author.toLowerCase()).toContain("tolkien");
      });
    });

    it("search + genre that produces empty results", () => {
      const result = filterBooks({
        genre: "Horror",
        q: "austen",
      });
      expect(result.items.length).toBe(0);
      expect(result.total).toBe(0);
    });
  });

  // ── Sorting ───────────────────────────────────────────────
  describe("sorting", () => {
    it("sorts by title A-Z", () => {
      const result = filterBooks({ sort: "title_asc", pageSize: 100 });
      for (let i = 1; i < result.items.length; i++) {
        expect(
          result.items[i - 1].title.localeCompare(result.items[i].title)
        ).toBeLessThanOrEqual(0);
      }
    });

    it("sorts by title Z-A", () => {
      const result = filterBooks({ sort: "title_desc", pageSize: 100 });
      for (let i = 1; i < result.items.length; i++) {
        expect(
          result.items[i - 1].title.localeCompare(result.items[i].title)
        ).toBeGreaterThanOrEqual(0);
      }
    });

    it("sorts by year newest first", () => {
      const result = filterBooks({ sort: "year_desc", pageSize: 100 });
      for (let i = 1; i < result.items.length; i++) {
        expect(result.items[i - 1].year).toBeGreaterThanOrEqual(
          result.items[i].year
        );
      }
    });

    it("sorts by year oldest first", () => {
      const result = filterBooks({ sort: "year_asc", pageSize: 100 });
      for (let i = 1; i < result.items.length; i++) {
        expect(result.items[i - 1].year).toBeLessThanOrEqual(
          result.items[i].year
        );
      }
    });

    it("relevance sort is deterministic (same input → same output)", () => {
      const a = filterBooks({ q: "the", pageSize: 100 });
      const b = filterBooks({ q: "the", pageSize: 100 });
      expect(a.items.map((i) => i.id)).toEqual(b.items.map((i) => i.id));
    });

    it("relevance sort ranks exact title match highest", () => {
      const result = filterBooks({ q: "dune", pageSize: 100 });
      // "Dune" (exact) should be first
      expect(result.items[0].title).toBe("Dune");
    });
  });

  // ── Pagination ────────────────────────────────────────────
  describe("pagination", () => {
    it("defaults to page 1 with pageSize 12", () => {
      const result = filterBooks({});
      expect(result.page).toBe(1);
      expect(result.pageSize).toBe(12);
      expect(result.items.length).toBeLessThanOrEqual(12);
    });

    it("returns correct total regardless of page", () => {
      const page1 = filterBooks({ page: 1 });
      const page2 = filterBooks({ page: 2 });
      expect(page1.total).toBe(page2.total);
      expect(page1.total).toBe(mockBooks.length);
    });

    it("returns different items for different pages", () => {
      const page1 = filterBooks({ page: 1 });
      const page2 = filterBooks({ page: 2 });
      expect(page1.items[0].id).not.toBe(page2.items[0].id);
    });

    it("returns empty items for page beyond total", () => {
      const result = filterBooks({ page: 999 });
      expect(result.items.length).toBe(0);
      expect(result.total).toBe(mockBooks.length);
    });

    it("respects custom pageSize", () => {
      const result = filterBooks({ pageSize: 5 });
      expect(result.items.length).toBe(5);
      expect(result.pageSize).toBe(5);
    });
  });

  // ── Clear All (empty params) ──────────────────────────────
  describe("clear all", () => {
    it("returns all books with no params", () => {
      const result = filterBooks({});
      expect(result.total).toBe(mockBooks.length);
    });
  });
});
