"use client";

import { useSearchParams } from "next/navigation";
import { SearchBarInput } from "./SearchBarInput";

/**
 * SearchBar wrapper — passes the URL query as initial value.
 * External resets (e.g. Clear All) are detected inside SearchBarInput
 * via a ref that tracks the last value *we* pushed to the URL.
 */
export function SearchBar() {
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") || "";

  return <SearchBarInput urlQuery={urlQuery} />;
}
