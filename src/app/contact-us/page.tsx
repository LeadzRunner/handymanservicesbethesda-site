import type { Metadata } from "next";
import { webPage } from "@/data/schema";
import { JsonLd } from "@/components/JsonLd";
import Link from "next/link";
import { SITE } from "@/data/site";
import { AREAS } from "@/data/areas";
import { CallButton } from "@/components/CallButton";
import { CtaBand, PageHero, PhoneButton } from "@/components/ui";
import { JOB_PHOTOS } from "@/data/jobPhotos";

export const metadata: Metadata = {
  title: { absolute: "Contact Handyman Services Bethesda" },
  description:
    "Call (800) 304-6716 or email Handyman Services Bethesda for a quote on remodeling and repairs in Bethesda and Montgomery County, MD.",
  alternates: { canonical: "/contact-us/" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact", href: "/contact-us/" }]}
        eyebrow="Bethesda, MD"
        title="Contact us"
        description={<>The quickest way to get a quote is to call. Tell us what you need done and where the house is. Photos help.</>}
        photo={JOB_PHOTOS["fence-repair-and-installation-services"][1]}
      >
        <div className="mt-7">
          <PhoneButton label="Call for a quote" />
        </div>
      </PageHero>
      <div className="mx-auto max-w-6xl px-4 py-10">

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl bg-brand-900 p-6 text-white">
            <h2 className="text-lg font-semibold text-gold-300">Phone</h2>
            <p className="mt-2 text-2xl font-bold">
              <a href={SITE.phone.href} className="underline">
                {SITE.phone.display}
              </a>
            </p>
            <CallButton className="mt-4 w-full" label="Call" />
          </div>
          <div className="rounded-xl border border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-brand-900">Email</h2>
            <p className="mt-2 break-all">
              <a href={`mailto:${SITE.email}`} className="text-brand-500 underline">
                {SITE.email}
              </a>
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-brand-900">Office</h2>
            <address className="mt-2 not-italic">
              {SITE.address.street}
              <br />
              {SITE.address.locality}, {SITE.address.region} {SITE.address.postalCode}
            </address>
            <h2 className="mt-5 text-lg font-semibold text-brand-900">Hours</h2>
            <dl className="mt-2 space-y-1">
              {SITE.hours.map((h) => (
                <div key={h.label} className="flex justify-between gap-4">
                  <dt>{h.label}</dt>
                  <dd className="font-medium">{h.display}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <iframe
          title="Map: Handyman Services Bethesda on Google Maps"
          src={SITE.googleMapsEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="mt-10 h-80 w-full rounded-2xl border-0 shadow-lg"
        />

        <section aria-labelledby="area-heading" className="mt-12">
          <h2 id="area-heading" className="text-2xl font-bold text-brand-900">Where we work</h2>
          <p className="mt-3 text-lg">
            {AREAS.map((a) => a.name).join(", ")}.{" "}
            <Link href="/service-areas/" className="font-semibold text-brand-500 underline">
              Service area details
            </Link>
          </p>
        </section>
      </div>
      <CtaBand />
      <JsonLd data={webPage({ type: "ContactPage", path: "/contact-us/", name: "Contact Handyman Services Bethesda" })} />
    </>
  );
}
