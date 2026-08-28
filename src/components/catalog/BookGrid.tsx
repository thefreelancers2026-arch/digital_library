"use client";

import { useSearchParams, useRouter } from "next/navigation";
import useSWR from "swr";
import { BookCard } from "./BookCard";
import { Pagination } from "./Pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { SearchX } from "lucide-react";

interface BookItem {
  id: string;
  title: string;
  author: string;
  genre: string;
  year: number;
  publisher: string;
  coverUrl: string;
}

interface BooksResponse {
  items: BookItem[];
  page: number;
  pageSize: number;
  total: number;
}

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function BookGrid() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const queryString = searchParams.toString();
  const url = `/api/books${queryString ? `?${queryString}` : ""}`;

  const { data, error, isLoading } = useSWR<BooksResponse>(url, fetcher);

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="rounded-2xl border border-border bg-surface p-8 shadow-[0_4px_24px_rgba(0,0,0,0.3)]">
          <h3 className="text-lg font-semibold mb-2 text-foreground">
            Something went wrong
          </h3>
          <p className="text-text-muted mb-6 text-sm max-w-[280px]">
            We could not load the catalog. Please try again.
          </p>
          <Button onClick={() => window.location.reload()} variant="outline">
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="rounded-2xl border border-border bg-surface-muted/30 p-1.5">
            <div className="rounded-[calc(1rem-6px)] bg-surface overflow-hidden">
              <Skeleton className="aspect-[2/3] w-full rounded-none" />
              <div className="p-4 space-y-3">
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-3 w-1/2" />
                <Skeleton className="h-3 w-1/3" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!data || data.items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="rounded-full bg-surface-muted border border-border p-5 mb-5">
          <SearchX className="w-7 h-7 text-text-muted" strokeWidth={1.5} />
        </div>
        <h3 className="text-lg font-semibold mb-2 text-foreground">
          No books found
        </h3>
        <p className="text-sm text-text-muted mb-6 max-w-[280px]">
          No books match your current filters.
        </p>
        <Button onClick={() => router.push("/books")} size="sm">
          Clear all filters
        </Button>
      </div>
    );
  }

  return (
    <div>
      <div
        className="mb-5 text-[13px] text-text-muted font-mono tabular-nums"
        aria-live="polite"
        aria-atomic="true"
      >
        Showing {(data.page - 1) * data.pageSize + 1}
        {"\u2013"}
        {Math.min(data.page * data.pageSize, data.total)} of {data.total} books
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {data.items.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
      <Pagination
        page={data.page}
        pageSize={data.pageSize}
        total={data.total}
      />
    </div>
  );
}
