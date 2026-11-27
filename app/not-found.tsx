import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "That page is not part of this course.",
};

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-[680px] flex-col px-5 py-24">
      <h1 className="text-[32px] font-semibold leading-tight tracking-tight">
        Page not found
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">
        That page is not part of this course.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex min-h-11 items-center text-accent hover:underline"
      >
        Back home
      </Link>
    </div>
  );
}
