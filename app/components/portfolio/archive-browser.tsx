"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Locale } from "../../lib/i18n/config";
import type { ArchiveGroup, ArchiveProject, Discipline } from "../../lib/portfolio/types";
import { getPortfolioUi } from "../../lib/portfolio/ui";
import { countBy, FilterBar } from "./filters";

export function ArchiveBrowser({
  lang,
  projects,
  groupOrder,
  caseHrefs,
}: {
  lang: Locale;
  projects: ArchiveProject[];
  groupOrder: ArchiveGroup[];
  caseHrefs: Record<string, string>;
}) {
  const t = getPortfolioUi(lang);
  const [filter, setFilter] = useState<Discipline | "all">("all");
  const [query, setQuery] = useState("");
  const counts = useMemo(() => countBy(projects), [projects]);
  const q = query.trim().toLowerCase();
  const visible = projects.filter(
    (p) =>
      (filter === "all" || p.disciplines.includes(filter)) &&
      (!q || [p.name, p.summary, p.stack, p.status].join(" ").toLowerCase().includes(q)),
  );

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <FilterBar lang={lang} value={filter} onChange={setFilter} counts={counts} />
        <label className="relative block lg:w-72">
          <span className="sr-only">{lang === "es" ? "Buscar en el archivo" : "Search the archive"}</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === "es" ? "Buscar: Laravel, WhatsApp, CRM…" : "Search: Laravel, WhatsApp, CRM…"}
            className="w-full rounded-full border border-white/15 bg-transparent px-4 py-2 text-sm text-white placeholder:text-gray-500 focus:border-lime-400 focus:outline-none"
          />
        </label>
      </div>
      <p className="mt-4 text-sm text-gray-500" aria-live="polite">
        {visible.length} {lang === "es" ? (visible.length === 1 ? "proyecto" : "proyectos") : (visible.length === 1 ? "project" : "projects")}
      </p>

      {groupOrder.map((group) => {
        const items = visible.filter((p) => p.group === group);
        if (!items.length) return null;
        return (
          <section key={group} aria-labelledby={`g-${group}`} className="mt-10">
            <h2 id={`g-${group}`} className={`font-display text-white ${group === "lab" ? "text-2xl text-gray-300" : "text-3xl"}`}>
              {t.groups[group]}
            </h2>
            <ul className={`mt-5 grid gap-3 ${group === "lab" ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
              {items.map((p) => (
                <li key={p.id} id={p.id} className={`rounded-2xl border border-white/10 ${group === "lab" ? "p-4" : "p-5"}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className={`font-semibold text-white ${group === "lab" ? "text-base" : "text-lg"}`}>{p.name}</h3>
                    <span className="text-xs text-gray-500">{p.visibility === "private" ? (lang === "es" ? "Repositorio privado" : "Private repository") : lang === "es" ? "Repositorio público" : "Public repository"}</span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-gray-300">{p.summary}</p>
                  {group !== "lab" ? <p className="mt-2 text-sm text-gray-400"><span className="text-gray-500">{lang === "es" ? "Mi rol: " : "My role: "}</span>{p.role}</p> : null}
                  <p className="mt-2 text-xs text-gray-500">{p.stack}</p>
                  <p className="mt-3 text-sm text-amber-100/80">{p.status}</p>
                  <div className="mt-3 flex flex-wrap gap-4 text-sm">
                    {p.caseId && caseHrefs[p.caseId] ? (
                      <Link href={caseHrefs[p.caseId]} className="text-lime-400 hover:text-lime-400">{t.readCase} →</Link>
                    ) : null}
                    {p.url ? (
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-gray-300 underline decoration-white/20 underline-offset-4 hover:text-white">
                        {p.visibility === "public" ? "GitHub" : lang === "es" ? "Sitio" : "Website"} ↗
                      </a>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
