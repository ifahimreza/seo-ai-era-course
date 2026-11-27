import type { Metadata } from "next";
import Link from "next/link";
import { LessonCard } from "@/components/LessonCard";
import { landing } from "@/lib/landing";
import { getLessons } from "@/lib/lessons";

export const metadata: Metadata = {
  title: {
    absolute: landing.courseName,
  },
  description: landing.hero.subhead,
  alternates: { canonical: "/" },
  openGraph: {
    title: landing.courseName,
    description: landing.hero.subhead,
    url: "/",
  },
  twitter: {
    title: landing.courseName,
    description: landing.hero.subhead,
  },
};

const sectionHeading =
  "text-[28px] font-semibold leading-tight tracking-tight text-ink md:text-[32px]";

export default function HomePage() {
  const lessons = getLessons();

  return (
    <>
      <section className="mx-auto w-full max-w-5xl px-5 pt-16 pb-14 md:pt-28 md:pb-28">
        <h1 className="max-w-4xl text-[36px] font-semibold leading-[1.1] tracking-tight text-ink md:text-[56px]">
          {landing.hero.headline}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink">
          {landing.hero.subhead}
        </p>
        <div className="mt-8 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-6">
          <Link
            href="/day/1"
            className="inline-flex min-h-11 items-center rounded-xl bg-accent px-5 text-base font-medium text-white"
          >
            {landing.hero.primary}
          </Link>
          <Link
            href="#lessons"
            className="inline-flex min-h-11 items-center text-base text-ink"
          >
            {landing.hero.secondary}
            <span aria-hidden="true" className="ml-2">
              →
            </span>
          </Link>
        </div>
        <p className="mt-6 text-sm text-muted">{landing.hero.note}</p>
      </section>

      <section className="mx-auto w-full max-w-5xl px-5 pb-14 md:pb-28">
        <h2 className={sectionHeading}>{landing.learn.heading}</h2>
        <ol className="mt-8 max-w-2xl space-y-4">
          {landing.learn.items.map((item, index) => (
            <li key={item} className="flex gap-4 text-lg leading-relaxed">
              <span className="w-6 shrink-0 font-medium text-accent tabular-nums">
                {index + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-lg text-muted">{landing.learn.quiet}</p>
      </section>

      <section
        id="lessons"
        className="mx-auto w-full max-w-5xl scroll-mt-20 px-5 pb-14 md:pb-28"
      >
        <h2 className={sectionHeading}>{landing.lessonsHeading}</h2>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {lessons.map((lesson) => (
            <LessonCard key={lesson.slug} lesson={lesson} />
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-5xl px-5 pb-14 md:pb-28">
        <h2 className={sectionHeading}>{landing.audience.heading}</h2>
        <ul className="mt-8 max-w-2xl list-disc space-y-3 pl-6 text-lg leading-relaxed">
          {landing.audience.items.map((item) => (
            <li key={item} className="pl-1">
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-lg text-muted">
          <span className="font-medium">{landing.audience.notForLabel}</span>{" "}
          {landing.audience.notFor}
        </p>
      </section>

      <section className="mx-auto w-full max-w-5xl px-5 pb-14 md:pb-28">
        <h2 className={sectionHeading}>{landing.how.heading}</h2>
        <ol className="mt-8 grid gap-8 sm:grid-cols-3">
          {landing.how.steps.map((step, index) => (
            <li key={step.title}>
              <p className="text-sm font-medium text-accent tabular-nums">
                {index + 1}
              </p>
              <p className="mt-3 text-lg leading-relaxed">
                <span className="font-semibold">{step.title}</span> {step.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section
        id="gurus"
        className="mx-auto w-full max-w-5xl scroll-mt-20 px-5 pb-14 md:pb-28"
      >
        <h2 className={sectionHeading}>{landing.gurus.heading}</h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">{landing.gurus.intro}</p>
        <ul className="mt-8 max-w-3xl space-y-4">
          {landing.gurus.people.map((person) => (
            <li key={person.href} className="text-lg leading-relaxed">
              <a
                href={person.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                {person.handle}
              </a>{" "}
              <span className="text-ink">{person.text}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">{landing.gurus.note}</p>
      </section>

      <section className="mx-auto w-full max-w-5xl px-5 pb-14 md:pb-28">
        <h2 className={sectionHeading}>{landing.sources.heading}</h2>
        <ul className="mt-6 space-y-1">
          {landing.sources.links.map((source) => (
            <li key={source.href}>
              <a
                href={source.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-sm text-accent hover:underline"
              >
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="faq"
        className="mx-auto w-full max-w-5xl scroll-mt-20 px-5 pb-16 md:pb-28"
      >
        <h2 className={sectionHeading}>{landing.faq.heading}</h2>
        <div className="mt-6 max-w-2xl border-t border-line">
          {landing.faq.items.map((item) => (
            <details key={item.question} className="border-b border-line">
              <summary className="flex min-h-11 cursor-pointer items-center py-3 text-lg font-medium">
                {item.question}
              </summary>
              <p className="pb-4 text-lg leading-relaxed text-muted">
                {"answer" in item ? (
                  item.answer
                ) : (
                  <>
                    {item.before}
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:underline"
                    >
                      {item.link.label}
                    </a>
                    {item.after}
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
