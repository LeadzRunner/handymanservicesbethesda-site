import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { POSTS, getPost, relatedPosts, type Block } from "@/data/posts";
import { JOB_PHOTOS } from "@/data/jobPhotos";
import { getService } from "@/data/services";
import { getTown } from "@/data/towns";
import { SITE } from "@/data/site";
import { CtaBand, PageHero, PhoneButton } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

function photoFor(name: string) {
  return Object.values(JOB_PHOTOS)
    .flat()
    .find((p) => p.src.endsWith(`/${name}.webp`));
}

export async function generateMetadata({ params }: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const ph = photoFor(post.photo);
  return {
    title: { absolute: post.title },
    description: post.description,
    alternates: { canonical: `/blogs/${slug}/` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `/blogs/${slug}/`,
      publishedTime: post.datePublished,
      images: ph ? [{ url: ph.src, alt: ph.alt }] : undefined,
    },
  };
}

const fmt = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return <p>{block.text}</p>;
    case "h2":
      return <h2>{block.text}</h2>;
    case "h3":
      return <h3>{block.text}</h3>;
    case "ul":
      return (
        <ul>
          {block.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {block.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ol>
      );
    case "callout":
      return <p className="!mt-6 rounded-xl border-l-4 border-accent-600 bg-accent-50 p-4 text-ink">{block.text}</p>;
    case "table":
      return (
        <div className="mt-5 overflow-x-auto rounded-xl border border-ink-200">
          <table className="w-full text-left text-[15px]">
            <thead className="bg-brand-50">
              <tr>
                {block.head.map((h) => (
                  <th key={h} scope="col" className="p-3 font-bold text-brand-900">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-200">
              {block.rows.map(([a, b]) => (
                <tr key={a}>
                  <td className="p-3 align-top font-medium">{a}</td>
                  <td className="p-3 align-top">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export default async function PostPage({ params }: PageProps<"/blogs/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const ph = photoFor(post.photo);
  const service = getService(post.service);
  const towns = post.towns.map((t) => getTown(t)).filter((t) => t !== undefined);
  const related = relatedPosts({ service: post.service, town: post.towns[0], exclude: post.slug });
  const others = related.length >= 3 ? related : [...related, ...POSTS.filter((p) => p.slug !== post.slug && !related.includes(p))].slice(0, 3);

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Blog", href: "/blogs/" },
          { name: post.h1, href: `/blogs/${post.slug}/` },
        ]}
        eyebrow="Blog"
        showLocation={false}
        title={post.h1}
        photo={ph}
      >
        <p className="mt-5 text-sm text-brand-200">
          By {SITE.name} · <time dateTime={post.datePublished}>{fmt(post.datePublished)}</time>
          {post.dateModified && (
            <>
              {" "}
              · Updated <time dateTime={post.dateModified}>{fmt(post.dateModified)}</time>
            </>
          )}
        </p>
      </PageHero>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[1fr_300px]">
        <article className="prose-brand max-w-3xl">
          {post.blocks.map((b, i) => (
            <BlockView key={i} block={b} />
          ))}

          {ph && (
            <figure className="!mt-10">
              <Image src={ph.src} alt={ph.alt} width={ph.width} height={ph.height} sizes="(min-width: 1024px) 700px, 100vw" className="w-full rounded-xl" />
              <figcaption className="mt-2 text-sm text-muted">From one of our jobs: {ph.alt.toLowerCase()}.</figcaption>
            </figure>
          )}

          <h2>Sources</h2>
          <ul className="text-[14px]">
            {post.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} rel="noopener">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-[14px] text-muted">
            Rules change. Check with the permit office or your HOA before starting work.
          </p>
        </article>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl bg-brand-gradient p-6 text-white">
            <p className="font-heading text-lg font-bold">Planning a project?</p>
            <p className="mt-2 text-brand-200">Call and tell us what you need. You get a quote before any work starts.</p>
            <PhoneButton className="mt-4 w-full" label="Call" />
          </div>
          <nav aria-label="Related" className="rounded-2xl border border-ink-200 bg-white p-6 shadow-card">
            <p className="font-heading font-bold text-brand-900">Related</p>
            <ul className="mt-3 space-y-2">
              {service && (
                <li>
                  <Link href={`/services/${service.slug}/`} className="inline-flex items-center gap-1 text-brand-500 underline">
                    {service.name}
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              )}
              {towns.map((t) => (
                <li key={t.slug}>
                  <Link href={`/service-areas/${t.slug}/`} className="text-brand-500 underline">
                    Home projects in {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {others.length > 0 && (
            <nav aria-label="More posts" className="rounded-2xl border border-ink-200 bg-white p-6 shadow-card">
              <p className="font-heading font-bold text-brand-900">More from the blog</p>
              <ul className="mt-3 space-y-2">
                {others.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/blogs/${p.slug}/`} className="text-brand-500 underline">
                      {p.h1}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </aside>
      </div>

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.h1,
          description: post.description,
          datePublished: post.datePublished,
          dateModified: post.dateModified ?? post.datePublished,
          author: { "@type": "Organization", name: SITE.name, url: SITE.url },
          publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: `${SITE.url}/brand/logo.svg` } },
          mainEntityOfPage: `${SITE.url}/blogs/${post.slug}/`,
          image: ph ? `${SITE.url}${ph.src}` : undefined,
        }}
      />
    </>
  );
}
