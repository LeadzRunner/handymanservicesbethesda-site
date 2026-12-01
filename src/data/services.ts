// The 7 services the client confirmed (2026-11-30).
// Slugs reuse the old WordPress URLs where a matching page existed, so those
// pages keep their history without a redirect. New services get new slugs.
// Page copy is written later with the page-copy skill and needs Kobi's approval.

export type Service = {
  slug: string;
  name: string; // nav and card label
  shortName: string;
  oldUrl?: string; // old WordPress URL this page replaces (same path = no redirect needed)
};

export const SERVICES: Service[] = [
  { slug: "kitchen-remodeling", name: "Kitchen Remodeling", shortName: "Kitchen" },
  { slug: "bathroom-remodeling", name: "Bathroom Remodeling", shortName: "Bathroom" },
  {
    slug: "house-painting-services",
    name: "Painting",
    shortName: "Painting",
    oldUrl: "/services/house-painting-services/",
  },
  {
    slug: "framing-drywall-repair-and-installation",
    name: "Drywall Repair & Installation",
    shortName: "Drywall",
    oldUrl: "/services/framing-drywall-repair-and-installation/",
  },
  {
    slug: "tile-and-wood-floor-services",
    name: "Flooring: Tile, Wood & Vinyl",
    shortName: "Flooring",
    oldUrl: "/services/tile-and-wood-floor-services/",
  },
  {
    slug: "fence-repair-and-installation-services",
    name: "Fence Repair & Installation",
    shortName: "Fence",
    oldUrl: "/services/fence-repair-and-installation-services/",
  },
  { slug: "deck-repair-and-installation", name: "Deck Repair & Installation", shortName: "Deck" },
];

export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
