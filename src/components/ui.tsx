// Shared layout components. Patterns modeled on Kobi's Handyman of America site
// (design only: no content or business details are shared between the sites).
import Image from "next/image";
import Link from "next/link";
import {
  Bath,
  ChefHat,
  ChevronRight,
  Fence,
  Hammer,
  Layers,
  MapPin,
  PaintRoller,
  Phone,
  SquareStack,
  type LucideIcon,
} from "lucide-react";
import { SITE } from "@/data/site";
import type { Photo } from "@/data/photos";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

export function cn(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

export const SERVICE_ICONS: Record<string, LucideIcon> = {
  "kitchen-remodeling": ChefHat,
  "bathroom-remodeling": Bath,
  "house-painting-services": PaintRoller,
  "framing-drywall-repair-and-installation": SquareStack,
  "tile-and-wood-floor-services": Layers,
  "fence-repair-and-installation-services": Fence,
  "deck-repair-and-installation": Hammer,
};

// ----------------------------------------------------------- section heading
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  invert,
  id,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "center" | "left";
  invert?: boolean;
  id?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "text-left")}>
      {eyebrow && <span className={invert ? "eyebrow-invert" : "eyebrow"}>{eyebrow}</span>}
      <Tag id={id} className={cn("mt-4 text-3xl font-bold md:text-4xl", invert ? "text-white" : "text-brand-900")}>
        {title}
      </Tag>
      {description && (
        <p className={cn("mt-4 text-[17px] leading-relaxed", invert ? "text-brand-200" : "text-muted")}>
          {description}
        </p>
      )}
    </div>
  );
}

// ------------------------------------------------------------------- buttons
const buttonBase =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-6 text-[15px] font-bold transition-colors";

export function PhoneButton({ invert, className, label }: { invert?: boolean; className?: string; label?: string }) {
  return (
    <a
      href={SITE.phone.href}
      className={cn(
        buttonBase,
        invert ? "bg-white text-brand-900 hover:bg-brand-50" : "bg-accent-600 text-brand-950 hover:bg-accent-700",
        className,
      )}
    >
      <Phone className="h-4 w-4" aria-hidden="true" />
      {label ? `${label} ${SITE.phone.display}` : SITE.phone.display}
    </a>
  );
}

export function SecondaryButton({
  href,
  children,
  invert,
  className,
}: {
  href: string;
  children: React.ReactNode;
  invert?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        buttonBase,
        invert
          ? "border-2 border-white/40 text-white hover:bg-white/10"
          : "border-2 border-brand-700 text-brand-800 hover:bg-brand-50",
        className,
      )}
    >
      {children}
      <ChevronRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}

// -------------------------------------------------------------- service card
export function ServiceCard({
  slug,
  name,
  summary,
  photo,
}: {
  slug: string;
  name: string;
  summary?: string;
  photo?: Photo;
}) {
  const Icon = SERVICE_ICONS[slug] ?? Hammer;
  return (
    <Link
      href={`/services/${slug}/`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-ink-200 bg-white shadow-card transition-all hover:-translate-y-1 hover:border-brand-300 hover:shadow-lift"
    >
      {photo && (
        <div className="aspect-[16/10] overflow-hidden">
          <Image
            src={photo.src}
            alt=""
            width={photo.width}
            height={photo.height}
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-700 transition-colors group-hover:bg-accent-600 group-hover:text-brand-950">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="mt-4 text-lg font-bold text-brand-900">{name}</h3>
        {summary && <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-muted">{summary}</p>}
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand-500">
          Learn more
          <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

// -------------------------------------------------------------- project card
export function ProjectCard({ photo, priority, sizes }: { photo: Photo; priority?: boolean; sizes?: string }) {
  return (
    <figure className="group relative overflow-hidden rounded-xl bg-ink-100 shadow-card">
      <div className="aspect-[4/3] overflow-hidden">
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          priority={priority}
          sizes={sizes ?? "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-950/90 via-brand-950/40 to-transparent p-4 pt-10">
        <span className="text-[13.5px] leading-snug font-medium text-white">{photo.alt}</span>
      </figcaption>
    </figure>
  );
}

// ----------------------------------------------------------------- checklist
export function CheckList({ items, invert, columns = 1 }: { items: string[]; invert?: boolean; columns?: 1 | 2 }) {
  return (
    <ul className={cn("grid gap-x-8 gap-y-2.5", columns === 2 && "sm:grid-cols-2")}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <svg
            viewBox="0 0 20 20"
            className={cn("mt-[3px] h-4 w-4 shrink-0", invert ? "text-accent-400" : "text-accent-700")}
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.7-9.7a1 1 0 00-1.4-1.4L9 10.2 7.7 8.9a1 1 0 10-1.4 1.4l2 2a1 1 0 001.4 0l4-4z" />
          </svg>
          <span className={cn("text-[15px] leading-relaxed", invert ? "text-brand-100" : "text-ink")}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

// ---------------------------------------------------------------- page hero
// Dark header for inner pages: optional real job photo behind a slate gradient.
export function PageHero({
  crumbs,
  eyebrow,
  title,
  description,
  photo,
  showLocation = true,
  children,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  photo?: Photo;
  showLocation?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-950">
      {photo && (
        <Image
          src={photo.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-10 object-cover"
        />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-950/95 via-brand-900/90 to-brand-900/75" />
      <div className="mx-auto max-w-6xl px-4 pt-6 pb-14 md:pb-20">
        <Breadcrumbs items={crumbs} invert />
        <div className="mt-8 max-w-3xl">
          {eyebrow && (
            <span className="eyebrow-invert">
              {showLocation && <MapPin className="h-3.5 w-3.5 text-accent-400" aria-hidden="true" />}
              {eyebrow}
            </span>
          )}
          <h1 className="mt-5 text-4xl leading-[1.1] font-bold text-white md:text-5xl">{title}</h1>
          {description && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-brand-100">{description}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

// ------------------------------------------------------------------ CTA band
export function CtaBand({
  title = "Have a project in mind?",
  body = "Call and tell us about it. You get a quote before we start.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="bg-brand-gradient" aria-labelledby="cta-band-heading">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-14 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 id="cta-band-heading" className="text-3xl font-bold text-white">
            {title}
          </h2>
          <p className="mt-2 text-lg text-brand-200">{body}</p>
        </div>
        <PhoneButton className="text-lg" label="Call" />
      </div>
    </section>
  );
}
