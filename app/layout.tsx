import type { Metadata } from "next";
import { Geist, Newsreader } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { landing } from "@/lib/landing";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: landing.courseName,
    template: `%s | ${landing.courseName}`,
  },
  description: landing.hero.subhead,
  openGraph: {
    siteName: landing.courseName,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-canvas font-sans text-ink">
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="content" className="min-w-0 flex-1 break-words">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
