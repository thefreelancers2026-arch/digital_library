import { NextRequest, NextResponse } from "next/server";
import { booksQuerySchema } from "@/lib/schemas";
import { filterBooks } from "@/lib/filter-books";

export async function GET(request: NextRequest) {
  const raw = Object.fromEntries(request.nextUrl.searchParams.entries());
  const parsed = booksQuerySchema.safeParse(raw);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid query parameters", details: parsed.error.issues },
      { status: 400 }
    );
  }

  const result = filterBooks(parsed.data);
  return NextResponse.json(result);
}
