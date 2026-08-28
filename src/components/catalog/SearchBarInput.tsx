"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface SearchBarInputProps {
  urlQuery: string;
}

export function SearchBarInput({ urlQuery }: SearchBarInputProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(urlQuery);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Tracks the last value WE pushed to the URL, so we can distinguish
  // our own debounced updates from external changes (e.g. Clear All).
  const lastPushedRef = useRef(urlQuery);

  // Sync local state when URL changes externally (Clear All, back button)
  // but NOT when it changes from our own debounced push.
  useEffect(() => {
    if (urlQuery !== lastPushedRef.current) {
      setQuery(urlQuery);
      lastPushedRef.current = urlQuery;
    }
  }, [urlQuery]);

  const pushToUrl = useCallback(
    (value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set("q", value);
      } else {
        params.delete("q");
      }
      params.set("page", "1");
      lastPushedRef.current = value;
      router.replace(`?${params.toString()}`, { scroll: false });
    },
    [router, searchParams]
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    // Debounce >= 300ms
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      pushToUrl(value);
    }, 300);
  };

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div className="relative w-full max-w-md">
      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
        <Search
          className="h-4 w-4 text-text-muted"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </div>
      <Input
        type="text"
        placeholder="Search by title, author, or publisher..."
        className="pl-10 pr-4 w-full h-11 bg-surface-muted/50 border-border"
        value={query}
        onChange={handleChange}
        aria-label="Search books"
      />
    </div>
  );
}
