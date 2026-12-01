import type { Metadata } from "next";
import { webPage } from "@/data/schema";
import { JsonLd } from "@/components/JsonLd";
import Image from "next/image";
import Link from "next/link";
import { OFFICE_PHOTOS } from "@/data/photos";
import { SITE } from "@/data/site";
import { SERVICES } from "@/data/services";
import { HOW_IT_WORKS } from "@/data/content";
import { CtaBand, PageHero, PhoneButton } from "@/components/ui";

// DRAFT. Only confirmed facts: 10+ years, Bethesda office, 7 services,
// quote before work, 30-day labor warranty. [NEED: owner story / first name, if he wants one]
export const metadata: Metadata = {
  title: { absolute: "About Handyman Services Bethesda" },
  description:
    "A Bethesda home remodeling and repair company with 10+ years of work in Montgomery County homes. Office on Rockledge Drive. Call for a quote.",
  alternates: { canonical: "/about-us/" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "About", href: "/about-us/" }]}
        eyebrow="Bethesda, MD"
        title="About Handyman Services Bethesda"
        
        photo={OFFICE_PHOTOS.building}
      >
        <div className="mt-7">
          <PhoneButton label="Call for a quote" />
        </div>
      </PageHero>
      <div className="mx-auto max-w-4xl px-4 py-10">
        <div className="mt-6 space-y-5 text-lg leading-relaxed">
          <p>
            For more than {SITE.yearsInBusiness.replace("+", "")} years we&rsquo;ve been remodeling and repairing homes in
            Bethesda and across Montgomery County. Our office is at {SITE.address.street} in Bethesda.
          </p>
          <p>
            We handle {SERVICES.length} kinds of work, so one call covers a kitchen update, a bathroom, fresh paint,
            drywall repair, new floors, a fence or a deck. Every job starts with a quote, and work begins only after
            you approve it.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-4">
          {[OFFICE_PHOTOS.door, OFFICE_PHOTOS.sign, OFFICE_PHOTOS.handyman].map((ph) => (
            <Image
              key={ph.src}
              src={ph.src}
              alt={ph.alt}
              width={ph.width}
              height={ph.height}
              sizes="(min-width: 896px) 280px, 33vw"
              className="aspect-[3/4] w-full rounded-xl object-cover"
            />
          ))}
        </div>

        <section aria-labelledby="promise-heading" className="mt-12 rounded-xl bg-surface p-8">
          <h2 id="promise-heading" className="text-2xl font-bold text-brand-900">What you can expect</h2>
          <ul className="mt-5 space-y-4">
            {HOW_IT_WORKS.map((s) => (
              <li key={s.title}>
                <h3 className="font-semibold">{s.title}</h3>
                <p className="text-muted">{s.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="services-heading" className="mt-12">
          <h2 id="services-heading" className="text-2xl font-bold text-brand-900">Our services</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}/`} className="text-brand-500 underline">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <CtaBand />
      <JsonLd data={webPage({ type: "AboutPage", path: "/about-us/", name: "About Handyman Services Bethesda" })} />
    </>
  );
}
