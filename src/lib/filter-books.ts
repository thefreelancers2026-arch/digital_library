/**
 * Pure filter/sort/paginate logic extracted for testability.
 * The API route delegates to these functions.
 */
import { mockBooks, type Book } from "./mock-data";

export interface QueryParams {
  q?: string;
  genre?: string;
  author?: string;
  publisher?: string;
  year_min?: number;
  year_max?: number;
  sort?: "relevance" | "title_asc" | "title_desc" | "year_desc" | "year_asc";
  page?: number;
  pageSize?: number;
}

export function filterBooks(params: QueryParams, books: Book[] = mockBooks) {
  const {
    q = "",
    genre = "",
    author = "",
    publisher = "",
    year_min,
    year_max,
    sort = "relevance",
    page = 1,
    pageSize = 12,
  } = params;

  const searchTerm = q.toLowerCase();
  const genres = genre ? genre.split(",").filter(Boolean) : [];
  const authors = author ? author.split(",").filter(Boolean) : [];
  const publishers = publisher ? publisher.split(",").filter(Boolean) : [];

  // Filter
  const filtered = books.filter((book) => {
    if (searchTerm) {
      const match =
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm) ||
        book.publisher.toLowerCase().includes(searchTerm);
      if (!match) return false;
    }
    if (genres.length > 0 && !genres.includes(book.genre)) return false;
    if (authors.length > 0 && !authors.includes(book.author)) return false;
    if (publishers.length > 0 && !publishers.includes(book.publisher))
      return false;
    if (year_min !== undefined && book.year < year_min) return false;
    if (year_max !== undefined && book.year > year_max) return false;
    return true;
  });

  // Sort on a copy
  const sorted = [...filtered];

  if (sort !== "relevance") {
    sorted.sort((a, b) => {
      let cmp = 0;
      switch (sort) {
        case "title_asc":
          cmp = a.title.localeCompare(b.title);
          break;
        case "title_desc":
          cmp = b.title.localeCompare(a.title);
          break;
        case "year_desc":
          cmp = b.year - a.year;
          break;
        case "year_asc":
          cmp = a.year - b.year;
          break;
      }
      if (cmp === 0) cmp = a.title.localeCompare(b.title);
      if (cmp === 0) cmp = a.id.localeCompare(b.id);
      return cmp;
    });
  } else if (searchTerm) {
    const score = (book: Book): number => {
      const t = book.title.toLowerCase();
      if (t === searchTerm) return 4;
      if (t.startsWith(searchTerm)) return 3;
      if (t.includes(searchTerm)) return 2;
      if (book.author.toLowerCase().includes(searchTerm)) return 1;
      return 0;
    };
    sorted.sort((a, b) => {
      const diff = score(b) - score(a);
      if (diff !== 0) return diff;
      const titleCmp = a.title.localeCompare(b.title);
      if (titleCmp !== 0) return titleCmp;
      return a.id.localeCompare(b.id);
    });
  }

  // Paginate
  const total = sorted.length;
  const start = (page - 1) * pageSize;
  const paginated = sorted.slice(start, start + pageSize);

  const items = paginated.map(
    ({ id, title, author, genre, year, publisher, coverUrl }) => ({
      id,
      title,
      author,
      genre,
      year,
      publisher,
      coverUrl,
    })
  );

  return { items, page, pageSize, total };
}
