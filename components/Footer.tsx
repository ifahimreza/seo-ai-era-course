import Link from "next/link";
import { landing } from "@/lib/landing";

const footerLink =
  "inline-flex min-h-11 items-center text-sm text-ink hover:text-accent";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto grid w-full max-w-5xl gap-8 px-5 py-10 md:grid-cols-3 md:items-start">
        <div>
          <p className="text-sm font-semibold text-ink">{landing.courseName}</p>
          <p className="mt-1 text-sm text-muted">{landing.footer.tagline}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col">
          <Link href="/day/1" className={footerLink}>
            {landing.footer.day1}
          </Link>
          <Link href="/#lessons" className={footerLink}>
            {landing.footer.lessons}
          </Link>
          <Link href="/#gurus" className={footerLink}>
            {landing.footer.gurus}
          </Link>
          <Link href="/#faq" className={footerLink}>
            {landing.footer.faq}
          </Link>
        </nav>
        <div className="md:text-right">
          <a
            href={landing.footer.xHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-sm text-accent hover:underline"
          >
            {landing.footer.xLabel}
          </a>
        </div>
      </div>
      <p className="mx-auto w-full max-w-5xl px-5 pb-10 text-sm text-muted">
        {landing.footer.credit}
      </p>
    </footer>
  );
}
