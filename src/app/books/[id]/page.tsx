import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { BookHero } from "@/components/book/BookHero";
import { BookMeta } from "@/components/book/BookMeta";
import { RelatedBooksCarousel } from "@/components/book/RelatedBooksCarousel";
import { mockBooks } from "@/lib/mock-data";

export default async function BookDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const book = mockBooks.find((b) => b.id === id);

  if (!book) {
    notFound();
  }

  const related = book.relatedBookIds
    .map((rid) => mockBooks.find((b) => b.id === rid))
    .filter(Boolean)
    .map((b) => ({
      id: b!.id,
      title: b!.title,
      author: b!.author,
      coverUrl: b!.coverUrl,
    }));

  return (
    <div className="container mx-auto px-4 md:px-6 py-10 max-w-5xl">
      <div className="mb-10">
        <Link
          href="/books"
          className="inline-flex items-center text-sm font-medium text-text-muted hover:text-foreground transition-colors duration-200 py-1"
          style={{ transitionTimingFunction: "var(--ease-out)" }}
        >
          <ChevronLeft className="w-4 h-4 mr-1" strokeWidth={1.75} />
          Back to Catalog
        </Link>
      </div>

      <BookHero
        title={book.title}
        author={book.author}
        coverUrl={book.coverUrl}
        availability={book.availability}
      />

      <div className="my-12">
        <BookMeta
          isbn={book.isbn}
          publisher={book.publisher}
          year={book.year}
          genre={book.genre}
        />
      </div>

      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2 space-y-8">
          <section>
            <h2 className="text-lg font-semibold mb-4 text-foreground">
              Synopsis
            </h2>
            <div className="text-text-muted leading-relaxed max-w-[65ch]">
              <p>{book.synopsis}</p>
            </div>
          </section>
        </div>
        <div className="md:col-span-1">
          <section className="rounded-xl border border-border bg-surface p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
            <h2 className="text-base font-semibold mb-3 text-foreground">
              About the Author
            </h2>
            <p className="text-sm text-text-muted leading-relaxed">
              {book.authorBio}
            </p>
          </section>
        </div>
      </div>

      <RelatedBooksCarousel books={related} />
    </div>
  );
}
