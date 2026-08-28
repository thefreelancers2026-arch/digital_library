import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import Link from "next/link";
import { BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Digital Library Platform",
  description: "A modern digital library catalog",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} antialiased bg-background text-foreground h-full`}
    >
      <body className="min-h-full flex flex-col">
        <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-xl backdrop-saturate-150">
          <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
            <Link
              href="/books"
              className="flex items-center gap-2.5 font-semibold text-foreground text-lg tracking-tight transition-colors duration-200 hover:text-primary"
              style={{ transitionTimingFunction: "var(--ease-out)" }}
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary">
                <BookOpen className="w-[18px] h-[18px]" strokeWidth={1.75} />
              </div>
              <span>Library</span>
            </Link>
          </div>
        </header>
        <main className="flex-1 flex flex-col">{children}</main>
      </body>
    </html>
  );
}
