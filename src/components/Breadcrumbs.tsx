import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SITE } from "@/data/site";
import { JsonLd } from "./JsonLd";

export type Crumb = { name: string; href: string };

// Visible breadcrumbs plus matching BreadcrumbList schema (schema mirrors what's shown).
// `invert` = white text for use inside the dark PageHero.
export function Breadcrumbs({ items, invert }: { items: Crumb[]; invert?: boolean }) {
  const all: Crumb[] = [{ name: "Home", href: "/" }, ...items];
  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className={invert ? "text-[13px]" : "mx-auto max-w-6xl px-4 pt-4 text-sm text-muted"}
      >
        <ol className={`flex flex-wrap items-center gap-1.5 ${invert ? "text-brand-200" : ""}`}>
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.href} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className={invert ? "font-medium text-white" : ""}>
                    {c.name}
                  </span>
                ) : (
                  <>
                    <Link href={c.href} className={invert ? "underline hover:text-white" : "underline hover:text-brand-500"}>
                      {c.name}
                    </Link>
                    <ChevronRight className={`h-3.5 w-3.5 ${invert ? "text-brand-300" : ""}`} aria-hidden="true" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            item: `${SITE.url}${c.href}`,
          })),
        }}
      />
    </>
  );
}
