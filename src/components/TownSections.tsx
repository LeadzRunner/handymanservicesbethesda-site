import type { Source, TownSection } from "@/data/towns";
import { CheckList } from "./ui";

function Sources({ sources }: { sources?: Source[] }) {
  if (!sources?.length) return null;
  return (
    <p className="mt-4 text-[13px] text-muted">
      Sources:{" "}
      {sources.map((s, i) => (
        <span key={s.url}>
          {i > 0 && " · "}
          <a href={s.url} className="underline hover:text-brand-500" rel="noopener">
            {s.label}
          </a>
        </span>
      ))}
    </p>
  );
}

// Renders one town section. The KIND differs from town to town (a comparison
// table on one page, steps on another, Q&A on a third), so pages differ in
// structure, not just wording.
export function TownSectionBlock({ section, index }: { section: TownSection; index: number }) {
  const id = `s${index}`;
  return (
    <section aria-labelledby={id} className="rounded-2xl border border-ink-200 bg-white p-6 shadow-card md:p-8">
      <h2 id={id} className="text-2xl font-bold text-brand-900">
        {section.heading}
      </h2>

      {section.kind === "text" &&
        section.paragraphs.map((p) => (
          <p key={p} className="mt-4 text-[16px] leading-relaxed">
            {p}
          </p>
        ))}

      {section.kind === "list" && (
        <>
          {section.intro && <p className="mt-4 text-[16px] leading-relaxed">{section.intro}</p>}
          <div className="mt-4">
            <CheckList items={section.items} />
          </div>
        </>
      )}

      {section.kind === "steps" && (
        <>
          {section.intro && <p className="mt-4 text-[16px] leading-relaxed">{section.intro}</p>}
          <ol className="mt-5 space-y-5">
            {section.steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-900 font-heading font-bold text-accent-400">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-bold text-brand-900">{s.title}</h3>
                  <p className="mt-1 leading-relaxed text-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </>
      )}

      {section.kind === "compare" && (
        <>
          {section.intro && <p className="mt-4 text-[16px] leading-relaxed">{section.intro}</p>}
          <dl className="mt-5 divide-y divide-ink-200 overflow-hidden rounded-xl border border-ink-200">
            {section.rows.map((r) => (
              <div key={r.label} className="grid gap-1 p-4 sm:grid-cols-[200px_1fr] sm:gap-4">
                <dt className="font-bold text-brand-900">{r.label}</dt>
                <dd className="leading-relaxed text-ink">{r.value}</dd>
              </div>
            ))}
          </dl>
        </>
      )}

      {section.kind === "qa" && (
        <div className="mt-5 space-y-5">
          {section.items.map((it) => (
            <div key={it.q}>
              <h3 className="font-bold text-brand-900">{it.q}</h3>
              <p className="mt-1 leading-relaxed text-ink">{it.a}</p>
            </div>
          ))}
        </div>
      )}

      <Sources sources={section.sources} />
    </section>
  );
}
