"use client";

import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

interface BookCardBook {
  id: string;
  title: string;
  author: string;
  genre: string;
  year: number;
  publisher: string;
  coverUrl: string;
}

export function BookCard({ book }: { book: BookCardBook }) {
  return (
    <Link
      href={`/books/${book.id}`}
      className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-2xl"
    >
      {/* Outer shell (double-bezel) */}
      <div
        className="rounded-2xl border border-border bg-surface-muted/30 p-1.5 transition-all duration-200 group-hover:border-border group-hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)]"
        style={{ transitionTimingFunction: "var(--ease-out)" }}
      >
        {/* Inner core */}
        <div className="flex flex-col h-full rounded-[calc(1rem-6px)] bg-surface overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
          {/* Cover image */}
          <div className="relative aspect-[2/3] w-full bg-surface-muted overflow-hidden">
            <Image
              src={book.coverUrl}
              alt={`Cover of ${book.title}`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              style={{ transitionTimingFunction: "var(--ease-out)" }}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </div>

          {/* Card body */}
          <div className="flex flex-col flex-1 p-4">
            <div className="flex justify-between items-start gap-2 mb-2.5">
              <Badge variant="secondary">{book.genre}</Badge>
              <span className="text-[11px] text-text-muted font-mono tabular-nums">
                {book.year}
              </span>
            </div>
            <h3
              className="font-semibold text-foreground line-clamp-2 leading-snug mb-1 transition-colors duration-200 group-hover:text-primary"
              style={{ transitionTimingFunction: "var(--ease-out)" }}
            >
              {book.title}
            </h3>
            <p className="text-sm text-text-muted">{book.author}</p>

            <div className="mt-auto pt-3 border-t border-border">
              <p className="text-xs text-text-muted/70 truncate">
                {book.publisher}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
