import { NextRequest, NextResponse } from "next/server";
import { mockBooks } from "@/lib/mock-data";
import { bookIdParamSchema } from "@/lib/schemas";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  // Validate ID format
  const paramParsed = bookIdParamSchema.safeParse({ id });
  if (!paramParsed.success) {
    return NextResponse.json(
      { error: "Invalid book ID format" },
      { status: 400 }
    );
  }

  const book = mockBooks.find((b) => b.id === id);

  if (!book) {
    return NextResponse.json({ error: "Book not found" }, { status: 404 });
  }

  // Populate related books based on relatedBookIds
  const related = book.relatedBookIds
    .map((rid) => mockBooks.find((b) => b.id === rid))
    .filter(Boolean)
    .map((b) => ({
      id: b!.id,
      title: b!.title,
      coverUrl: b!.coverUrl,
      author: b!.author,
    }));

  return NextResponse.json({
    ...book,
    related,
  });
}
