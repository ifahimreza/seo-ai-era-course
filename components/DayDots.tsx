import Link from "next/link";

export function DayDots({
  current,
  days,
}: {
  current: number;
  days: number[];
}) {
  return (
    <nav aria-label="Lessons" className="mt-8">
      <ol className="flex flex-wrap">
        {days.map((day) => {
          const active = day === current;
          return (
            <li key={day}>
              <Link
                href={`/day/${day}`}
                aria-label={`Day ${day}`}
                aria-current={active ? "page" : undefined}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full"
              >
                <span
                  className={`block h-2 w-2 rounded-full ${
                    active ? "bg-accent" : "bg-line"
                  }`}
                />
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
