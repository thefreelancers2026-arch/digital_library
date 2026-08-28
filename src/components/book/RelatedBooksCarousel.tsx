import Image from "next/image";
import Link from "next/link";

interface RelatedBook {
  id: string;
  title: string;
  author: string;
  coverUrl: string;
}

export function RelatedBooksCarousel({ books }: { books: RelatedBook[] }) {
  if (!books || books.length === 0) return null;

  return (
    <div className="mt-16">
      <h3 className="text-lg font-semibold text-foreground mb-6 tracking-tight">
        Related Books
      </h3>
      <div className="flex overflow-x-auto pb-6 gap-4 snap-x scrollbar-thin">
        {books.map((book) => (
          <Link
            key={book.id}
            href={`/books/${book.id}`}
            className="flex-shrink-0 w-36 md:w-44 group snap-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-2xl"
          >
            {/* Mini double-bezel */}
            <div className="rounded-xl border border-border bg-surface-muted/30 p-1 mb-3">
              <div className="relative aspect-[2/3] w-full rounded-[calc(0.75rem-4px)] overflow-hidden bg-surface-muted">
                <Image
                  src={book.coverUrl}
                  alt={book.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  style={{ transitionTimingFunction: "var(--ease-out)" }}
                  sizes="176px"
                />
              </div>
            </div>
            <h4
              className="font-medium text-sm leading-snug text-foreground group-hover:text-primary transition-colors duration-200 line-clamp-2"
              style={{ transitionTimingFunction: "var(--ease-out)" }}
            >
              {book.title}
            </h4>
            <p className="text-xs text-text-muted mt-1 truncate">
              {book.author}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
