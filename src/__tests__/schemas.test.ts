import { describe, it, expect } from "vitest";
import {
  booksQuerySchema,
  booksResponseSchema,
  filtersResponseSchema,
  bookIdParamSchema,
  bookDetailResponseSchema,
} from "@/lib/schemas";
import { filterBooks } from "@/lib/filter-books";
import { getFilters, mockBooks } from "@/lib/mock-data";

describe("Zod schemas", () => {
  // ── booksQuerySchema ────────────────────────────────────────
  describe("booksQuerySchema", () => {
    it("parses valid params", () => {
      const result = booksQuerySchema.safeParse({
        q: "dune",
        genre: "Sci-Fi",
        sort: "title_asc",
        page: "2",
        pageSize: "10",
      });
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.q).toBe("dune");
        expect(result.data.page).toBe(2);
        expect(result.data.pageSize).toBe(10);
      }
    });

    it("applies defaults for missing params", () => {
      const result = booksQuerySchema.safeParse({});
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.q).toBe("");
        expect(result.data.sort).toBe("relevance");
        expect(result.data.page).toBe(1);
        expect(result.data.pageSize).toBe(12);
      }
    });

    it("rejects invalid sort value", () => {
      const result = booksQuerySchema.safeParse({ sort: "invalid_sort" });
      expect(result.success).toBe(false);
    });

    it("rejects pageSize > 100", () => {
      const result = booksQuerySchema.safeParse({ pageSize: "101" });
      expect(result.success).toBe(false);
    });

    it("rejects negative page", () => {
      const result = booksQuerySchema.safeParse({ page: "-1" });
      expect(result.success).toBe(false);
    });

    it("coerces string numbers to numbers", () => {
      const result = booksQuerySchema.safeParse({
        year_min: "1950",
        year_max: "2000",
      });
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.year_min).toBe(1950);
        expect(result.data.year_max).toBe(2000);
      }
    });
  });

  // ── booksResponseSchema ─────────────────────────────────────
  describe("booksResponseSchema", () => {
    it("validates a real filterBooks response", () => {
      const response = filterBooks({});
      const result = booksResponseSchema.safeParse(response);
      expect(result.success).toBe(true);
    });

    it("validates a filtered response", () => {
      const response = filterBooks({ genre: "Sci-Fi", q: "dune" });
      const result = booksResponseSchema.safeParse(response);
      expect(result.success).toBe(true);
    });

    it("rejects missing fields", () => {
      const result = booksResponseSchema.safeParse({
        items: [],
        page: 1,
        // missing pageSize and total
      });
      expect(result.success).toBe(false);
    });
  });

  // ── filtersResponseSchema ───────────────────────────────────
  describe("filtersResponseSchema", () => {
    it("validates real getFilters output", () => {
      const filters = getFilters();
      const result = filtersResponseSchema.safeParse(filters);
      expect(result.success).toBe(true);
    });

    it("rejects missing yearRange", () => {
      const result = filtersResponseSchema.safeParse({
        genres: [],
        authors: [],
        publishers: [],
        // missing yearRange
      });
      expect(result.success).toBe(false);
    });
  });

  // ── bookIdParamSchema ───────────────────────────────────────
  describe("bookIdParamSchema", () => {
    it("accepts valid book IDs", () => {
      expect(bookIdParamSchema.safeParse({ id: "b_001" }).success).toBe(true);
      expect(bookIdParamSchema.safeParse({ id: "b_065" }).success).toBe(true);
    });

    it("rejects invalid book IDs", () => {
      expect(bookIdParamSchema.safeParse({ id: "invalid" }).success).toBe(
        false
      );
      expect(bookIdParamSchema.safeParse({ id: "001" }).success).toBe(false);
      expect(bookIdParamSchema.safeParse({ id: "" }).success).toBe(false);
    });
  });

  // ── bookDetailResponseSchema ────────────────────────────────
  describe("bookDetailResponseSchema", () => {
    it("validates a real book with related", () => {
      const book = mockBooks[0];
      const related = book.relatedBookIds
        .map((rid) => mockBooks.find((b) => b.id === rid))
        .filter(Boolean)
        .map((b) => ({
          id: b!.id,
          title: b!.title,
          coverUrl: b!.coverUrl,
          author: b!.author,
        }));

      const result = bookDetailResponseSchema.safeParse({
        ...book,
        related,
      });
      expect(result.success).toBe(true);
    });

    it("rejects missing required fields", () => {
      const result = bookDetailResponseSchema.safeParse({
        id: "b_001",
        title: "Test",
        // missing many fields
      });
      expect(result.success).toBe(false);
    });
  });
});
