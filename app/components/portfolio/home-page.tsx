import type { Locale } from "../../lib/i18n/config";
import { pageDates } from "../../lib/content-dates";
import { caseHref, getCases } from "../../lib/portfolio";
import { personId, personJsonLd } from "../../lib/seo";
import { siteConfig } from "../../lib/site-config";
import { PortfolioShell } from "./chrome";
import { PortfolioHome } from "./home";

const abs = (path: string) => `${siteConfig.url}${path === "/" ? "" : path}`;

/* ---------------- Portada ---------------- */

export function HomePageBody({ lang }: { lang: Locale }) {
  const cases = getCases(lang);
  const path = lang === "es" ? "/" : "/en";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${abs(path)}#webpage`,
        url: abs(path),
        name: lang === "es" ? "Código Fresco: desarrollo web, automatización, IA y CRM" : "Código Fresco: web development, automation, AI and CRM",
        inLanguage: lang,
        about: { "@id": personId },
        isPartOf: { "@id": `${siteConfig.url}/#website${lang === "en" ? "-en" : ""}` },
        dateModified: pageDates(path).modified,
      },
      personJsonLd(lang),
      {
        "@type": "ItemList",
        name: lang === "es" ? "Casos" : "Case studies",
        itemListElement: cases.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: abs(caseHref(lang, c)), name: c.title })),
      },
    ],
  };
  return (
    <PortfolioShell lang={lang} alternateHref={lang === "es" ? "/en" : "/"} jsonLd={jsonLd}>
      <PortfolioHome lang={lang} />
    </PortfolioShell>
  );
}
