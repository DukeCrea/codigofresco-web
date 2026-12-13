"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import type { Locale } from "../../lib/i18n/config";
import type { Discipline } from "../../lib/portfolio/types";
import { getPortfolioUi } from "../../lib/portfolio/ui";

const ORDER: Discipline[] = ["marketing", "crm", "automation", "product", "operations"];

export function FilterBar({
  lang,
  value,
  onChange,
  counts,
}: {
  lang: Locale;
  value: Discipline | "all";
  onChange: (v: Discipline | "all") => void;
  counts: Record<Discipline | "all", number>;
}) {
  const t = getPortfolioUi(lang);
  const options: Array<Discipline | "all"> = ["all", ...ORDER];
  return (
    <div role="group" aria-label={t.filterAria} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={value === o}
          onClick={() => onChange(o)}
          className={`rounded-full border px-4 py-1.5 text-sm transition ${
            value === o ? "border-lime-400 bg-lime-400 font-semibold text-black" : "border-white/15 text-gray-300 hover:border-white/40"
          }`}
        >
          {o === "all" ? t.allFilter : t.disciplines[o]} <span className="opacity-60">{counts[o]}</span>
        </button>
      ))}
    </div>
  );
}

export function countBy<T extends { disciplines: Discipline[] }>(items: T[]) {
  const counts = { all: items.length } as Record<Discipline | "all", number>;
  for (const d of ORDER) counts[d] = items.filter((i) => i.disciplines.includes(d)).length;
  return counts;
}

export type CaseCardData = {
  id: string;
  href: string;
  order: number;
  title: string;
  context: string;
  hook: string;
  disciplines: Discipline[];
};

export function CaseGrid({ lang, cases }: { lang: Locale; cases: CaseCardData[] }) {
  const t = getPortfolioUi(lang);
  const [filter, setFilter] = useState<Discipline | "all">("all");
  const visible = filter === "all" ? cases : cases.filter((c) => c.disciplines.includes(filter));
  const counts = useMemo(() => countBy(cases), [cases]);

  return (
    <div>
      <FilterBar lang={lang} value={filter} onChange={setFilter} counts={counts} />
      <p className="sr-only" aria-live="polite">
        {visible.length} {lang === "es" ? "casos visibles" : "cases shown"}
      </p>
      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {visible.map((c) => (
          <li key={c.id}>
            <Link
              href={c.href}
              className="group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.02] p-6 transition hover:-translate-y-0.5 hover:border-lime-400/60 hover:bg-white/[0.04] sm:p-7"
            >
              <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-[0.2em] text-gray-400">
                <span>{t.caseLabel} {String(c.order).padStart(2, "0")}</span>
                <span className="text-right">{c.disciplines.map((d) => t.disciplines[d]).join(" · ")}</span>
              </div>
              <h3 className="font-display mt-6 text-3xl leading-tight text-white group-hover:text-lime-400 sm:text-4xl">{c.title}</h3>
              <p className="mt-2 text-sm text-gray-400">{c.context}</p>
              <p className="mt-4 flex-1 leading-7 text-gray-300">{c.hook}</p>
              <span className="mt-6 text-sm font-semibold text-lime-400">{t.readCase} →</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
