import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SERVICE_PHOTOS } from "@/data/photos";
import { notFound } from "next/navigation";
import { SERVICES, getService } from "@/data/services";
import { SERVICE_COPY, HOW_IT_WORKS } from "@/data/content";
import { SITE } from "@/data/site";
import { AREAS } from "@/data/areas";
import { TOWN_SERVICES } from "@/data/townServices";
import { relatedPosts } from "@/data/posts";
import { RelatedPosts } from "@/components/RelatedPosts";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallButton } from "@/components/CallButton";
import { JsonLd } from "@/components/JsonLd";
import { BadgeCheck } from "lucide-react";
import { CtaBand, PhoneButton, SERVICE_ICONS } from "@/components/ui";

// Only the 7 confirmed services are built. Unknown slugs 404 via notFound()
// (dynamicParams isn't available with cacheComponents).
export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const copy = SERVICE_COPY[slug];
  if (!copy) return {};
  return {
    title: { absolute: copy.title },
    description: copy.description,
    alternates: { canonical: `/services/${slug}/` },
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: `/services/${slug}/`,
      images: SERVICE_PHOTOS[slug]?.[0]
        ? [{ url: SERVICE_PHOTOS[slug][0].src, alt: SERVICE_PHOTOS[slug][0].alt }]
        : undefined,
    },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  const copy = SERVICE_COPY[slug];
  if (!service || !copy) notFound();

  const others = SERVICES.filter((s) => s.slug !== service.slug);
  const [hero, ...extra] = SERVICE_PHOTOS[slug] ?? [];
  const Icon = SERVICE_ICONS[slug] ?? BadgeCheck;

  return (
    <>
      <section className="bg-brand-gradient">
        <div className="mx-auto max-w-6xl px-4 pt-6 pb-14 md:pb-16">
          <Breadcrumbs
            invert
            items={[
              { name: "Services", href: "/services/" },
              { name: service.name, href: `/services/${service.slug}/` },
            ]}
          />
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="eyebrow-invert">
                <Icon className="h-3.5 w-3.5 text-accent-400" aria-hidden="true" />
                {service.name}
              </span>
              <h1 className="mt-5 text-4xl leading-[1.1] font-bold text-white md:text-5xl">{copy.h1}</h1>
              <p className="mt-5 text-lg leading-relaxed text-brand-100">{copy.intro}</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <PhoneButton label="Call for a quote" />
              </div>
              <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-brand-100">
                {["Quoted before we start", `${SITE.laborWarrantyDays}-day labor warranty`, `${SITE.yearsInBusiness} years in business`].map((t) => (
                  <li key={t} className="inline-flex items-center gap-2">
                    <BadgeCheck className="h-4 w-4 text-accent-400" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            {hero && (
              <Image
                src={hero.src}
                alt={hero.alt}
                width={hero.width}
                height={hero.height}
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="aspect-[4/3] w-full rounded-2xl object-cover shadow-lift ring-1 ring-white/10"
              />
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 lg:grid-cols-[1fr_320px]">
        <div className="space-y-12">
          <section aria-labelledby="jobs-heading">
            <h2 id="jobs-heading" className="text-2xl font-bold text-brand-900">{copy.jobsHeading}</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {copy.jobs.map((job) => (
                <li key={job} className="flex gap-3 rounded-lg border border-slate-200 p-4">
                  <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 shrink-0 fill-brand-500">
                    <path d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0z" />
                  </svg>
                  <span>{job}</span>
                </li>
              ))}
            </ul>
          </section>

          {extra.length > 0 && (
            <section aria-labelledby="work-heading">
              <h2 id="work-heading" className="text-2xl font-bold text-brand-900">
                From our {service.shortName.toLowerCase()} jobs
              </h2>
              <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {extra.slice(0, 6).map((ph) => (
                  <li key={ph.src}>
                    <figure>
                      <Image
                        src={ph.src}
                        alt={ph.alt}
                        width={ph.width}
                        height={ph.height}
                        sizes="(min-width: 1024px) 250px, (min-width: 640px) 33vw, 50vw"
                        className="aspect-square w-full rounded-xl object-cover"
                      />
                    </figure>
                  </li>
                ))}
              </ul>
              <Link href={`/gallery/#${service.slug}`} className="mt-4 inline-block font-semibold text-brand-500 underline">
                See more of our work
              </Link>
            </section>
          )}

          <section aria-labelledby="local-heading">
            <h2 id="local-heading" className="text-2xl font-bold text-brand-900">{copy.localHeading}</h2>
            <div className="mt-4 space-y-4 text-lg leading-relaxed">
              {copy.local.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>

          <section aria-labelledby="steps-heading">
            <h2 id="steps-heading" className="text-2xl font-bold text-brand-900">How the job goes</h2>
            <ol className="mt-5 space-y-4">
              {HOW_IT_WORKS.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-700 font-bold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold">{step.title}</h3>
                    <p className="text-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <RelatedPosts posts={relatedPosts({ service: service.slug })} />

          <section aria-labelledby="area-heading" className="rounded-lg bg-surface p-6">
            <h2 id="area-heading" className="text-2xl font-bold text-brand-900">Where we work</h2>
            {TOWN_SERVICES.some((t) => t.service === service.slug) && (
              <>
                <p className="mt-3">Local guides for this service:</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {TOWN_SERVICES.filter((t) => t.service === service.slug).map((t) => (
                    <li key={t.town}>
                      <Link
                        href={`/service-areas/${t.town}/${t.service}/`}
                        className="inline-block rounded-full border border-brand-300 bg-white px-4 py-1.5 text-sm font-semibold text-brand-700 hover:border-brand-500"
                      >
                        {service.shortName} in {AREAS.find((a) => a.slug === t.town)?.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <p className="mt-4">
              We work in{" "}
              {AREAS.map((a, i) => (
                <span key={a.slug}>
                  {i > 0 && (i === AREAS.length - 1 ? " and " : ", ")}
                  <Link href={`/service-areas/${a.slug}/`} className="text-brand-500 underline">
                    {a.name}
                  </Link>
                </span>
              ))}
              .
            </p>
          </section>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-lg bg-brand-900 p-6 text-white">
            <p className="text-lg font-semibold">Get a quote for your {service.shortName.toLowerCase()} project</p>
            <p className="mt-2 text-slate-200">Call and tell us what you need. You get the quote before any work starts.</p>
            <CallButton className="mt-4 w-full" label="Call" />
          </div>
          <nav aria-label="Other services" className="rounded-lg border border-slate-200 p-6">
            <p className="font-semibold text-brand-900">Other services</p>
            <ul className="mt-3 space-y-2">
              {others.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}/`} className="text-brand-500 underline">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>

      <CtaBand title={`Ready to talk about your ${service.shortName.toLowerCase()} project?`} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.name,
          serviceType: service.name,
          description: copy.description,
          url: `${SITE.url}/services/${service.slug}/`,
          provider: { "@type": "HomeAndConstructionBusiness", name: SITE.name, telephone: SITE.phone.display, url: SITE.url },
          areaServed: AREAS.map((a) => ({ "@type": "City", name: `${a.name}, MD` })),
        }}
      />
    </>
  );
}
