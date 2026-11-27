import { CopyButton } from "@/components/CopyButton";

export function PostCard({ text }: { text: string }) {
  return (
    <article className="my-5 rounded-xl border border-line bg-card px-5 py-4">
      <div className="flex justify-end">
        <CopyButton text={text} />
      </div>
      <p className="whitespace-pre-wrap font-sans text-base leading-relaxed text-ink">
        {text}
      </p>
    </article>
  );
}
