// Service area. Residential ZIPs only (federal-campus and postal ZIPs removed),
// from research/market-and-area.md §3. Verify any ZIP at tools.usps.com before
// it appears in visible copy. No per-city pages yet: that decision goes through
// the seo-page-plan skill (no scaled city x service pages).

export type Area = {
  slug: string;
  name: string;
  county: "Montgomery County" | "Prince George's County";
  zips: string[];
};

export const AREAS: Area[] = [
  { slug: "bethesda", name: "Bethesda", county: "Montgomery County", zips: ["20814", "20816", "20817"] },
  { slug: "potomac", name: "Potomac", county: "Montgomery County", zips: ["20854"] },
  { slug: "north-potomac", name: "North Potomac", county: "Montgomery County", zips: ["20878"] },
  { slug: "rockville", name: "Rockville", county: "Montgomery County", zips: ["20850", "20851", "20852", "20853"] },
  {
    slug: "silver-spring",
    name: "Silver Spring",
    county: "Montgomery County",
    zips: ["20901", "20902", "20903", "20904", "20905", "20906", "20910"],
  },
  { slug: "wheaton", name: "Wheaton", county: "Montgomery County", zips: ["20902", "20906"] },
  { slug: "gaithersburg", name: "Gaithersburg", county: "Montgomery County", zips: ["20877", "20878", "20879", "20882"] },
  { slug: "germantown", name: "Germantown", county: "Montgomery County", zips: ["20874", "20876"] },
  { slug: "olney", name: "Olney", county: "Montgomery County", zips: ["20832"] },
  { slug: "college-park", name: "College Park", county: "Prince George's County", zips: ["20740"] },
];
