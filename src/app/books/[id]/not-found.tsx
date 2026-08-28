import Link from "next/link";
import { BookX } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <div className="rounded-full bg-surface-muted border border-border p-5 mb-6">
        <BookX className="w-10 h-10 text-text-muted" strokeWidth={1.5} />
      </div>
      <h2 className="text-2xl font-bold text-foreground mb-2 tracking-tight">
        Book Not Found
      </h2>
      <p className="text-sm text-text-muted max-w-sm mb-8 leading-relaxed">
        We could not find the book you are looking for. It may have been removed
        or the link might be broken.
      </p>
      <Link
        href="/books"
        className="inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background bg-primary text-white hover:bg-primary/90 active:scale-[0.97] h-10 px-5 py-2 shadow-[0_1px_2px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.1)]"
        style={{ transitionTimingFunction: "var(--ease-out)" }}
      >
        Return to Catalog
      </Link>
    </div>
  );
}
