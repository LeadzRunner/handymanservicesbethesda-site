import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Building2, ClipboardCheck, MapPin, Sparkles, Wrench } from "lucide-react";
import { SITE } from "@/data/site";
import { SERVICES } from "@/data/services";
import { SERVICE_COPY, HOW_IT_WORKS } from "@/data/content";
import { AREAS } from "@/data/areas";
import { JOB_PHOTOS } from "@/data/jobPhotos";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import {
  CheckList,
  CtaBand,
  PhoneButton,
  ProjectCard,
  SecondaryButton,
  SectionHeading,
  ServiceCard,
} from "@/components/ui";

export const metadata: Metadata = {
  title: { absolute: "Handyman & Home Remodeling in Bethesda, MD" },
  description:
    "Kitchen and bathroom remodeling, painting, drywall, flooring, fences and decks in Bethesda and Montgomery County, MD. 10+ years. Call for a quote.",
  alternates: { canonical: "/" },
};

const HERO = JOB_PHOTOS["deck-repair-and-installation"][0];

// Only approved claims (project memory): 10+ years, quote before work,
// 30-day labor warranty, cleanup, Bethesda office, 7 services.
const STATS = [
  { value: `${SITE.yearsInBusiness}`, label: "Years in business" },
  { value: `${SERVICES.length}`, label: "Services, one call" },
  { value: `${AREAS.length}`, label: "Communities served" },
  { value: `${SITE.laborWarrantyDays}-day`, label: "Labor warranty" },
];

const PROMISES = [
  { icon: ClipboardCheck, title: "A quote before any work", body: "We look at the job and give you a quote. Work starts only after you say yes." },
  { icon: BadgeCheck, title: "30-day labor warranty", body: "If something we did isn't right within 30 days, call us and we'll come back to fix it." },
  { icon: Sparkles, title: "We protect and clean up", body: "Floors and furniture get covered while we work, and we clean up when the job is done." },
  { icon: Wrench, title: "Seven trades, one call", body: "Kitchen, bath, paint, drywall, floors, fences and decks. One number to call for the whole house." },
  { icon: Building2, title: "Office in Bethesda", body: "Our office is on Rockledge Drive in Bethesda, in the middle of the area we serve." },
  { icon: MapPin, title: "Small jobs and big ones", body: "From a single drywall patch or a few fence boards to a full bathroom or a new deck." },
];

// One strong photo from each category for the projects grid.
const SHOWCASE = [
  JOB_PHOTOS["bathroom-remodeling"][0],
  JOB_PHOTOS["fence-repair-and-installation-services"][0],
  JOB_PHOTOS["deck-repair-and-installation"][1],
  JOB_PHOTOS["tile-and-wood-floor-services"][0],
  JOB_PHOTOS["house-painting-services"][1],
  JOB_PHOTOS["bathroom-remodeling"][1],
].filter(Boolean);

