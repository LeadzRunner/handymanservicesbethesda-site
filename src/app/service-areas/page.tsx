import type { Metadata } from "next";
import { webPage } from "@/data/schema";
import { JsonLd } from "@/components/JsonLd";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AREAS } from "@/data/areas";
import { SITE } from "@/data/site";
import { OFFICE_PHOTOS } from "@/data/photos";
import { AREA_PHOTOS } from "@/data/areaPhotos";
import { SERVICES } from "@/data/services";
import { CtaBand, PageHero, PhoneButton } from "@/components/ui";

export const metadata: Metadata = {
  title: { absolute: "Service Areas: Bethesda & Montgomery County, MD" },
  description:
    "We work in Bethesda, Potomac, Rockville, Silver Spring, Wheaton, Gaithersburg, Germantown, Olney, North Potomac and College Park, MD.",
  alternates: { canonical: "/service-areas/" },
};

// Short, factual notes per area (Census ACS 2020-2024; county permit offices).
// One hub page for now; separate city pages only through seo-page-plan.
const NOTES: Record<string, string> = {
  bethesda: "The largest share of homes (45%) were built between 1950 and 1979, and 17% before 1950.",
  potomac: "Mostly single-family homes, the majority built from the 1950s through the 1970s.",
  "north-potomac": "Most homes went up in the 1980s and 1990s, so many kitchens, baths and decks are original.",
  rockville: "The City of Rockville runs its own permit office for decks and fences inside city limits.",
  "silver-spring": "About a quarter of homes were built before 1950, the highest share of the towns we serve.",
  wheaton: "More than half of the homes here (55%) date from 1950 to 1979, and 60% are single-family detached.",
  gaithersburg: "The City of Gaithersburg issues its own permits, and planned communities like Kentlands have their own design rules.",
  germantown: "About four in ten homes are townhouses, most built in the 1980s and 1990s.",
  olney: "Mostly owner-occupied single-family homes and townhouses from the 1980s and 1990s.",
  "college-park": "In Prince George's County: projects here go through the county and the City of College Park.",
};

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Service Areas", href: "/service-areas/" }]}
        eyebrow="Montgomery County & College Park"
        title="Areas we serve in Montgomery County"
        description={<>Our office is on Rockledge Drive in Bethesda, and we work across Montgomery County and in College Park.
          Homes here range from pre-1950 houses with plaster walls to 1990s townhouse communities, and each needs
          something different.</>}
        photo={OFFICE_PHOTOS.building}
      >
        <div className="mt-7">
          <PhoneButton label="Call for a quote" />
        </div>
      </PageHero>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <iframe
            title="Map: Handyman Services Bethesda on Google Maps"
            src={SITE.googleMapsEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-80 w-full rounded-2xl border-0 shadow-lg lg:h-full lg:min-h-96"
          />
          <figure>
            <Image
              src={OFFICE_PHOTOS.building.src}
              alt={OFFICE_PHOTOS.building.alt}
              width={OFFICE_PHOTOS.building.width}
              height={OFFICE_PHOTOS.building.height}
              sizes="(min-width: 1024px) 420px, 100vw"
              className="aspect-[4/3] w-full rounded-2xl object-cover shadow-lg"
            />
            <figcaption className="mt-2 text-sm text-muted">
              Our office: {SITE.address.street}, {SITE.address.locality}.{" "}
              <a href={SITE.googleMapsUrl} className="text-brand-500 underline">
                Open in Google Maps
              </a>
            </figcaption>
          </figure>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {AREAS.map((a) => (
            <li key={a.slug} id={a.slug} className="scroll-mt-24">
              <Link
                href={`/service-areas/${a.slug}/`}
                className="group block h-full rounded-xl border border-ink-200 bg-white p-6 shadow-card transition-all hover:-translate-y-1 hover:border-brand-300 hover:shadow-lift"
              >
              <h2 className="text-xl font-bold text-brand-900 group-hover:text-brand-500">{a.name}, MD</h2>
              <p className="mt-1 text-sm text-muted">{a.county}</p>
              <p className="mt-3">{NOTES[a.slug]}</p>
              {AREA_PHOTOS[a.slug]?.length > 0 && (
                <>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted">Recent work</p>
                  <ul className="mt-2 grid grid-cols-3 gap-2">
                    {AREA_PHOTOS[a.slug].map((ph) => (
                      <li key={ph.src}>
                        <Image
                          src={ph.src}
                          alt=""
                          width={ph.width}
                          height={ph.height}
                          sizes="(min-width: 640px) 160px, 30vw"
                          className="aspect-square w-full rounded-lg object-cover"
                        />
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-brand-500">
                Projects in {a.name}
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
              </Link>
            </li>
          ))}
        </ul>

        <section aria-labelledby="svc-heading" className="mt-12">
          <h2 id="svc-heading" className="text-2xl font-bold text-brand-900">Services in every area</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}/`} className="inline-block rounded-full border border-slate-300 px-4 py-2 hover:border-brand-500">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <CtaBand />
      <JsonLd data={webPage({ type: "CollectionPage", path: "/service-areas/", name: "Service Areas: Bethesda & Montgomery County, MD" })} />
    </>
  );
}
