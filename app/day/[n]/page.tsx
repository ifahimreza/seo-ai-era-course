import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DayDots } from "@/components/DayDots";
import { Markdown } from "@/components/Markdown";
import { getLesson, getLessons } from "@/lib/lessons";
import { landing } from "@/lib/landing";

export function generateStaticParams() {
  return getLessons().map((lesson) => ({ n: lesson.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<"/day/[n]">): Promise<Metadata> {
  const { n } = await params;
  const lesson = getLesson(Number(n));
  if (!lesson) return {};

  const title = `${lesson.title} | ${landing.courseName}`;
  const path = `/day/${lesson.slug}`;

  return {
    title: { absolute: title },
    description: lesson.summary,
    alternates: { canonical: path },
    openGraph: {
      title,
      description: lesson.summary,
      url: path,
      type: "article",
    },
    twitter: {
      title,
      description: lesson.summary,
    },
  };
}

export default async function LessonPage({ params }: PageProps<"/day/[n]">) {
  const { n } = await params;
  const lesson = getLesson(Number(n));
  if (!lesson) notFound();

  const lessons = getLessons();
  const index = lessons.findIndex((item) => item.n === lesson.n);
  const previous = index > 0 ? lessons[index - 1] : null;
  const next = index >= 0 && index < lessons.length - 1 ? lessons[index + 1] : null;

  return (
    <article className="mx-auto w-full max-w-[680px] px-5 pt-10 pb-16 md:pt-16 md:pb-24">
      <p className="text-sm font-medium text-accent">
        Day {lesson.n} of {lessons.length}
      </p>
      <h1 className="mt-3 text-[32px] font-semibold leading-[1.15] tracking-tight text-ink md:text-[40px]">
        {lesson.title}
      </h1>
      <p className="mt-5 font-serif text-[22px] leading-relaxed text-ink">
        {lesson.summary}
      </p>
      <DayDots current={lesson.n} days={lessons.map((item) => item.n)} />
      <div className="mt-10">
        <Markdown markdown={lesson.body} />
      </div>
      <nav
        aria-label="Lesson"
        className="mt-16 flex items-center justify-between gap-4 border-t border-line pt-6"
      >
        {previous ? (
          <Link
            href={`/day/${previous.slug}`}
            className="inline-flex min-h-11 items-center text-accent hover:underline"
          >
            <span aria-hidden="true" className="mr-2">
              ←
            </span>
            Previous
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/day/${next.slug}`}
            className="inline-flex min-h-11 items-center text-accent hover:underline"
          >
            Next
            <span aria-hidden="true" className="ml-2">
              →
            </span>
          </Link>
        ) : (
          <Link
            href="/#lessons"
            className="inline-flex min-h-11 items-center text-accent hover:underline"
          >
            Back to all lessons
          </Link>
        )}
      </nav>
    </article>
  );
}
