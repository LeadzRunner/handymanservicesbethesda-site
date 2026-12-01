// 301/308 redirect map from the old WordPress site (474 URLs inventoried in
// source-material/old-site/urls.csv). Filled in after Kobi approves the site plan.
// Rules: one hop, each old URL to its closest new page, never a blanket
// redirect to the home page. Paths use trailing slashes (trailingSlash: true).

export type RedirectRule = { source: string; destination: string };

export const REDIRECTS: RedirectRule[] = [
  // Old service pages for services the client no longer lists (concrete, garage
  // doors, carpet, power washing, general handyman) — destinations pending approval.
];
