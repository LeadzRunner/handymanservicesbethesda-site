import type { Metadata } from "next";
import { webPage } from "@/data/schema";
import { JsonLd } from "@/components/JsonLd";
import { SERVICES } from "@/data/services";
import { SERVICE_COPY } from "@/data/content";
import { JOB_PHOTOS } from "@/data/jobPhotos";
import { CtaBand, PageHero, PhoneButton, ServiceCard } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: { absolute: "Home Remodeling & Repair Services | Bethesda, MD" },
  description:
    "Kitchen and bathroom remodeling, painting, drywall, flooring, fence and deck work in Bethesda and Montgomery County, MD. Call for a quote.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Services", href: "/services/" }]}
        eyebrow="Bethesda & Montgomery County"
        title="Our services"
        description="Seven kinds of work, one number to call. Pick a service to see what's included and how the job goes."
        photo={JOB_PHOTOS["bathroom-remodeling"][1]}
      >
        <div className="mt-7">
          <PhoneButton label="Call for a quote" />
        </div>
      </PageHero>

      <section className="section" aria-label="Services">
        <div className="mx-auto grid max-w-6xl gap-5 px-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.06}>
              <ServiceCard slug={s.slug} name={s.name} summary={SERVICE_COPY[s.slug]?.cardSummary} photo={JOB_PHOTOS[s.slug]?.[0]} />
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
      <JsonLd data={webPage({ type: "CollectionPage", path: "/services/", name: "Home Remodeling & Repair Services" })} />
    </>
  );
}
