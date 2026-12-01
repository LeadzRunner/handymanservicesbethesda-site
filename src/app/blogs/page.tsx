import type { Metadata } from "next";
import { webPage } from "@/data/schema";
import { JsonLd } from "@/components/JsonLd";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { POSTS } from "@/data/posts";
import { JOB_PHOTOS } from "@/data/jobPhotos";
import { CtaBand, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: { absolute: "Home Improvement Blog | Montgomery County, MD" },
  description:
    "Advice and how-tos for Montgomery County homeowners: deck and fence permits, HOA approvals, repairs and remodels, from Handyman Services Bethesda.",
  alternates: { canonical: "/blogs/" },
};

function photoFor(name: string) {
  return Object.values(JOB_PHOTOS)
    .flat()
    .find((p) => p.src.endsWith(`/${name}.webp`));
}

const fmt = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export default function BlogIndex() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Blog", href: "/blogs/" }]}
        eyebrow="Blog"
        showLocation={false}
        title="Home improvement blog"
        description="Advice, how-tos and project notes for Montgomery County homeowners: permits, HOA rules, repairs and remodels."
        photo={JOB_PHOTOS["fence-repair-and-installation-services"][0]}
      />
      <section className="section" aria-label="Blog posts">
        <ul className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((post) => {
            const ph = photoFor(post.photo);
            return (
              <li key={post.slug}>
                <Link
                  href={`/blogs/${post.slug}/`}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-ink-200 bg-white shadow-card transition-all hover:-translate-y-1 hover:shadow-lift"
                >
                  {ph && (
                    <div className="aspect-[16/10] overflow-hidden">
                      <Image
                        src={ph.src}
                        alt=""
                        width={ph.width}
                        height={ph.height}
                        sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold tracking-wide text-muted uppercase">
                      <time dateTime={post.datePublished}>{fmt(post.datePublished)}</time>
                    </p>
                    <h2 className="mt-2 text-lg font-bold text-brand-900 group-hover:text-brand-500">{post.h1}</h2>
                    <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-muted">{post.excerpt}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand-500">
                      Read more
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
      <CtaBand />
      <JsonLd data={webPage({ type: "Blog", path: "/blogs/", name: "Home Improvement Blog" })} />
    </>
  );
}
