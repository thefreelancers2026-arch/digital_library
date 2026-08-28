/**
 * Shared Zod schemas for API request validation and response typing.
 * Centralised so both API routes and tests can import them.
 */
import { z } from "zod/v4";

// ── /api/books query params ──────────────────────────────────
export const booksQuerySchema = z.object({
  q: z.string().optional().default(""),
  genre: z.string().optional().default(""),
  author: z.string().optional().default(""),
  publisher: z.string().optional().default(""),
  year_min: z.coerce.number().int().optional(),
  year_max: z.coerce.number().int().optional(),
  sort: z
    .enum(["relevance", "title_asc", "title_desc", "year_desc", "year_asc"])
    .optional()
    .default("relevance"),
  page: z.coerce.number().int().positive().optional().default(1),
  pageSize: z.coerce.number().int().positive().max(100).optional().default(12),
});

export type BooksQuery = z.infer<typeof booksQuerySchema>;

// ── /api/books response ──────────────────────────────────────
export const bookItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  author: z.string(),
  genre: z.string(),
  year: z.number().int(),
  publisher: z.string(),
  coverUrl: z.string().url(),
});

export const booksResponseSchema = z.object({
  items: z.array(bookItemSchema),
  page: z.number().int().positive(),
  pageSize: z.number().int().positive(),
  total: z.number().int().nonnegative(),
});

export type BooksResponse = z.infer<typeof booksResponseSchema>;

// ── /api/filters response ────────────────────────────────────
export const filtersResponseSchema = z.object({
  genres: z.array(z.string()),
  authors: z.array(z.string()),
  publishers: z.array(z.string()),
  yearRange: z.object({
    min: z.number().int(),
    max: z.number().int(),
  }),
});

export type FiltersResponse = z.infer<typeof filtersResponseSchema>;

// ── /api/books/[id] param ────────────────────────────────────
export const bookIdParamSchema = z.object({
  id: z.string().regex(/^b_\d+$/, "Invalid book ID format"),
});

// ── /api/books/[id] response ─────────────────────────────────
export const relatedBookSchema = z.object({
  id: z.string(),
  title: z.string(),
  coverUrl: z.string().url(),
  author: z.string(),
});

export const bookDetailResponseSchema = z.object({
  id: z.string(),
  title: z.string(),
  author: z.string(),
  genre: z.string(),
  year: z.number().int(),
  publisher: z.string(),
  coverUrl: z.string().url(),
  isbn: z.string(),
  synopsis: z.string(),
  authorBio: z.string(),
  availability: z.enum(["available", "checked_out", "reserved"]),
  relatedBookIds: z.array(z.string()),
  related: z.array(relatedBookSchema),
});

export type BookDetailResponse = z.infer<typeof bookDetailResponseSchema>;
