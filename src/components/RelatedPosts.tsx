import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Post } from "@/data/posts";

export function RelatedPosts({ posts, heading = "From our blog" }: { posts: Post[]; heading?: string }) {
  if (!posts.length) return null;
  return (
    <section aria-labelledby="related-posts" className="rounded-2xl border border-ink-200 bg-white p-6 shadow-card md:p-8">
      <h2 id="related-posts" className="text-2xl font-bold text-brand-900">
        {heading}
      </h2>
      <ul className="mt-4 space-y-3">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link href={`/blogs/${p.slug}/`} className="group inline-flex items-start gap-1 font-semibold text-brand-500 underline">
              {p.h1}
              <ChevronRight className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
            <p className="mt-1 text-sm text-muted">{p.excerpt}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
