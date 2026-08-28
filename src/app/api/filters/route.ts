import { NextResponse } from "next/server";
import { getFilters } from "@/lib/mock-data";
import { filtersResponseSchema } from "@/lib/schemas";

export async function GET() {
  const filters = getFilters();

  // Validate response shape with Zod
  const parsed = filtersResponseSchema.safeParse(filters);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Internal data error", details: parsed.error.issues },
      { status: 500 }
    );
  }

  return NextResponse.json(parsed.data);
}
