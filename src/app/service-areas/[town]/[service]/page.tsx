import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, ChevronRight } from "lucide-react";
import { TOWN_SERVICES, getTownService } from "@/data/townServices";
import { getTown } from "@/data/towns";
import { getService } from "@/data/services";
import { JOB_PHOTOS } from "@/data/jobPhotos";
import { HOW_IT_WORKS } from "@/data/content";
import { SITE } from "@/data/site";
import { CheckList, CtaBand, PageHero, PhoneButton, ProjectCard, SERVICE_ICONS } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { businessRef } from "@/data/schema";
import { relatedPosts } from "@/data/posts";
import { RelatedPosts } from "@/components/RelatedPosts";

export function generateStaticParams() {
  return TOWN_SERVICES.map((t) => ({ town: t.town, service: t.service }));
}

export async function generateMetadata({ params }: PageProps<"/service-areas/[town]/[service]">): Promise<Metadata> {
  const { town, service } = await params;
  const page = getTownService(town, service);
  if (!page) return {};
  const all = JOB_PHOTOS[service] ?? [];
  const position = TOWN_SERVICES.filter((t) => t.service === service).findIndex((t) => t.town === town);
  const photo = all.length ? all[Math.max(position, 0) % all.length] : undefined;
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: `/service-areas/${town}/${service}/` },
    openGraph: {
      title: page.title,
      description: page.description,
      url: `/service-areas/${town}/${service}/`,
      images: photo ? [{ url: photo.src, alt: photo.alt }] : undefined,
    },
  };
}

