import { Children, isValidElement, type ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { PostCard } from "@/components/PostCard";

function textContent(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textContent).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return textContent(node.props.children);
  }
  return "";
}

function isExternal(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

function isVideo(href: string): boolean {
  return /youtube\.com|youtu\.be/i.test(href);
}

function markdownComponents(markVideos: boolean): Components {
  return {
    p({ children }) {
      return <p className="my-4">{children}</p>;
    },
    ul({ children }) {
      return <ul className="my-4 list-disc space-y-2 pl-6">{children}</ul>;
    },
    ol({ children }) {
      return <ol className="my-4 list-decimal space-y-2 pl-6">{children}</ol>;
    },
    li({ children }) {
      return <li className="pl-1 leading-relaxed">{children}</li>;
    },
    a({ href = "", children }) {
      const external = isExternal(href);
      return (
        <a
          href={href}
          className="text-accent underline-offset-2 hover:underline"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {markVideos && isVideo(href) ? (
            <span className="mr-1.5 align-middle font-sans text-[11px] font-medium uppercase tracking-wide text-muted">
              Video
            </span>
          ) : null}
          {children}
        </a>
      );
    },
    blockquote({ children }) {
      return (
        <blockquote className="my-6 border-l-2 border-accent pl-4 text-ink">
          {children}
        </blockquote>
      );
    },
    code({ className, children }) {
      const language = className?.includes("language-");
      return (
        <code
          className={
            language
              ? className
              : "rounded bg-[#efede7] px-1.5 py-0.5 text-[0.92em]"
          }
        >
          {children}
        </code>
      );
    },
    pre({ children }) {
      const element = Children.toArray(children).find(isValidElement);
      const className =
        element && isValidElement<{ className?: string }>(element)
          ? element.props.className ?? ""
          : "";
      const language = /language-([\w-]+)/.exec(className)?.[1];
      const text = textContent(children).replace(/\n$/, "");

      if (!language) {
        return <PostCard text={text} />;
      }

      return (
        <pre className="my-5 overflow-x-auto rounded-xl border border-line bg-card p-4 text-sm">
          <code>{text}</code>
        </pre>
      );
    },
    table({ children }) {
      return (
        <div className="my-6 overflow-x-auto">
          <table className="w-full border-collapse text-left text-base">
            {children}
          </table>
        </div>
      );
    },
    th({ children }) {
      return (
        <th className="border-b border-line px-3 py-2 align-top font-semibold">
          {children}
        </th>
      );
    },
    td({ children }) {
      return (
        <td className="border-b border-line px-3 py-2 align-top">{children}</td>
      );
    },
    strong({ children }) {
      return <strong className="font-semibold">{children}</strong>;
    },
  };
}

function MarkdownBlock({
  markdown,
  markVideos = false,
}: {
  markdown: string;
  markVideos?: boolean;
}) {
  if (!markdown.trim()) return null;
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={markdownComponents(markVideos)}
    >
      {markdown}
    </ReactMarkdown>
  );
}

type QuizQuestion = {
  n: number;
  prompt: string;
  answer: string;
};

function parseQuiz(markdown: string): QuizQuestion[] {
  const questions: QuizQuestion[] = [];

  for (const chunk of markdown.split(/^###\s+/m).slice(1)) {
    const breakAt = chunk.indexOf("\n");
    const heading = (breakAt === -1 ? chunk : chunk.slice(0, breakAt)).trim();
    const body = breakAt === -1 ? "" : chunk.slice(breakAt + 1);
    const match = /^Q(\d+)\.\s+(.+)$/.exec(heading);
    if (!match) continue;

    const details = /<details\b[^>]*>([\s\S]*?)<\/details>/i.exec(body);
    const source = details ? details[1] : body;
    const answer = source.replace(/<summary\b[^>]*>[\s\S]*?<\/summary>/gi, "").trim();
    if (!answer) continue;

    questions.push({
      n: Number(match[1]),
      prompt: match[2].trim(),
      answer,
    });
  }

  return questions;
}

function RealLifeExample({ markdown }: { markdown: string }) {
  return (
    <div className="mt-4 rounded-xl border border-line bg-card px-5 py-5 sm:px-6 [&_p:first-of-type]:mt-0">
      <MarkdownBlock markdown={markdown} />
    </div>
  );
}

function Quiz({ markdown }: { markdown: string }) {
  const questions = parseQuiz(markdown);
  if (questions.length === 0) return <MarkdownBlock markdown={markdown} />;

  return (
    <ol className="mt-4 list-none space-y-4 p-0 font-sans">
      {questions.map((question) => (
        <li key={question.n}>
          <article className="rounded-xl border border-line bg-card px-5 py-4">
            <h3 className="text-lg font-semibold leading-snug text-ink">
              <span className="mr-2 font-medium text-accent tabular-nums">
                {question.n}
              </span>
              {question.prompt}
            </h3>
            <details className="mt-2">
              <summary className="min-h-11 cursor-pointer py-2 text-sm font-medium text-accent">
                Show answer
              </summary>
              <div className="pb-2 text-base leading-relaxed text-ink [&_p:first-of-type]:mt-0 [&_p:last-child]:mb-0">
                <MarkdownBlock markdown={question.answer} />
              </div>
            </details>
          </article>
        </li>
      ))}
    </ol>
  );
}

type Section = {
  title: string | null;
  body: string;
};

function splitSections(markdown: string): Section[] {
  const sections: Section[] = [];
  let title: string | null = null;
  let body: string[] = [];

  const push = () => {
    const text = body.join("\n").trim();
    if (title || text) sections.push({ title, body: text });
  };

  for (const line of markdown.split("\n")) {
    const heading = /^##\s+(.+?)\s*$/.exec(line);
    if (heading) {
      push();
      title = heading[1];
      body = [];
    } else {
      body.push(line);
    }
  }

  push();
  return sections;
}

export function Markdown({ markdown }: { markdown: string }) {
  const sections = splitSections(markdown);

  return (
    <div className="font-serif text-lg leading-[1.7] text-ink">
      {sections.map((section, index) => {
        const isAction = section.title === "Do today";
        const isWatch = section.title === "Watch";
        return (
          <section
            key={`${section.title ?? "intro"}-${index}`}
            className={
              isAction
                ? "mt-12 rounded-xl bg-accent/5 px-5 py-6"
                : index === 0
                  ? ""
                  : "mt-12"
            }
          >
            {section.title ? (
              <h2 className="font-sans text-[22px] font-semibold leading-snug text-ink md:text-2xl">
                {section.title}
              </h2>
            ) : null}
            {section.title === "Real-life example" ? (
              <RealLifeExample markdown={section.body} />
            ) : section.title === "Quiz" ? (
              <Quiz markdown={section.body} />
            ) : (
              <MarkdownBlock markdown={section.body} markVideos={isWatch} />
            )}
          </section>
        );
      })}
    </div>
  );
}
