// Page copy for the 7 service pages. DRAFT for Kobi's review (2026-11-30).
// Sources for local facts: research/market-and-area.md (Census ACS 2020-2024,
// Montgomery County DPS). No prices, no time promises, no "licensed".

export type ServiceCopy = {
  title: string; // <title>, <= ~60 chars incl. " | Handyman Services Bethesda" is NOT added (absolute)
  description: string; // meta, <= ~155 chars
  h1: string;
  intro: string;
  jobsHeading: string;
  jobs: string[];
  localHeading: string;
  local: string[];
  cardSummary: string; // used on home and /services/ cards
};

export const SERVICE_COPY: Record<string, ServiceCopy> = {
  "kitchen-remodeling": {
    title: "Kitchen Remodeling in Montgomery County, MD",
    description:
      "Kitchen remodeling in Bethesda, Rockville, Potomac and nearby: cabinets, countertops, backsplash, flooring and paint. Call for a quote.",
    h1: "Kitchen remodeling in Bethesda and Montgomery County",
    intro:
      "Whether it's a full update or a few changes that make the kitchen work better, we plan the job with you, quote it before we start, and keep the house livable while we work.",
    jobsHeading: "What we do in kitchens",
    jobs: [
      "New cabinets, or refacing and painting the cabinets you have",
      "Countertop replacement",
      "Tile backsplash installation",
      "Kitchen flooring: tile, wood or vinyl plank",
      "Drywall repair and fresh paint after the old layout comes out",
      "New hardware, trim and finishing details",
    ],
    localHeading: "Kitchens in older and newer Montgomery County homes",
    local: [
      "In Wheaton and Potomac most homes were built between 1950 and 1979, and in Bethesda, Silver Spring and Rockville that era is the largest share, so many kitchens have original layouts and patched walls behind the cabinets. We open up, repair and finish those walls as part of the job.",
      "In Germantown, Olney and North Potomac, most homes went up in the 1980s and 90s. Those builder-grade kitchens are now 30 to 40 years old: cabinets, counters and floors are usually the first things owners replace.",
    ],
    cardSummary: "Cabinets, countertops, backsplash, flooring and paint.",
  },
  "bathroom-remodeling": {
    title: "Bathroom Remodeling in Montgomery County, MD",
    description:
      "Bathroom remodeling in Bethesda and Montgomery County: tile, tub and shower surrounds, vanities, flooring and paint. Quoted before we start.",
    h1: "Bathroom remodeling in Bethesda and Montgomery County",
    intro:
      "From a dated hall bath to a primary bathroom you want to redo top to bottom, we walk through what you want, give you a quote before any work starts, and finish the room ready to use.",
    jobsHeading: "What we do in bathrooms",
    jobs: [
      "Tile floors and tile walls",
      "Tub and shower surrounds",
      "Vanity, mirror and fixture replacement",
      "Repairing water-damaged drywall and ceilings",
      "Paint, trim and accessories",
    ],
    localHeading: "Bathrooms in Montgomery County homes",
    local: [
      "Many homes in Bethesda, Silver Spring and Wheaton are 50 to 70 years old, and their bathrooms often still have original tile or tile that was covered over years ago. We take it back to a solid base before new tile goes in.",
      "In the 1980s and 90s townhouses common in Germantown and Gaithersburg, hall baths are compact. Choosing the right vanity size and tile layout makes the most of a small room.",
    ],
    cardSummary: "Tile, tub and shower surrounds, vanities and finishes.",
  },
  "house-painting-services": {
    title: "Interior & Exterior Painting in Montgomery County, MD",
    description:
      "Interior and exterior house painting in Bethesda, Rockville, Silver Spring and nearby. Wall repair and prep included. Call for a quote.",
    h1: "House painting in Bethesda and Montgomery County",
    intro:
      "A paint job lasts as long as the prep under it. We repair cracks, holes and water stains first, protect your floors and furniture, then paint walls, ceilings, trim and doors.",
    jobsHeading: "What we paint",
    jobs: [
      "Interior walls, ceilings, trim and doors",
      "Kitchen and bathroom cabinets",
      "Exterior siding, trim, doors and shutters",
      "Decks and fences: stain or paint",
      "Patching and repair before painting",
    ],
    localHeading: "Painting in the Montgomery County climate",
    local: [
      "Montgomery County rates its weathering conditions as \"severe\": freeze-thaw cycles every winter and humid summers. On exterior jobs we scrape, sand and prime bare wood so the new paint holds.",
      "Inside older homes, ceilings and plaster walls often have hairline cracks and old water stains. We fix and seal those before the finish coats so they don't show through.",
    ],
    cardSummary: "Interior and exterior painting, with the prep done right.",
  },
  "framing-drywall-repair-and-installation": {
    title: "Drywall Repair & Installation in Montgomery County, MD",
    description:
      "Drywall repair and installation in Bethesda and Montgomery County: holes, cracks, water damage, new walls and basements. Call for a quote.",
    h1: "Drywall repair and installation in Bethesda",
    intro:
      "From a doorknob hole to a basement you want finished, we hang, tape, mud and sand drywall so the repair disappears once it's painted.",
    jobsHeading: "Drywall jobs we handle",
    jobs: [
      "Holes, dents and cracks in walls and ceilings",
      "Water-damaged drywall and ceiling repair",
      "New walls and partitions",
      "Basement drywall",
      "Matching existing wall textures",
      "Prime and paint so the repair blends in",
    ],
    localHeading: "Drywall and plaster in older homes",
    local: [
      "About a quarter of Silver Spring homes and 17% of Bethesda and Wheaton homes were built before 1950, and many still have plaster walls. We repair plaster cracks or replace damaged sections with drywall that sits flush with the original wall.",
    ],
    cardSummary: "Holes, cracks, water damage, new walls and basements.",
  },
  "tile-and-wood-floor-services": {
    title: "Tile, Wood & Vinyl Flooring in Montgomery County, MD",
    description:
      "Flooring installation and repair in Bethesda and Montgomery County: tile, hardwood and luxury vinyl plank. Quoted before we start.",
    h1: "Tile, wood and vinyl flooring in Bethesda",
    intro:
      "We help you pick the right floor for the room, prepare the subfloor, and install it with clean transitions to the rooms next to it.",
    jobsHeading: "Flooring we install and repair",
    jobs: [
      "Ceramic and porcelain tile for kitchens, baths and entries",
      "Hardwood floor installation and board repair",
      "Luxury vinyl plank, including basements",
      "Subfloor repair and leveling",
      "Baseboards, shoe molding and transitions",
    ],
    localHeading: "Choosing a floor for your home",
    local: [
      "Some 1950s to 1970s homes in Bethesda, Potomac and Wheaton have original hardwood under the carpet. Damaged boards can often be replaced so the floor matches.",
      "For basements and busy rooms, luxury vinyl plank installed with the maker's moisture test and underlayment is a common choice. Tile is the usual choice for bathrooms and entries.",
    ],
    cardSummary: "Tile, hardwood and luxury vinyl plank.",
  },
  "fence-repair-and-installation-services": {
    title: "Fence Repair & Installation in Montgomery County, MD",
    description:
      "Fence repair and new fence installation in Bethesda, Rockville, Gaithersburg and nearby: wood, vinyl, posts, gates. Call for a quote.",
    h1: "Fence repair and installation in Montgomery County",
    intro:
      "Leaning posts, broken boards, a gate that won't latch, or a whole new fence: we repair what can be saved and build new where it can't.",
    jobsHeading: "Fence work we do",
    jobs: [
      "New wood and vinyl fences",
      "Replacing rotted or heaved fence posts",
      "Board, picket and panel replacement",
      "Gate repair and new gates",
      "Staining and sealing wood fences",
    ],
    localHeading: "Fences, frost and permits in Montgomery County",
    local: [
      "Winters here freeze and thaw over and over, which pushes shallow fence posts out of the ground. Setting posts deep enough is what keeps a fence straight.",
      "Montgomery County requires a permit for most new fences; replacing a fence with the same type, in the same place, at the same height is exempt. If you live in an HOA community, check its approval rules before work starts.",
    ],
    cardSummary: "New fences, posts, boards and gates.",
  },
  "deck-repair-and-installation": {
    title: "Deck Repair & Installation in Montgomery County, MD",
    description:
      "Deck repair, rebuilding and new deck installation in Bethesda and Montgomery County: boards, railings, stairs, staining. Call for a quote.",
    h1: "Deck repair and installation in Bethesda and nearby",
    intro:
      "Soft boards, a wobbly railing or a deck that's simply worn out: we repair it, rebuild it, or build you a new one.",
    jobsHeading: "Deck work we do",
    jobs: [
      "Replacing rotted or loose deck boards",
      "Railing and stair repair or replacement",
      "Rebuilding worn-out decks",
      "New wood and composite decks",
      "Cleaning, staining and sealing",
    ],
    localHeading: "Decks in the Montgomery County climate",
    local: [
      "The county rates termite risk as moderate to heavy and weathering as severe, so wood decks here need regular sealing, and older decks need their framing checked, not just the boards.",
      "Many 1980s and 90s homes in Germantown, Olney and North Potomac still have their original builder decks, now 30 years old or more.",
      "Montgomery County requires a building permit for decks, with footings at least 30 inches deep (the county frost line).",
    ],
    cardSummary: "Boards, railings, stairs, rebuilds and new decks.",
  },
};

export const HOW_IT_WORKS = [
  {
    title: "Call and tell us about the job",
    body: "Describe what you need and where you are. Photos help if you have them.",
  },
  {
    title: "Get your quote before we start",
    body: "We look at the job and give you a quote. Work starts only after you say yes.",
  },
  {
    title: "We do the work and clean up",
    body: "We protect your floors and furniture, finish the job, and clean up when we're done.",
  },
  {
    title: "Covered by a 30-day labor warranty",
    body: "If something we did isn't right within 30 days, call us and we'll come back to fix it.",
  },
];