export default function HomePage() {
  return (
    <>
      {/* Hero: real job photo behind a slate gradient */}
      <section className="relative isolate overflow-hidden bg-brand-950">
        <Image
          src={HERO.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-950/95 via-brand-900/90 to-brand-900/70" />
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 lg:py-28">
          <div className="max-w-3xl">
            <span className="eyebrow-invert">
              <MapPin className="h-3.5 w-3.5 text-accent-400" aria-hidden="true" />
              Bethesda &amp; Montgomery County, MD
            </span>
            <h1 className="mt-5 text-4xl leading-[1.1] font-extrabold text-white md:text-5xl lg:text-[3.4rem]">
              Kitchens, baths, decks and home repairs,{" "}
              <span className="text-accent-400">done right</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-brand-100">
              Remodeling, painting, drywall, flooring, fences and decks for homes in Bethesda, Rockville, Potomac,
              Silver Spring and the rest of Montgomery County. You get a quote before any work starts.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PhoneButton label="Call for a quote" className="text-base" />
              <SecondaryButton href="/gallery/" invert>
                See our work
              </SecondaryButton>
            </div>
            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-brand-100">
              {["Quoted before we start", `${SITE.laborWarrantyDays}-day labor warranty`, `${SITE.yearsInBusiness} years in business`].map(
                (item) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <BadgeCheck className="h-4 w-4 text-accent-400" aria-hidden="true" />
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <div className="border-b border-ink-200 bg-brand-50">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 md:grid-cols-4 md:py-10">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-heading text-2xl font-extrabold text-brand-800 md:text-3xl">{s.value}</dd>
              <dd className="mt-1 text-[13px] font-medium text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Services */}
      <section className="section" aria-labelledby="services-heading">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal>
            <SectionHeading
              id="services-heading"
              eyebrow="What we do"
              title="One call for the whole house"
              description="Seven kinds of work, from a single drywall patch to a full kitchen or bathroom."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 0.06}>
                <ServiceCard
                  slug={s.slug}
                  name={s.name}
                  summary={SERVICE_COPY[s.slug]?.cardSummary}
                  photo={JOB_PHOTOS[s.slug]?.[0]}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What to expect */}
      <section className="section bg-ink-50" aria-labelledby="promise-heading">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal>
            <SectionHeading
              id="promise-heading"
              eyebrow="Why homeowners call us"
              title="What you can expect"
              description="The specific things we do on every job."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROMISES.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 0.06}>
                <div className="h-full rounded-xl border border-ink-200 bg-white p-6 shadow-card">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-accent-100 text-accent-800">
                    <p.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-brand-900">{p.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-brand-gradient" aria-labelledby="process-heading">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal>
            <SectionHeading
              id="process-heading"
              invert
              eyebrow="How it works"
              title="Four steps, no surprises"
              description="You know what happens next at every stage."
            />
          </Reveal>
          <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((step, i) => (
              <li key={step.title} className="rounded-xl border border-white/15 bg-white/5 p-6">
                <span className="font-heading text-3xl font-extrabold text-accent-400">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-brand-200">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Projects */}
      <section className="section" aria-labelledby="work-heading">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal>
            <SectionHeading
              id="work-heading"
              eyebrow="Our work"
              title="Recent projects"
              description="Photos from our jobs: decks, fences, bathrooms, floors and painting."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SHOWCASE.map((ph, i) => (
              <Reveal key={ph.src} delay={(i % 3) * 0.06}>
                <ProjectCard photo={ph} />
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <SecondaryButton href="/gallery/">See the full gallery</SecondaryButton>
          </div>
        </div>
      </section>

      {/* Areas */}
      <section className="section-tight bg-ink-50" aria-labelledby="areas-heading">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              id="areas-heading"
              align="left"
              eyebrow="Where we work"
              title="Serving Montgomery County"
              description={`${AREAS.length} communities, from our office on Rockledge Drive in Bethesda.`}
            />
            <div className="mt-7">
              <CheckList
                items={[
                  "Office in Bethesda",
                  "Quoted before we start",
                  "30-day labor warranty",
                  `${SITE.yearsInBusiness} years in business`,
                ]}
              />
            </div>
            <div className="mt-8">
              <SecondaryButton href="/service-areas/">View all service areas</SecondaryButton>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {AREAS.map((a) => (
              <Link
                key={a.slug}
                href={`/service-areas/${a.slug}/`}
                className="group flex items-center gap-2 rounded-xl border border-ink-200 bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-card"
              >
                <MapPin className="h-4 w-4 text-accent-700" aria-hidden="true" />
                <span className="font-bold text-brand-900 group-hover:text-brand-500">{a.name}, MD</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HomeAndConstructionBusiness",
          name: SITE.name,
          url: SITE.url,
          telephone: SITE.phone.display,
          email: SITE.email,
          logo: `${SITE.url}/brand/logo.svg`,
          address: {
            "@type": "PostalAddress",
            streetAddress: SITE.address.street,
            addressLocality: SITE.address.locality,
            addressRegion: SITE.address.region,
            postalCode: SITE.address.postalCode,
            addressCountry: SITE.address.country,
          },
          areaServed: AREAS.map((a) => ({ "@type": "City", name: `${a.name}, MD` })),
        }}
      />
    </>
  );
}
