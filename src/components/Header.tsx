import Link from "next/link";
import { SERVICES } from "@/data/services";
import { AREAS } from "@/data/areas";
import { CallButton } from "./CallButton";
import { Logo } from "./Logo";
import { NavDropdown } from "./NavDropdown";
import { MobileMenu } from "./MobileMenu";

const SERVICE_ITEMS = SERVICES.map((s) => ({ href: `/services/${s.slug}/`, label: s.name }));
const AREA_ITEMS = AREAS.map((a) => ({ href: `/service-areas/${a.slug}/`, label: `${a.name}, MD` }));

const LINKS = [
  { href: "/gallery/", label: "Our Work" },
  { href: "/blogs/", label: "Blog" },
  { href: "/about-us/", label: "About" },
  { href: "/contact-us/", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b-2 border-accent-600 bg-white/95 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2"
      >
        Skip to main content
      </a>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2">
        <Link href="/" className="shrink-0 text-ink" aria-label="Handyman Services Bethesda home">
          <Logo className="h-12 w-auto" title="Handyman Services Bethesda" />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            <li>
              <Link href="/" className="font-medium hover:text-brand-500">
                Home
              </Link>
            </li>
            <NavDropdown label="Services" href="/services/" items={SERVICE_ITEMS} />
            <NavDropdown label="Service Areas" href="/service-areas/" items={AREA_ITEMS} />
            {LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="font-medium hover:text-brand-500">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {/* Desktop only: phones get the sticky call bar at the bottom */}
        <div className="hidden lg:block">
          <CallButton label="Call" />
        </div>

        <MobileMenu services={SERVICE_ITEMS} areas={AREA_ITEMS} links={LINKS} home={{ href: "/", label: "Home" }} />
      </div>
    </header>
  );
}
