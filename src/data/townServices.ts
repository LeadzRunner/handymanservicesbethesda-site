// Town + service pages (/service-areas/[town]/[service]/), 2 best-fit services
// per town (Kobi, 2026-11-30: indexed for SEO). Every page ties a verified TOWN
// fact to the SERVICE: why the job comes up there, what to check, local rules,
// options. No claims of specific local jobs. Sources: research/*.md.
import type { Source } from "./towns";

export type TownService = {
  town: string;
  service: string;
  title: string; // <= ~60 chars
  description: string; // <= ~155 chars
  h1: string;
  intro: string;
  why: { heading: string; paragraphs: string[] };
  check: { heading: string; items: string[] };
  rules: { heading: string; items: string[]; sources?: Source[] };
  options: { heading: string; items: { name: string; detail: string }[] };
};

const DPS_DECKS: Source = {
  label: "Montgomery County DPS: residential decks",
  url: "https://www.montgomerycountymd.gov/department-permitting-services/all-permits/residential-permits/residential-decks-permit-process",
};
const HAWP: Source = {
  label: "Montgomery Planning: Historic Area Work Permits",
  url: "https://montgomeryplanning.org/planning/historic/historic-area-work-permits/",
};

const DECK_OPTIONS = [
  { name: "Restore", detail: "Clean, replace damaged boards, re-stain. For decks with a sound frame." },
  { name: "Resurface", detail: "New boards and railings on the existing frame when the structure checks out." },
  { name: "Rebuild", detail: "New footings, framing and surface when the structure is at the end of its life." },
];
const FLOOR_OPTIONS = [
  { name: "Luxury vinyl plank", detail: "Durable and a common choice for basements, kitchens and rentals, installed with the maker's moisture test and underlayment." },
  { name: "Hardwood repair", detail: "Replace damaged boards in an existing wood floor so the patch blends in." },
  { name: "Tile", detail: "The usual choice for bathrooms, entries and kitchen floors." },
];
const KITCHEN_OPTIONS = [
  { name: "Refresh", detail: "New counters and backsplash, painted or refaced cabinets, new hardware." },
  { name: "Partial remodel", detail: "Replace cabinets and counters, keep the layout." },
  { name: "Full remodel", detail: "New layout, cabinets, counters, flooring, drywall and paint." },
];
const BATH_OPTIONS = [
  { name: "Surface update", detail: "New vanity, mirror, fixtures and paint, keeping the existing tile." },
  { name: "Tile and shower", detail: "New wall tile, tub or shower surround, shower door and floor." },
  { name: "Full remodel", detail: "Taken back to the studs and rebuilt, including drywall and finishes." },
];
const FENCE_OPTIONS = [
  { name: "Repair", detail: "Replace broken boards, reset leaning or rotted posts, fix gates." },
  { name: "Partial replacement", detail: "Rebuild the worst sections and match the rest." },
  { name: "New fence", detail: "Wood or vinyl, with posts set below the frost line." },
];
const PAINT_OPTIONS = [
  { name: "Interior", detail: "Walls, ceilings, trim and doors, with patching and priming first." },
  { name: "Exterior", detail: "Siding, trim, doors and shutters after scraping, caulking and rot repair." },
  { name: "Stain", detail: "Decks and fences, cleaned and stained or sealed." },
];
const DRYWALL_OPTIONS = [
  { name: "Patch", detail: "Holes, dents and cracks, taped, finished and primed so they disappear." },
  { name: "Section replacement", detail: "Cut out and replace damaged drywall or plaster, set flush." },
  { name: "New walls", detail: "Framing and drywall for new walls and basement rooms." },
];

