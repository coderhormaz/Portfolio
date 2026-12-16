"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useId, useState } from "react";

const categories = ["All", "Web", "Mobile", "Web3"] as const;
type Category = (typeof categories)[number];

export type StackExample = {
  category: Exclude<Category, "All">;
  name: string;
  path: string;
  stack: string;
  work: string;
};

export default function StackExamples({ examples }: { examples: readonly StackExample[] }) {
  const [category, setCategory] = useState<Category>("All");
  const listId = useId();
  const shown = category === "All" ? examples : examples.filter((example) => example.category === category);

  return (
    <div className="mt-8 sm:mt-10">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <div aria-label="Filter stack by project type" role="group" className="flex flex-wrap gap-2">
          {categories.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={category === value}
              aria-controls={listId}
              onClick={() => setCategory(value)}
              className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border px-3.5 text-sm font-semibold sm:px-4
                ${category === value
                  ? "border-bone bg-bone text-ink"
                  : "border-white/20 bg-white/[0.04] text-bone/80 hover:border-accent-soft hover:text-bone"}`}
            >
              {value}
            </button>
          ))}
        </div>
        <p role="status" aria-atomic="true" className="pr-1 font-mono text-xs text-bone/65">
          {shown.length} {shown.length === 1 ? "project" : "projects"}
        </p>
      </div>
      <ul id={listId} className="divide-y divide-white/15 border-y border-white/15">
        {shown.map(({ path, name, stack, work }) => (
          <li key={path} className="grid items-start gap-y-2 py-5 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)_minmax(9rem,0.56fr)] md:gap-x-8 md:py-6">
            <h3 className="font-display text-xl font-bold leading-snug tracking-tight sm:text-2xl">{stack}</h3>
            <p className="max-w-[60ch] leading-relaxed text-bone/75">{work}</p>
            <Link href={path} className="group inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-[#ff9767] underline underline-offset-4 hover:text-bone md:-my-2 md:justify-self-end">
              {name}
              <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
