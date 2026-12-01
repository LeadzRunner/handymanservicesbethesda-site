import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, MapPin } from "lucide-react";
import { TOWNS, getTown } from "@/data/towns";
import { SERVICES, getService } from "@/data/services";
import { AREA_PHOTOS } from "@/data/areaPhotos";
import { SITE } from "@/data/site";
import { CtaBand, PageHero, PhoneButton, ProjectCard, SERVICE_ICONS } from "@/components/ui";
import { TownSectionBlock } from "@/components/TownSections";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { businessRef, webPage } from "@/data/schema";
import { relatedPosts } from "@/data/posts";
import { RelatedPosts } from "@/components/RelatedPosts";

export function generateStaticParams() {
  return TOWNS.map((t) => ({ town: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/service-areas/[town]">): Promise<Metadata> {
  const { town: slug } = await params;
  const town = getTown(slug);
  if (!town) return {};
  const photo = AREA_PHOTOS[slug]?.[0];
  return {
    title: { absolute: town.title },
    description: town.description,
    alternates: { canonical: `/service-areas/${slug}/` },
    openGraph: {
      title: town.title,
      description: town.description,
      url: `/service-areas/${slug}/`,
      images: photo ? [{ url: photo.src, alt: photo.alt }] : undefined,
    },
  };
}

export default async function TownPage({ params }: PageProps<"/service-areas/[town]">) {
  const { town: slug } = await params;
  const town = getTown(slug);
  if (!town) notFound();

  const photos = AREA_PHOTOS[slug] ?? [];
  const featured = town.services.map((s) => getService(s)).filter((s) => s !== undefined);
  const nearby = town.nearby.map((n) => getTown(n)).filter((t) => t !== undefined);

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Service Areas", href: "/service-areas/" },
          { name: town.name, href: `/service-areas/${slug}/` },
        ]}
        eyebrow={`${town.name}, MD · ${town.eyebrow}`}
        title={town.h1}
        description={town.intro}
        photo={photos[0]}
      >
        <div className="mt-7">
          <PhoneButton label="Call for a quote" />
        </div>
      </PageHero>

      {/* Town numbers */}
      <div className="border-b border-ink-200 bg-brand-50">
        <dl className="mx-auto grid max-w-6xl grid-cols-3 gap-4 px-4 py-8">
          {town.stats.map((s) => (
            <div key={s.label} className="text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-heading text-2xl font-extrabold text-brand-800 md:text-3xl">{s.value}</dd>
              <dd className="mt-1 text-[13px] font-medium text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
        <p className="pb-4 text-center text-xs text-muted">Census Bureau, American Community Survey 2020-2024</p>
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[1fr_320px]">
        <div className="space-y-8">
          {town.sections.map((section, i) => (
            <Reveal key={section.heading}>
              <TownSectionBlock section={section} index={i} />
            </Reveal>
          ))}

          <section aria-labelledby="hoods" className="rounded-2xl bg-surface p-6 md:p-8">
            <h2 id="hoods" className="text-2xl font-bold text-brand-900">
              {town.name} neighborhoods
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {town.neighborhoods.map((n) => (
                <li key={n} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-sm shadow-sm">
                  <MapPin className="h-3.5 w-3.5 text-accent-700" aria-hidden="true" />
                  {n}
                </li>
              ))}
            </ul>
          </section>

          {photos.length > 0 && (
            <section aria-labelledby="work">
              <h2 id="work" className="text-2xl font-bold text-brand-900">
                Recent work
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {photos.map((ph) => (
                  <ProjectCard key={ph.src} photo={ph} sizes="(min-width: 640px) 260px, 100vw" />
                ))}
              </div>
              <Link href="/gallery/" className="mt-4 inline-block font-semibold text-brand-500 underline">
                See all project photos
              </Link>
            </section>
          )}

          <RelatedPosts posts={relatedPosts({ town: slug, limit: 10 })} heading={`Guides for ${town.name} homeowners`} />

          <section aria-labelledby="all-services">
            <h2 id="all-services" className="text-2xl font-bold text-brand-900">
              All our services in {town.name}
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {SERVICES.map((s) => {
                const Icon = SERVICE_ICONS[s.slug];
                const local = town.services.includes(s.slug);
                return (
                  <li key={s.slug}>
                    <Link
                      href={local ? `/service-areas/${slug}/${s.slug}/` : `/services/${s.slug}/`}
                      className="group flex items-center gap-3 rounded-xl border border-ink-200 bg-white p-4 transition-all hover:-translate-y-0.5 hover:shadow-card"
                    >
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                        {Icon && <Icon className="h-4.5 w-4.5" aria-hidden="true" />}
                      </span>
                      <span className="font-semibold text-brand-900 group-hover:text-brand-500">
                        {local ? `${s.name} in ${town.name}` : s.name}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl bg-brand-gradient p-6 text-white">
            <p className="font-heading text-lg font-bold">Planning a project in {town.name}?</p>
            <p className="mt-2 text-brand-200">Call and tell us what you need. You get a quote before any work starts.</p>
            <PhoneButton className="mt-4 w-full" label="Call" />
          </div>
          <nav aria-label={`Popular in ${town.name}`} className="rounded-2xl border border-ink-200 bg-white p-6 shadow-card">
            <p className="font-heading font-bold text-brand-900">Popular in {town.name}</p>
            <ul className="mt-3 space-y-2">
              {featured.map((s) => (
                <li key={s.slug}>
                  <Link href={`/service-areas/${slug}/${s.slug}/`} className="inline-flex items-center gap-1 text-brand-500 underline">
                    {s.name}
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Nearby areas" className="rounded-2xl border border-ink-200 bg-white p-6 shadow-card">
            <p className="font-heading font-bold text-brand-900">Nearby areas</p>
            <ul className="mt-3 space-y-2">
              {nearby.map((t) => (
                <li key={t.slug}>
                  <Link href={`/service-areas/${t.slug}/`} className="text-brand-500 underline">
                    {t.name}, MD
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="px-1 text-sm text-muted">
            Office: {SITE.address.street}, {SITE.address.locality}, {SITE.address.region}
          </p>
        </aside>
      </div>

      <CtaBand title={`Have a project in ${town.name}?`} />

      <JsonLd
        data={webPage({
          path: `/service-areas/${slug}/`,
          name: town.title,
          description: town.description,
          extra: {
            about: [businessRef, { "@type": "City", name: `${town.name}, MD` }],
            primaryImageOfPage: photos[0] ? `${SITE.url}${photos[0].src}` : undefined,
          },
        })}
      />
    </>
  );
}