export default async function TownServicePage({ params }: PageProps<"/service-areas/[town]/[service]">) {
  const { town: townSlug, service: serviceSlug } = await params;
  const page = getTownService(townSlug, serviceSlug);
  const town = getTown(townSlug);
  const service = getService(serviceSlug);
  if (!page || !town || !service) notFound();

  const photos = JOB_PHOTOS[serviceSlug] ?? [];
  // Offset the photo choice by town so sibling pages don't all show the same images.
  const position = TOWN_SERVICES.filter((t) => t.service === serviceSlug).findIndex((t) => t.town === townSlug);
  const offset = Math.max(position, 0) % Math.max(photos.length, 1);
  const shown = [...photos.slice(offset), ...photos.slice(0, offset)].slice(0, 3);
  const Icon = SERVICE_ICONS[serviceSlug] ?? BadgeCheck;
  const otherHere = town.services.filter((s) => s !== serviceSlug).map((s) => getService(s)).filter((s) => s !== undefined);
  const sameServiceElsewhere = TOWN_SERVICES.filter((t) => t.service === serviceSlug && t.town !== townSlug)
    .map((t) => getTown(t.town))
    .filter((t) => t !== undefined);

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Service Areas", href: "/service-areas/" },
          { name: town.name, href: `/service-areas/${town.slug}/` },
          { name: service.name, href: `/service-areas/${town.slug}/${service.slug}/` },
        ]}
        eyebrow={`${service.name} · ${town.name}, MD`}
        title={page.h1}
        description={page.intro}
        photo={shown[0]}
      >
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <PhoneButton label="Call for a quote" className="text-base" />
        </div>
        <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-brand-100">
          {["Quoted before we start", `${SITE.laborWarrantyDays}-day labor warranty`, `${SITE.yearsInBusiness} years in business`].map((t) => (
            <li key={t} className="inline-flex items-center gap-2">
              <BadgeCheck className="h-4 w-4 text-accent-400" aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
      </PageHero>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[1fr_320px]">
        <div className="space-y-10">
          <section aria-labelledby="why" className="prose-brand">
            <h2 id="why" className="!mt-0">
              {page.why.heading}
            </h2>
            {page.why.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>

          <section aria-labelledby="check" className="rounded-2xl border border-ink-200 bg-white p-6 shadow-card md:p-8">
            <h2 id="check" className="text-2xl font-bold text-brand-900">
              {page.check.heading}
            </h2>
            <div className="mt-5">
              <CheckList items={page.check.items} />
            </div>
          </section>

          {shown.length > 0 && (
            <section aria-labelledby="photos">
              <h2 id="photos" className="text-2xl font-bold text-brand-900">
                From our {service.shortName.toLowerCase()} jobs
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {shown.map((ph) => (
                  <ProjectCard key={ph.src} photo={ph} sizes="(min-width: 640px) 260px, 100vw" />
                ))}
              </div>
            </section>
          )}

          <section aria-labelledby="rules" className="rounded-2xl bg-surface p-6 md:p-8">
            <h2 id="rules" className="text-2xl font-bold text-brand-900">
              {page.rules.heading}
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
              {page.rules.items.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            {page.rules.sources && (
              <p className="mt-4 text-[13px] text-muted">
                Sources:{" "}
                {page.rules.sources.map((s, i) => (
                  <span key={s.url}>
                    {i > 0 && " · "}
                    <a href={s.url} className="underline hover:text-brand-500" rel="noopener">
                      {s.label}
                    </a>
                  </span>
                ))}
              </p>
            )}
          </section>

          <section aria-labelledby="options">
            <h2 id="options" className="text-2xl font-bold text-brand-900">
              {page.options.heading}
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {page.options.items.map((o) => (
                <div key={o.name} className="rounded-xl border border-ink-200 bg-white p-5 shadow-card">
                  <h3 className="font-bold text-brand-900">{o.name}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{o.detail}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-muted">Every option is quoted before we start.</p>
          </section>

          <RelatedPosts posts={relatedPosts({ service: serviceSlug })} />

          <section aria-labelledby="process" className="rounded-2xl bg-brand-gradient p-6 md:p-8">
            <h2 id="process" className="text-2xl font-bold text-white">
              How the job goes
            </h2>
            <ol className="mt-5 grid gap-4 sm:grid-cols-2">
              {HOW_IT_WORKS.map((s, i) => (
                <li key={s.title} className="rounded-xl border border-white/15 bg-white/5 p-4">
                  <span className="font-heading text-2xl font-extrabold text-accent-400">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-1 font-bold text-white">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-brand-200">{s.body}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl bg-brand-gradient p-6 text-white">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-accent-400">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="mt-3 font-heading text-lg font-bold">
              {service.name} in {town.name}
            </p>
            <p className="mt-2 text-brand-200">Call and tell us about the job. You get a quote before any work starts.</p>
            <PhoneButton className="mt-4 w-full" label="Call" />
          </div>
          <nav aria-label="Related pages" className="rounded-2xl border border-ink-200 bg-white p-6 shadow-card">
            <p className="font-heading font-bold text-brand-900">Related</p>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href={`/service-areas/${town.slug}/`} className="inline-flex items-center gap-1 text-brand-500 underline">
                  Home projects in {town.name}
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link href={`/services/${service.slug}/`} className="inline-flex items-center gap-1 text-brand-500 underline">
                  All about {service.name.toLowerCase()}
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </li>
              {otherHere.map((s) => (
                <li key={s.slug}>
                  <Link href={`/service-areas/${town.slug}/${s.slug}/`} className="inline-flex items-center gap-1 text-brand-500 underline">
                    {s.name} in {town.name}
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {sameServiceElsewhere.length > 0 && (
            <nav aria-label={`${service.name} in other areas`} className="rounded-2xl border border-ink-200 bg-white p-6 shadow-card">
              <p className="font-heading font-bold text-brand-900">{service.shortName} work in other areas</p>
              <ul className="mt-3 space-y-2">
                {sameServiceElsewhere.map((t) => (
                  <li key={t.slug}>
                    <Link href={`/service-areas/${t.slug}/${service.slug}/`} className="text-brand-500 underline">
                      {t.name}, MD
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </aside>
      </div>

      <CtaBand title={`Planning ${service.name.toLowerCase()} in ${town.name}?`} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `${service.name} in ${town.name}, MD`,
          serviceType: service.name,
          description: page.description,
          url: `${SITE.url}/service-areas/${town.slug}/${service.slug}/`,
          areaServed: { "@type": "City", name: `${town.name}, MD` },
          provider: businessRef,
        }}
      />
    </>
  );
}