export const TOWN_SERVICES: TownService[] = [
  // ------------------------------------------------------------ Bethesda
  {
    town: "bethesda",
    service: "kitchen-remodeling",
    title: "Kitchen Remodeling in Bethesda, MD",
    description:
      "Kitchen remodeling for Bethesda homes, from pre-1950 houses to 1970s colonials: cabinets, counters, tile, drywall and paint. Quoted before we start.",
    h1: "Kitchen remodeling in Bethesda",
    intro:
      "The largest share of Bethesda homes (45%) were built between 1950 and 1979, and 17% are older still. A kitchen in a house that age usually has an original layout, several generations of repairs, and walls that need work once the cabinets come off.",
    why: {
      heading: "What older Bethesda kitchens have in common",
      paragraphs: [
        "In homes built before the 1950s, walls are often plaster rather than drywall. Taking out old cabinets often exposes patched or uneven walls that need repair before new cabinets can sit flat.",
        "In a kitchen from the 1950s to the 1970s, one choice comes first: keep the existing footprint and replace what's inside it, or change the layout.",
      ],
    },
    check: {
      heading: "Before you plan a Bethesda kitchen",
      items: [
        "Do you want to keep the layout, or move things around?",
        "What's behind the cabinets: plaster, drywall, or patched water damage?",
        "Is the floor level enough for new cabinets and a stone countertop?",
        "Is your home in a historic district? Exterior changes like new window sashes need a Historic Area Work Permit.",
      ],
    },
    rules: {
      heading: "Rules that can affect the project",
      items: [
        "In a county historic district, replacing window sashes needs a Historic Area Work Permit.",
        "In nearby incorporated towns such as the Town of Chevy Chase, exterior work needs a town permit in addition to the county's.",
      ],
      sources: [HAWP, { label: "Town of Chevy Chase: building permits", url: "https://townofchevychase.org/363/Building-Permit" }],
    },
    options: { heading: "Three ways to approach it", items: KITCHEN_OPTIONS },
  },
  {
    town: "bethesda",
    service: "bathroom-remodeling",
    title: "Bathroom Remodeling in Bethesda, MD",
    description:
      "Bathroom remodeling for Bethesda's older homes: tile, showers, vanities and water-damage repair. Quoted before we start. Call for a quote.",
    h1: "Bathroom remodeling in Bethesda",
    intro:
      "With 17% of Bethesda homes built before 1950 and most of the rest before 1980, many bathrooms here have original tile, small footprints and walls that have seen decades of steam.",
    why: {
      heading: "Older Bethesda bathrooms, and what that means",
      paragraphs: [
        "In an older bathroom, old tile may have been covered over by later owners. A lasting remodel takes the walls back to a solid base before new tile goes in.",
        "Water stains on the ceiling below a bathroom are common in older homes. They should be traced and fixed before the ceiling is patched and painted.",
      ],
    },
    check: {
      heading: "What to look at first",
      items: [
        "Loose or hollow-sounding tile near the tub or shower",
        "Stains or soft drywall on the ceiling below the bathroom",
        "A vanity sized to the room, not just the largest one that fits",
        "Whether you want a tub, a walk-in shower, or both",
      ],
    },
    rules: {
      heading: "Planning notes",
      items: [
        "Homes built before 1978 are more likely to have lead-based paint, so disturbing old painted surfaces calls for lead-safe practices.",
        "In a county historic district, replacing a bathroom window's sashes needs a Historic Area Work Permit.",
      ],
      sources: [HAWP, { label: "EPA: protect your family from sources of lead", url: "https://www.epa.gov/lead/protect-your-family-sources-lead" }],
    },
    options: { heading: "Three levels of bathroom work", items: BATH_OPTIONS },
  },
  // ------------------------------------------------------------- Potomac
  {
    town: "potomac",
    service: "kitchen-remodeling",
    title: "Kitchen Remodeling in Potomac, MD",
    description:
      "Kitchen remodeling for Potomac's larger single-family homes: cabinets, countertops, backsplash, flooring and paint. Call for a quote.",
    h1: "Kitchen remodeling in Potomac",
    intro:
      "Potomac is mostly large single-family homes: 71% are detached and 85% are owner-occupied, and most were built between the 1950s and the 1980s. In larger single-family homes, kitchens are often bigger too, with more cabinets and longer counter runs.",
    why: {
      heading: "Planning a larger kitchen",
      paragraphs: [
        "In a large kitchen, small choices multiply: cabinet style across dozens of boxes, how countertop seams fall on long runs, and flooring that continues into the family room.",
        "In 1970s and 1980s kitchens, solid cabinet boxes can sometimes be refaced or painted instead of replaced, which keeps more of the budget for counters and floors.",
      ],
    },
    check: {
      heading: "Questions to settle early",
      items: [
        "Replace the cabinets, or reface or paint the existing boxes?",
        "Where will countertop seams fall on long runs?",
        "Does the new flooring continue into the rooms next door?",
        "Are you part of an HOA that limits work hours or dumpster placement?",
      ],
    },
    rules: {
      heading: "HOA notes",
      items: [
        "In planned communities, check the rules on exterior changes such as a new range-hood vent through the wall, and on dumpsters in the driveway.",
      ],
    },
    options: { heading: "Three ways to approach it", items: KITCHEN_OPTIONS },
  },
  {
    town: "potomac",
    service: "deck-repair-and-installation",
    title: "Deck Repair & Installation in Potomac, MD",
    description:
      "Deck repair, rebuilding and new decks on Potomac's large lots, with septic, HOA and Montgomery County permit steps explained. Call for a quote.",
    h1: "Deck repair and new decks in Potomac",
    intro:
      "On Potomac's larger properties, a deck is often the main outdoor living space, and planning one involves things smaller lots never deal with, like septic systems and long setbacks.",
    why: {
      heading: "What makes Potomac decks different",
      paragraphs: [
        "County planning documents show parts of Potomac outside the public sewer area, on septic systems. A new or larger deck has to stay clear of the septic tank, drain field and reserve area shown on the property's site plan.",
        "Larger multi-level decks with roofs, screened porches or hot tubs fall outside the county's standard deck details and need a fuller permit review.",
      ],
    },
    check: {
      heading: "What to check on an older Potomac deck",
      items: [
        "Soft or flexing boards, and loose railings",
        "Rust on fasteners and at the ledger where the deck meets the house",
        "Footings at least 30 inches deep, the county's frost line",
        "Where the septic system is, before any new footing goes in",
      ],
    },
    rules: {
      heading: "Permits and approvals",
      items: [
        "Montgomery County requires a building permit for every deck, whatever its height.",
        "Standard county deck details cover simple single-level decks only: no roofs, screened porches or hot tubs.",
        "The county doesn't enforce HOA covenants, so HOA approval is a separate step.",
      ],
      sources: [DPS_DECKS],
    },
    options: { heading: "Restore, resurface or rebuild", items: DECK_OPTIONS },
  },
  // ------------------------------------------------------- North Potomac
  {
    town: "north-potomac",
    service: "deck-repair-and-installation",
    title: "Deck Repair & Installation in North Potomac, MD",
    description:
      "Deck repair and rebuilds for North Potomac's 1980s-90s homes. County permits apply even with a Gaithersburg mailing address. Call for a quote.",
    h1: "Deck repair and rebuilds in North Potomac",
    intro:
      "About two-thirds of North Potomac's homes were built between 1980 and 1999, many with a wood deck on the back. Many of those original decks are now roughly 27 to 46 years old, and they're reaching the end of their life at about the same time.",
    why: {
      heading: "Why so many North Potomac decks need work now",
      paragraphs: [
        "Pressure-treated decks from the 1980s and 1990s were built to the standards of their day. After decades of Maryland freeze-thaw winters, boards cup and split, railings loosen, and fasteners at the ledger rust.",
        "On an older deck, the key question is whether the framing and footings are still sound.",
      ],
    },
    check: {
      heading: "A quick check of an original builder deck",
      items: [
        "Push on the railing posts: any movement is a warning sign",
        "Look under the deck at the ledger board and its fasteners",
        "Probe the posts near the ground for soft wood",
        "Check whether the stairs are pulling away from the frame",
      ],
    },
    rules: {
      heading: "Which rules apply",
      items: [
        "Even with a Gaithersburg or Rockville mailing address, North Potomac is county territory: permits come from Montgomery County.",
        "Every deck needs a county permit, whatever its height.",
        "Many subdivisions have HOAs; get their approval separately.",
      ],
      sources: [DPS_DECKS],
    },
    options: { heading: "Restore, resurface or rebuild", items: DECK_OPTIONS },
  },
  {
    town: "north-potomac",
    service: "bathroom-remodeling",
    title: "Bathroom Remodeling in North Potomac, MD",
    description:
      "Bathroom remodeling for North Potomac's 1980s-90s homes: original builder baths updated with new tile, showers and vanities. Call for a quote.",
    h1: "Bathroom remodeling in North Potomac",
    intro:
      "Most North Potomac homes went up between 1980 and 1999, so many bathrooms may still be the original builder baths.",
    why: {
      heading: "Updating a 1980s or 90s builder bathroom",
      paragraphs: [
        "If the layout works, keeping it and replacing the finishes is one option; another is reworking the space, such as turning an unused tub into a shower.",
        "A primary bath with a large unused garden tub is a common candidate for a walk-in shower.",
      ],
    },
    check: {
      heading: "Signs it's time",
      items: [
        "Cracked or dated tub surrounds and shower bases",
        "Grout that stays dark no matter how it's cleaned",
        "A garden tub nobody uses",
        "Water stains on the ceiling below",
      ],
    },
    rules: {
      heading: "Planning notes",
      items: ["A garden tub replaced by a shower changes how the room drains and is used, so plan the shower size around the existing space."],
    },
    options: { heading: "Three levels of bathroom work", items: BATH_OPTIONS },
  },
  // ------------------------------------------------------------ Rockville
  {
    town: "rockville",
    service: "fence-repair-and-installation-services",
    title: "Fence Repair & Installation in Rockville, MD",
    description:
      "Fence repair and new fences in Rockville, MD: City of Rockville permits, King Farm HOA letters and historic-district review explained.",
    h1: "Fence repair and installation in Rockville",
    intro:
      "Inside city limits, Rockville fences are permitted by the City of Rockville, not Montgomery County. Add HOA rules in communities like King Farm and historic review in the city's historic districts, and the order you do things in matters.",
    why: {
      heading: "Why Rockville fences are their own process",
      paragraphs: [
        "The City runs its own permit office. It has an Express Permit pilot that reviews eligible fences faster, applied for online on Tuesday mornings, but fences needing forestry, historic or public works review don't qualify.",
        "In King Farm, the HOA's approval letter has to be submitted with the city permit application, and the approved permit goes to community management before work starts.",
      ],
    },
    check: {
      heading: "Before you order fence materials",
      items: [
        "Are you inside Rockville city limits, or in the county with a Rockville address?",
        "Does your HOA need to approve the style, height and color first?",
        "Is your home in a city historic district?",
        "Are there drainage easements or a floodplain along the fence line?",
      ],
    },
    rules: {
      heading: "Rockville approvals",
      items: [
        "City of Rockville fence permit inside city limits",
        "King Farm: HOA approval letter submitted with the permit",
        "Historic districts: the Historic District Commission reviews fence installations; apply before work",
      ],
      sources: [
        { label: "City of Rockville: Express Permit Program", url: "https://www.rockvillemd.gov/?p=61757" },
        { label: "King Farm: building permits", url: "https://kingfarm.org/building-permits-home-improvement/" },
        { label: "City of Rockville: historic alterations", url: "https://www.rockvillemd.gov/services/make-alterations-to-a-historic-property/" },
      ],
    },
    options: { heading: "Repair or replace", items: FENCE_OPTIONS },
  },
  {
    town: "rockville",
    service: "tile-and-wood-floor-services",
    title: "Flooring Installation in Rockville, MD",
    description:
      "Tile, hardwood and vinyl plank flooring for Rockville homes, from post-war Twinbrook to King Farm townhouses. Call for a quote.",
    h1: "Flooring in Rockville homes",
    intro:
      "Rockville's homes range from post-war houses to recent planned communities, and floors show it. Post-war homes in Twinbrook may have original hardwood under carpet, while newer homes in King Farm and Fallsgrove have builder floors now ready for replacement.",
    why: {
      heading: "Two very different starting points",
      paragraphs: [
        "In older Rockville homes, pulling up carpet sometimes reveals hardwood worth saving. Damaged boards can be replaced so the patch matches the rest of the floor.",
        "In townhouses and condos, sound and moisture matter: vinyl plank over the right underlayment handles basements and busy rooms well.",
      ],
    },
    check: {
      heading: "Questions before choosing a floor",
      items: [
        "What's under the carpet now?",
        "Is the room below grade, like a basement?",
        "Does a condo or townhouse association require a sound underlayment?",
        "Will the new floor meet tile or another floor at a doorway?",
      ],
    },
    rules: {
      heading: "Condos and townhouses",
      items: [
        "Nearly half of Rockville's homes (45%) are in buildings with two or more units.",
        "Condo and townhouse associations often set flooring rules, such as a sound-reducing underlayment. Check before you order flooring.",
      ],
    },
    options: { heading: "Common floor choices", items: FLOOR_OPTIONS },
  },
  // ------------------------------------------------------- Silver Spring
  {
    town: "silver-spring",
    service: "framing-drywall-repair-and-installation",
    title: "Drywall & Plaster Repair in Silver Spring, MD",
    description:
      "Plaster and drywall repair for Silver Spring's older homes: cracks, holes, water damage and new walls. A quarter of homes predate 1950.",
    h1: "Drywall and plaster repair in Silver Spring",
    intro:
      "About a quarter of Silver Spring's homes were built before 1950, the highest share of any town we serve. Many still have plaster walls, which need a different repair than modern drywall.",
    why: {
      heading: "Plaster or drywall: what your walls are made of",
      paragraphs: [
        "Plaster is harder and thicker than drywall. Small cracks and holes can be repaired in the plaster itself. Larger damaged sections can be cut out and replaced with drywall shimmed flush with the surrounding wall.",
        "Newer homes and the many apartment and condo buildings in Silver Spring have drywall, which is patched, taped and finished in the usual way.",
      ],
    },
    check: {
      heading: "What to note before calling",
      items: [
        "Is the wall plaster (hard, cold to the touch) or drywall?",
        "Is the damage from a leak? If so, has the leak been fixed?",
        "How large is the damaged area?",
        "Is the house older than 1978? Old paint layers may contain lead.",
      ],
    },
    rules: {
      heading: "Planning notes",
      items: [
        "If a leak caused the damage, fix it first. EPA advises drying water-damaged areas within 24 to 48 hours to prevent mold.",
        "Homes built before 1978 are more likely to have lead-based paint, so sanding or cutting old walls calls for lead-safe practices.",
      ],
      sources: [{ label: "EPA: a brief guide to mold, moisture and your home", url: "https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home" }, { label: "EPA: protect your family from sources of lead", url: "https://www.epa.gov/lead/protect-your-family-sources-lead" }],
    },
    options: { heading: "Repair options", items: DRYWALL_OPTIONS },
  },
  {
    town: "silver-spring",
    service: "house-painting-services",
    title: "Interior & Exterior Painting in Silver Spring, MD",
    description:
      "House painting in Silver Spring, MD, including older homes and historic districts where painting masonry needs approval. Call for a quote.",
    h1: "House painting in Silver Spring",
    intro:
      "Silver Spring has the highest share of pre-1950 homes of the towns we serve, and some sit in historic districts with their own rules. A good paint job here starts with prep and with knowing what's allowed.",
    why: {
      heading: "Painting older and historic homes",
      paragraphs: [
        "In Montgomery County historic districts, such as Capitol View Park and National Park Seminary, repainting non-masonry surfaces counts as ordinary maintenance. Painting masonry, or removing paint from it, needs a Historic Area Work Permit.",
        "On older exteriors, prep comes first: scraping loose paint, repairing rotted trim, caulking and priming bare wood.",
      ],
    },
    check: {
      heading: "Before the painter arrives",
      items: [
        "Is your home in a historic district?",
        "Is any brick or stone being painted for the first time?",
        "Is there rot in sills, trim or siding to repair first?",
        "Is the house older than 1978? Old paint may contain lead.",
      ],
    },
    rules: {
      heading: "Historic-district rules",
      items: [
        "Repainting non-masonry surfaces the same way: maintenance, no review",
        "Painting or removing paint from masonry: Historic Area Work Permit required",
      ],
      sources: [HAWP],
    },
    options: { heading: "What we paint", items: PAINT_OPTIONS },
  },
  // -------------------------------------------------------------- Wheaton
  {
    town: "wheaton",
    service: "tile-and-wood-floor-services",
    title: "Flooring in Wheaton, MD: Tile, Wood & Vinyl",
    description:
      "Flooring for Wheaton's post-war homes, where the median house dates from 1960: hardwood repair, vinyl plank and tile. Call for a quote.",
    h1: "Flooring for Wheaton's 1950s homes",
    intro:
      "Wheaton's median home was built in 1960, and post-war houses here include Cape Cods, ranches and split-levels. Many have original hardwood, some under decades of carpet, and split-levels add a stair run at every level change.",
    why: {
      heading: "What 1950s floors usually need",
      paragraphs: [
        "Original hardwood in older ranches and Capes can sometimes be kept: damaged boards are replaced to match the rest of the floor.",
        "Split-levels have short stair runs between levels. Carrying one floor through all of them, stair treads included, makes a smaller house feel connected.",
      ],
    },
    check: {
      heading: "Before choosing new floors",
      items: [
        "Lift a corner of the carpet: is there hardwood underneath?",
        "How many half-level stair runs does the house have?",
        "Is the lowest level partly below grade, where moisture matters?",
        "Where will new floors meet existing tile?",
      ],
    },
    rules: {
      heading: "Planning notes",
      items: ["With 55% of Wheaton homes built between 1950 and 1979, check under the carpet before choosing a new floor: original hardwood may be worth keeping."],
    },
    options: { heading: "Common floor choices", items: FLOOR_OPTIONS },
  },
  {
    town: "wheaton",
    service: "bathroom-remodeling",
    title: "Bathroom Remodeling in Wheaton, MD",
    description:
      "Bathroom remodeling for Wheaton's small post-war bathrooms: new tile, tub surrounds, vanities and water-damage repair. Call for a quote.",
    h1: "Bathroom remodeling in Wheaton",
    intro:
      "Many of Wheaton's post-war homes are modest in size, and so are their bathrooms. A small bathroom with a tub and older wall tile leaves little room to spare, so every inch of the plan counts.",
    why: {
      heading: "Making a small bathroom work",
      paragraphs: [
        "In a small hall bath, the vanity, mirror and storage choices change how the room feels more than any finish. A properly sized vanity and a recessed niche in the shower often do more than a bigger fixture.",
        "If it's the only bathroom with a tub, think twice before removing it. In a 2024 National Association of Home Builders survey, 78% of buyers rated having both a shower and a tub in the primary bath as essential or desirable.",
      ],
    },
    check: {
      heading: "What to look at",
      items: [
        "Cracked or loose tile around the tub",
        "Soft drywall or peeling paint near the window or tub",
        "Whether to keep the tub or switch to a shower",
        "Storage: a vanity, a niche, or a medicine cabinet",
      ],
    },
    rules: {
      heading: "Planning notes",
      items: ["Homes built before 1978 are more likely to have lead-based paint, so disturbing old painted surfaces calls for lead-safe practices."],
      sources: [
        { label: "NAHB Eye on Housing: what home buyers want in bathrooms (2024)", url: "https://eyeonhousing.org/2024/09/home-buyers-are-looking-for-amenity-loaded-kitchens-and-bathrooms/" },
        { label: "EPA: protect your family from sources of lead", url: "https://www.epa.gov/lead/protect-your-family-sources-lead" },
      ],
    },
    options: { heading: "Three levels of bathroom work", items: BATH_OPTIONS },
  },
  // --------------------------------------------------------- Gaithersburg
  {
    town: "gaithersburg",
    service: "fence-repair-and-installation-services",
    title: "Fence Repair & Installation in Gaithersburg, MD",
    description:
      "Fences in Gaithersburg, MD: City permits, Montgomery Village Foundation approvals and Kentlands guidelines, plus repair and new installs.",
    h1: "Fence repair and installation in Gaithersburg",
    intro:
      "In Gaithersburg, who approves a fence depends on where you live. Inside city limits the City issues the permit; in Montgomery Village the Foundation reviews it under county rules; and planned communities like Kentlands add their own design rules.",
    why: {
      heading: "Three approval paths",
      paragraphs: [
        "According to the city's fence permit page, Gaithersburg requires a permit for all new fences, additions and changes. Fences generally top out at 6 feet, may be limited to 3 or 4 feet in front yards, and must follow your community's guidelines. Get HOA approval before applying.",
        "Montgomery Village is an unincorporated community, so county rules apply, plus a Montgomery Village Foundation application for new or replacement fences and even re-staining. Fences there sit 1 to 6 inches inside the property line.",
      ],
    },
    check: {
      heading: "Before you choose a fence",
      items: [
        "City, Montgomery Village or another community: which applies to you?",
        "What height, style and color do your community's guidelines allow?",
        "Is it a front-yard fence, with a lower height limit?",
        "Is your home in one of the historic districts listed on the city's historic preservation page?",
      ],
    },
    rules: {
      heading: "Gaithersburg approvals",
      items: [
        "City of Gaithersburg fence permit inside city limits",
        "Montgomery Village Foundation approval, including for re-staining",
        "Historic Area Work Permit in the city's historic districts",
      ],
      sources: [
        { label: "City of Gaithersburg: fence permits", url: "https://www.gaithersburgmd.gov/services/permitting-inspections/residential-permits/fence-permits" },
        { label: "Montgomery Village: fences", url: "https://montgomeryvillage.com/press-room/village-news/what-to-know-before-you-build-or-stain-a-fence" },
      ],
    },
    options: { heading: "Repair or replace", items: FENCE_OPTIONS },
  },
  {
    town: "gaithersburg",
    service: "house-painting-services",
    title: "House Painting in Gaithersburg, MD",
    description:
      "Interior and exterior painting in Gaithersburg, MD, including HOA color approvals in Kentlands, Lakelands and Montgomery Village.",
    h1: "House painting in Gaithersburg",
    intro:
      "About half of Gaithersburg's homes are in multi-unit buildings and nearly three in ten are townhouses, many in planned communities with color rules. In planned communities, exterior painting usually starts with an approval.",
    why: {
      heading: "Color rules in planned communities",
      paragraphs: [
        "In Montgomery Village, each community has its own style and color criteria, and even re-staining a fence needs an application. Kentlands and Lakelands follow their own design guidelines.",
        "Inside the home, townhouses built in the 1980s and 1990s often need patching, ceiling repair and a full repaint after decades of the original builder paint.",
      ],
    },
    check: {
      heading: "Before an exterior repaint",
      items: [
        "Is the new color on your community's approved list?",
        "Does the application need color samples or photos?",
        "Is there rot in trim, sills or siding to repair first?",
        "Are you in one of the city's historic districts?",
      ],
    },
    rules: {
      heading: "Approvals",
      items: [
        "Community design review for exterior color changes",
        "Historic Area Work Permit for exterior changes in the city's historic districts",
      ],
      sources: [{ label: "City of Gaithersburg: historic preservation", url: "https://www.gaithersburgmd.gov/services/planning-services/historic-preservation" }],
    },
    options: { heading: "What we paint", items: PAINT_OPTIONS },
  },
  // ----------------------------------------------------------- Germantown
  {
    town: "germantown",
    service: "deck-repair-and-installation",
    title: "Townhouse Deck Repair in Germantown, MD",
    description:
      "Deck repair and replacement for Germantown townhouses and homes: village HOA approval, county permits and 30-inch footings. Call for a quote.",
    h1: "Deck repair and replacement in Germantown",
    intro:
      "About four in ten Germantown homes are townhouses, most built in the 1980s and 1990s, and many have a rear deck. A deck built with the house is now roughly 27 to 46 years old. Townhouse decks come with tight lot lines, neighbors on both sides and village HOA rules.",
    why: {
      heading: "Townhouse decks are their own job",
      paragraphs: [
        "On a townhouse, the deck usually spans most of the narrow backyard and sits close to the property lines. Matching the neighbors' style is often an HOA requirement.",
        "Simple single-level decks with no roof or hot tub can use Montgomery County's standard deck details, which keeps the permit straightforward.",
      ],
    },
    check: {
      heading: "What to check on a 30-year-old townhouse deck",
      items: [
        "Railing posts that move when pushed",
        "Rust at the ledger where the deck attaches to the house",
        "Footings at least 30 inches deep",
        "What your village HOA allows for materials and color",
      ],
    },
    rules: {
      heading: "Permits and approvals",
      items: [
        "HOA approval first, if your village has an association",
        "Montgomery County permit for every deck",
        "Footings to the county's 30-inch frost line",
      ],
      sources: [DPS_DECKS],
    },
    options: { heading: "Restore, resurface or rebuild", items: DECK_OPTIONS },
  },
  {
    town: "germantown",
    service: "tile-and-wood-floor-services",
    title: "Flooring Installation in Germantown, MD",
    description:
      "Vinyl plank, tile and wood floors for Germantown townhouses and homes, including stairs and basements. Call for a quote.",
    h1: "Flooring for Germantown townhouses and homes",
    intro:
      "Most Germantown homes were built between 1980 and 1999, and many townhouses still have their original carpet and builder tile. A multi-level townhouse makes a floor project different from a single-level home.",
    why: {
      heading: "Flooring a three-level townhouse",
      paragraphs: [
        "A townhouse can have three levels, a basement level, a main level and a bedroom level, connected by stairs. Replacing carpet usually means deciding how to handle the stairs: new treads, or a matching stair nose with the new floor.",
        "Basement levels are partly below grade. Solid hardwood isn't recommended there; vinyl plank or engineered wood, installed with the maker's moisture test and underlayment, is the usual choice.",
      ],
    },
    check: {
      heading: "Before you choose",
      items: [
        "Which levels are you redoing: one, two or all three?",
        "Stairs: new treads, or carpet left on the stairs?",
        "Is the basement level dry, or has it had water?",
        "Does your HOA or condo regime require sound underlayment?",
      ],
    },
    rules: {
      heading: "HOA and condo notes",
      items: [
        "Some townhouse communities and condo regimes require a sound-reducing underlayment. Check your association's rules before ordering flooring.",
        "Below grade, flooring maker Bruce says solid hardwood isn't recommended; engineered wood and vinyl plank are options.",
      ],
      sources: [{ label: "Bruce: hardwood flooring FAQs", url: "https://www.bruce.com/en-us/support/hardwood-flooring-faqs.html" }],
    },
    options: { heading: "Common floor choices", items: FLOOR_OPTIONS },
  },
  // ---------------------------------------------------------------- Olney
  {
    town: "olney",
    service: "deck-repair-and-installation",
    title: "Deck Repair & Installation in Olney, MD",
    description:
      "Deck repair and rebuilds for Olney's 1980s-90s homes, where many original decks are now 30+ years old. County permits. Call for a quote.",
    h1: "Deck repair and rebuilds in Olney",
    intro:
      "Most Olney homes were built between 1980 and 1999, and 89% are owner-occupied. Many homes from that era were built with wood decks, now roughly 27 to 46 years old.",
    why: {
      heading: "When an older deck needs structural work",
      paragraphs: [
        "Stain protects sound wood. It can't fix boards that flex, railings that move, or a ledger that's pulling away from the house. Those are signs the deck needs structural work.",
        "Rebuilding is a chance to bring footings to the county's 30-inch frost depth and to change the layout or size.",
      ],
    },
    check: {
      heading: "Before you rebuild or enlarge",
      items: [
        "Same footprint, or a larger deck? A bigger deck changes the footings and the permit drawings.",
        "Will the new deck stay single-level with no roof or hot tub? Then the county's standard deck details may apply.",
        "Is your home in Lake Hallowell or another community with HOA review?",
        "Composite or wood? Composite boards need the right joist spacing underneath.",
      ],
    },
    rules: {
      heading: "Permits and approvals",
      items: [
        "Olney is unincorporated: Montgomery County issues the permit, and every deck needs one",
        "HOA communities such as Lake Hallowell have their own review",
        "Montgomery Planning lists historic districts in nearby Brookeville and Sandy Spring, which have extra review",
      ],
      sources: [DPS_DECKS, HAWP],
    },
    options: { heading: "Restore, resurface or rebuild", items: DECK_OPTIONS },
  },
  {
    town: "olney",
    service: "kitchen-remodeling",
    title: "Kitchen Remodeling in Olney, MD",
    description:
      "Kitchen remodeling for Olney's 1980s-90s homes: new counters, cabinets, backsplash and floors for original builder kitchens. Call for a quote.",
    h1: "Kitchen remodeling in Olney",
    intro:
      "Most Olney homes were built between 1980 and 1999, and many kitchens still have their original builder cabinets and laminate counters.",
    why: {
      heading: "Updating a builder kitchen from the 80s or 90s",
      paragraphs: [
        "Builder kitchens from this era often have a workable layout but dated finishes. Keeping the footprint and replacing the counters, backsplash, cabinet fronts and flooring is a common approach.",
        "Oak cabinets from the period can sometimes be painted or refaced instead of replaced.",
      ],
    },
    check: {
      heading: "Before you plan",
      items: [
        "Are the cabinet boxes solid enough to keep?",
        "Laminate, or a stone countertop that needs sturdier support?",
        "Will the new floor run into the family room?",
        "Any water damage under the sink or around the dishwasher?",
      ],
    },
    rules: {
      heading: "Planning notes",
      items: ["In HOA communities such as Lake Hallowell, check the rules on contractor parking and dumpsters before work starts."],
    },
    options: { heading: "Three ways to approach it", items: KITCHEN_OPTIONS },
  },
  // --------------------------------------------------------- College Park
  {
    town: "college-park",
    service: "house-painting-services",
    title: "House Painting in College Park, MD",
    description:
      "Interior and exterior painting in College Park, MD: Old Town historic rules, older homes and rentals between tenants. Call for a quote.",
    h1: "House painting in College Park",
    intro:
      "Old Town College Park was built mostly between 1889 and 1950, and two-thirds of College Park homes are rented. That means two very different painting jobs: careful work on older historic houses, and efficient repaints between tenants.",
    why: {
      heading: "Old Town and the rest of College Park",
      paragraphs: [
        "Old Town is a Prince George's County historic district, where exterior work needs a Historic Area Work Permit from the county's Historic Preservation Commission and follows the district's design guidelines.",
        "In rental homes, the common job is a full interior repaint with patching between leases.",
      ],
    },
    check: {
      heading: "Before painting",
      items: [
        "Is the house in the Old Town historic district?",
        "Exterior: is there rot in trim or siding to repair first?",
        "Is the house older than 1978? Old paint may contain lead.",
        "For rentals: when does the next tenant move in?",
      ],
    },
    rules: {
      heading: "Approvals",
      items: [
        "Old Town College Park: Historic Area Work Permit from the Prince George's County Historic Preservation Commission for exterior changes",
        "Building work needs both a Prince George's County permit and a City of College Park permit",
      ],
      sources: [
        { label: "Old Town College Park HD design guidelines", url: "https://pgplanning.org/wp-content/uploads/2023/10/Old-Town-College-Park-Historic-District-Design-Guidelines.pdf" },
      ],
    },
    options: { heading: "What we paint", items: PAINT_OPTIONS },
  },
  {
    town: "college-park",
    service: "framing-drywall-repair-and-installation",
    title: "Drywall Repair in College Park, MD",
    description:
      "Drywall and plaster repair in College Park, MD: holes, cracks and water damage in older homes and rentals. Call for a quote.",
    h1: "Drywall and plaster repair in College Park",
    intro:
      "College Park has historic homes built mostly between 1889 and 1950 in Old Town, and a large share of rentals everywhere else. Older homes often have plaster; rentals mostly need clean drywall patches between tenants.",
    why: {
      heading: "Two kinds of walls",
      paragraphs: [
        "Old Town's Foursquares, bungalows and Cape Cods often have plaster walls, which we repair rather than tear out wherever the plaster is still sound.",
        "In rentals, the usual list is door-handle holes, dents and water stains, patched, primed and painted so the wall is ready for the next tenant.",
      ],
    },
    check: {
      heading: "What to note",
      items: [
        "Plaster or drywall?",
        "Is a water stain from an old leak or an active one?",
        "How many rooms need patching?",
        "Is the house older than 1978? Old paint may contain lead.",
      ],
    },
    rules: {
      heading: "Planning notes",
      items: ["Between tenants, leave time in the schedule for primer and paint to dry before move-in."],
    },
    options: { heading: "Repair options", items: DRYWALL_OPTIONS },
  },
];

export function getTownService(town: string, service: string) {
  return TOWN_SERVICES.find((t) => t.town === town && t.service === service);
}
