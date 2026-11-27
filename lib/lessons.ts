import fs from "fs";
import path from "path";

export type LessonSummary = {
  n: number;
  title: string;
  summary: string;
  slug: string;
};

export type Lesson = LessonSummary & {
  body: string;
};

const CONTENT_DIR = path.join(process.cwd(), "content");
const DAY_FILE = /^day-(\d+)\.md$/;

function paddedName(n: number): string {
  return `day-${String(n).padStart(2, "0")}.md`;
}

function parseLesson(filename: string, raw: string): Lesson {
  const match = filename.match(DAY_FILE);
  if (!match) {
    throw new Error(`Unexpected lesson filename: ${filename}`);
  }

  const n = Number(match[1]);
  const lines = raw.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").split("\n");

  let index = 0;
  while (index < lines.length && lines[index].trim() === "") index += 1;

  const headingLine = lines[index] ?? "";
  if (!headingLine.startsWith("# ")) {
    throw new Error(`${filename} is missing a "# Day N: Title" heading`);
  }

  const title = headingLine.slice(2).trim();
  index += 1;
  while (index < lines.length && lines[index].trim() === "") index += 1;

  const summaryLines: string[] = [];
  while (index < lines.length && lines[index].startsWith(">")) {
    summaryLines.push(lines[index].replace(/^>\s?/, ""));
    index += 1;
  }

  if (summaryLines.length === 0) {
    throw new Error(`${filename} is missing a "> summary" line`);
  }

  return {
    n,
    title,
    summary: summaryLines.join(" ").trim(),
    slug: String(n),
    body: lines.slice(index).join("\n").replace(/^\n+/, ""),
  };
}

function lessonFiles(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs.readdirSync(CONTENT_DIR).filter((file) => DAY_FILE.test(file));
}

function readAll(): Lesson[] {
  const files = lessonFiles();
  const byNumber = new Map<number, string>();

  for (const file of files) {
    const n = Number(file.match(DAY_FILE)?.[1]);
    const current = byNumber.get(n);
    if (!current || file === paddedName(n)) {
      byNumber.set(n, file);
    }
  }

  return [...byNumber.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([, file]) => {
      const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf8");
      return parseLesson(file, raw);
    });
}

export function shortTitle(title: string): string {
  return title.replace(/^Day\s+\d+:\s*/, "");
}

export function getLessons(): LessonSummary[] {
  return readAll().map(({ n, title, summary, slug }) => ({
    n,
    title,
    summary,
    slug,
  }));
}

export function getLesson(n: number): Lesson | undefined {
  if (!Number.isInteger(n) || n < 1) return undefined;
  return readAll().find((lesson) => lesson.n === n);
}
