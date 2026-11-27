import Link from "next/link";
import { shortTitle, type LessonSummary } from "@/lib/lessons";

export function LessonCard({ lesson }: { lesson: LessonSummary }) {
  return (
    <Link
      href={`/day/${lesson.slug}`}
      className="flex h-full flex-col rounded-xl border border-line bg-card p-5 transition-colors hover:border-[#c9c6be] hover:shadow-[0_8px_24px_rgba(20,20,19,0.04)]"
    >
      <p className="text-sm font-medium text-accent">Day {lesson.n}</p>
      <h3 className="mt-2 text-lg font-semibold leading-snug text-ink">
        {shortTitle(lesson.title)}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{lesson.summary}</p>
    </Link>
  );
}
