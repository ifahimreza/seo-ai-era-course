import Link from "next/link";
import { landing } from "@/lib/landing";

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-canvas/95 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-x-4 px-5">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center text-sm font-semibold tracking-tight text-ink"
        >
          {landing.courseName}
        </Link>
        <nav aria-label="Course" className="flex items-center gap-1 sm:gap-3">
          <Link
            href="/day/1"
            className="inline-flex min-h-11 items-center px-2 text-sm text-ink"
          >
            {landing.header.start}
          </Link>
          <Link
            href="/#gurus"
            className="inline-flex min-h-11 items-center px-2 text-sm text-ink"
          >
            {landing.header.gurus}
          </Link>
        </nav>
      </div>
    </header>
  );
}
