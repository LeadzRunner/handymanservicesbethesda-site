// Town pages (/service-areas/[town]/). Each page is built around a DIFFERENT
// main question for that town, with its own section mix and order, so no two
// pages share a template with the name swapped (Google doorway/scaled-content
// policy). Facts: research/market-and-area.md + research/city-pages-research.md
// (Census ACS 2020-2024 via Census Reporter; county/city official pages).
// Never claim a specific job in a town (we don't know where photos were taken).

export type Source = { label: string; url: string };

export type TownSection =
  | { kind: "text"; heading: string; paragraphs: string[]; sources?: Source[] }
  | { kind: "list"; heading: string; intro?: string; items: string[]; sources?: Source[] }
  | { kind: "steps"; heading: string; intro?: string; steps: { title: string; body: string }[]; sources?: Source[] }
  | { kind: "compare"; heading: string; intro?: string; rows: { label: string; value: string }[]; sources?: Source[] }
  | { kind: "qa"; heading: string; items: { q: string; a: string }[]; sources?: Source[] };

export type Town = {
  slug: string;
  name: string;
  title: string; // <= ~60 chars
  description: string; // <= ~155 chars
  eyebrow: string;
  h1: string;
  intro: string;
  stats: { value: string; label: string }[];
  neighborhoods: string[];
  sections: TownSection[];
  services: [string, string]; // best-fit service slugs (town+service pages)
  nearby: string[];
};

const ACS: Source = { label: "U.S. Census Bureau, ACS 2020-2024 (Census Reporter)", url: "https://censusreporter.org/" };
const DPS_DECKS: Source = {
  label: "Montgomery County DPS: residential decks",
  url: "https://www.montgomerycountymd.gov/department-permitting-services/all-permits/residential-permits/residential-decks-permit-process",
};
const DPS_FENCES: Source = {
  label: "Montgomery County DPS: residential fences",
  url: "https://www.montgomerycountymd.gov/department-permitting-services/all-permits/residential-permits/residential-fence-permit-process",
};
const HAWP: Source = {
  label: "Montgomery Planning: Historic Area Work Permits",
  url: "https://montgomeryplanning.org/planning/historic/historic-area-work-permits/",
};

export const TOWNS: Town[] = [
  {
    slug: "bethesda",
    name: "Bethesda",
    title: "Home Remodeling & Repairs in Bethesda, MD",
    description:
      "Kitchen and bath remodeling, painting, drywall and more for Bethesda homes, from pre-1950 houses to 1970s colonials. Office on Rockledge Drive.",
    eyebrow: "Our home base",
    h1: "Remodeling and repairs for Bethesda homes",
    intro:
      "Our office is on Rockledge Drive, so Bethesda is home turf. Housing here spans generations: 17% of homes were built before 1950, the largest share (45%) between 1950 and 1979, and one mid-century modern neighborhood became a county historic district in 2022. Before you start a project, it helps to know which rules apply to your street.",
    stats: [
      { value: "1970", label: "Median year homes were built" },
      { value: "17%", label: "Homes built before 1950" },
      { value: "53%", label: "Single-family detached" },
    ],
    neighborhoods: ["Edgemoor", "Battery Park", "Drummond", "Bradley Hills"],
    sections: [
      {
        kind: "compare",
        heading: "Which office approves your exterior project?",
        intro: "Bethesda is not one town government. Depending on your street, a deck or fence can need one approval or several.",
        rows: [
          { label: "Most of Bethesda", value: "Montgomery County Department of Permitting Services (DPS). Every deck needs a permit, whatever its height." },
          { label: "Town of Chevy Chase", value: "A town permit for walls, decks, fences and front-yard hedges, issued only after the county permit." },
          { label: "Glen Echo", value: "A town permit for exterior projects after the county permit." },
          { label: "County historic districts", value: "A Historic Area Work Permit (HAWP) for major exterior changes, in addition to the DPS permit." },
        ],
        sources: [
          DPS_DECKS,
          { label: "Town of Chevy Chase: building permits", url: "https://townofchevychase.org/363/Building-Permit" },
          { label: "Town of Glen Echo: permits", url: "https://glenecho.gov/services/permits-forms/" },
        ],
      },
      {
        kind: "text",
        heading: "Historic districts inside Bethesda",
        paragraphs: [
          "Bethesda has several county historic districts. Potomac Overlook, a mid-century modern neighborhood approved as a historic district by the County Council in 2022, needs Historic Preservation Commission review for major exterior changes. Montgomery Planning documents also describe Greenwich Forest and Hawkins Lane as historic districts with their own guidelines.",
          "Repainting non-masonry surfaces in the same way counts as ordinary maintenance. Painting masonry, replacing window sashes and building additions need a Historic Area Work Permit first.",
        ],
        sources: [HAWP, { label: "Montgomery Planning: Potomac Overlook Historic District", url: "https://montgomeryplanning.org/?p=24178" }],
      },
      {
        kind: "list",
        heading: "Common projects in homes of this age",
        intro: "With the largest share of homes built between 1950 and 1979, and 17% older still, these projects often come up in houses of this age:",
        items: [
          "Kitchens with original layouts, ready for new cabinets and counters",
          "Hall and primary bathrooms with tile that was covered over years ago",
          "Plaster cracks and water stains on ceilings before repainting",
          "Hardwood floors with damaged boards that can be replaced to match",
        ],
      },
    ],
    services: ["kitchen-remodeling", "bathroom-remodeling"],
    nearby: ["potomac", "rockville", "silver-spring"],
  },
  {
    slug: "potomac",
    name: "Potomac",
    title: "Remodeling, Decks & Repairs in Potomac, MD",
    description:
      "Kitchen remodeling, decks, fences and repairs for Potomac's larger homes and lots, including septic-lot and HOA considerations. Call for a quote.",
    eyebrow: "Large lots, semi-rural plan",
    h1: "Home projects on Potomac's larger lots",
    intro:
      "Potomac is mostly single-family homes on big lots: 71% of homes are detached and 85% are owner-occupied. The county's plan for the area calls it semi-rural, with the environment as the main planning priority.",
    stats: [
      { value: "71%", label: "Single-family detached" },
      { value: "85%", label: "Owner-occupied" },
      { value: "57%", label: "Built 1950-1979" },
    ],
    neighborhoods: ["Avenel", "Potomac Village"],
    sections: [
      {
        kind: "list",
        heading: "Before you plan a deck or fence on a large Potomac lot",
        items: [
          "Septic: county planning documents show parts of Potomac outside the public sewer area, on septic systems. A deck or fence plan has to keep clear of the tank, the drain field and the reserve area.",
          "Long fence runs: on big lots a fence can run hundreds of feet. Posts set below the frost line keep long runs straight through freeze-thaw winters.",
          "Deer fencing: Montgomery County limits where deer fences can go on corner lots in residential zones.",
          "Permits: decks of any height need a Montgomery County permit. Fences generally top out at 6 feet 6 inches.",
        ],
        sources: [
          { label: "Montgomery Planning: Potomac Subregion", url: "https://montgomeryplanning.org/planning/communities/west-county/potomac-subregion/" },
          DPS_DECKS,
          DPS_FENCES,
        ],
      },
      {
        kind: "text",
        heading: "HOA modification committees",
        paragraphs: [
          "Several Potomac communities have their own exterior review. In Avenel, for example, a 2006 county dispute decision describes exterior changes going through a Modifications Committee under the community's declaration. If you live in a planned community, get its approval before ordering materials. The county does not enforce HOA covenants, so its permit does not replace HOA approval.",
        ],
        sources: [DPS_DECKS],
      },
      {
        kind: "list",
        heading: "Projects that suit Potomac's larger homes",
        items: [
          "Kitchen remodels in 1960s-1980s colonials and custom homes",
          "Deck rebuilds and restaining on large rear decks",
          "Exterior painting and trim repair",
          "Long wood fence repairs and replacements",
        ],
      },
    ],
    services: ["kitchen-remodeling", "deck-repair-and-installation"],
    nearby: ["bethesda", "north-potomac", "rockville"],
  },
  {
    slug: "north-potomac",
    name: "North Potomac",
    title: "Decks, Bathrooms & Repairs in North Potomac, MD",
    description:
      "Deck, bathroom and home repair work for North Potomac's 1980s-90s subdivisions. A 'Gaithersburg' mailing address here still means county permits.",
    eyebrow: "1980s-90s subdivisions",
    h1: "Home repairs for North Potomac's 1980s and 90s homes",
    intro:
      "Most of North Potomac was built in one wave: about two-thirds of its homes went up between 1980 and 1999. That means many houses reach the same age at the same time, and the original decks, bathrooms and floors are now roughly 27 to 46 years old.",
    stats: [
      { value: "1988", label: "Median year homes were built" },
      { value: "67%", label: "Built 1980-1999" },
      { value: "83%", label: "Owner-occupied" },
    ],
    neighborhoods: ["DuFief", "Potomac Crossing", "Stonebridge", "Flints Grove"],
    sections: [
      {
        kind: "qa",
        heading: "Your mail says Gaithersburg. Which rules apply?",
        items: [
          {
            q: "My address says Gaithersburg or Rockville. Do I need a city permit?",
            a: "Usually not. North Potomac is an unincorporated community outside both cities' limits, so decks and fences here go through Montgomery County's Department of Permitting Services, even when the mailing address names Gaithersburg or Rockville.",
          },
          {
            q: "Does a low deck need a permit?",
            a: "Yes. Montgomery County requires a building permit for all decks regardless of their height above grade.",
          },
          {
            q: "Does the county permit cover my HOA?",
            a: "No. The county does not enforce covenants or deed restrictions, so HOA communities need their own approval as well.",
          },
        ],
        sources: [DPS_DECKS],
      },
      {
        kind: "list",
        heading: "What a 30-year-old house might need",
        items: [
          "Original builder decks: loose railings, soft boards and worn stairs",
          "First-generation bathrooms ready for new tile, vanities and shower doors",
          "Carpet and early laminate floors ready for vinyl plank",
          "Exterior trim and paint that need prep before repainting",
        ],
      },
    ],
    services: ["deck-repair-and-installation", "bathroom-remodeling"],
    nearby: ["potomac", "gaithersburg", "germantown"],
  },
  {
    slug: "rockville",
    name: "Rockville",
    title: "Fences, Floors & Home Repairs in Rockville, MD",
    description:
      "Fence, flooring and home repair work in Rockville, MD. The City of Rockville runs its own permit office, separate from Montgomery County.",
    eyebrow: "City permits, not county",
    h1: "Home projects in Rockville: what's different here",
    intro:
      "Rockville is its own city, and that changes how exterior projects get approved. Fences and decks inside city limits go through the City of Rockville, not Montgomery County. Neighborhoods range from post-war Twinbrook to planned communities like King Farm.",
    stats: [
      { value: "1979", label: "Median year homes were built" },
      { value: "47%", label: "Built 1950-1979" },
      { value: "53%", label: "Owner-occupied" },
    ],
    neighborhoods: ["King Farm", "Twinbrook", "Fallsgrove", "West Rockville", "East Rockville", "Hungerford", "Lincoln Park", "New Mark Commons", "Woodmont", "Wootton's Mill"],
    sections: [
      {
        kind: "steps",
        heading: "Getting a fence approved in Rockville",
        steps: [
          { title: "HOA first, if you have one", body: "In King Farm, the HOA's approval letter has to be submitted with the city permit application, and the approved permit goes to the community's management before work starts." },
          { title: "Check for historic review", body: "Inside a city historic district, the Historic District Commission reviews fence installations and changes to windows, doors, roofing and siding. Apply before any work." },
          { title: "Apply to the City", body: "The city's Express Permit pilot offers a faster review for eligible fences and sheds, applied for online on Tuesday mornings. Fences needing forestry, historic or public works review don't qualify." },
        ],
        sources: [
          { label: "King Farm: building permits & home improvement", url: "https://kingfarm.org/building-permits-home-improvement/" },
          { label: "City of Rockville: historic property alterations", url: "https://www.rockvillemd.gov/services/make-alterations-to-a-historic-property/" },
          { label: "City of Rockville: Express Permit Program", url: "https://www.rockvillemd.gov/?p=61757" },
        ],
      },
      {
        kind: "text",
        heading: "Paint colors in King Farm",
        paragraphs: [
          "King Farm requires a Design Review Application to change exterior colors; repainting in the same color does not. Fences and rear deck parts use the community's specified white and solid stains, and the HOA recommends letting new pressure-treated wood dry 90 to 120 days before painting it.",
        ],
        sources: [{ label: "King Farm: exterior paint colors", url: "https://kingfarm.org/exterior-paint-colors/" }],
      },
      {
        kind: "list",
        heading: "Rockville homes, by era",
        items: [
          "Twinbrook: post-war homes from the late 1940s and 1950s, some with original floors under carpet",
          "New Mark Commons: a 1960s-70s planned modernist community",
          "King Farm and Fallsgrove: newer planned communities with HOA design rules",
        ],
      },
    ],
    services: ["fence-repair-and-installation-services", "tile-and-wood-floor-services"],
    nearby: ["bethesda", "gaithersburg", "north-potomac"],
  },
  {
    slug: "silver-spring",
    name: "Silver Spring",
    title: "Drywall, Plaster & Painting in Silver Spring, MD",
    description:
      "Plaster and drywall repair, painting and home repairs for Silver Spring's older homes. A quarter were built before 1950. Call for a quote.",
    eyebrow: "A quarter built before 1950",
    h1: "Repairs for Silver Spring's older homes",
    intro:
      "Silver Spring has the highest share of pre-1950 homes of the towns we serve: about a quarter were built before 1950, and the median home dates from 1964. Older walls, older paint and historic-district rules all shape how a repair should be done here.",
    stats: [
      { value: "25%", label: "Homes built before 1950" },
      { value: "1964", label: "Median year homes were built" },
      { value: "65%", label: "In buildings with 2+ units" },
    ],
    neighborhoods: ["Woodside", "Woodside Park", "East Silver Spring", "Long Branch", "Indian Spring", "Franklin Knolls", "Woodmoor", "Forest Glen"],
    sections: [
      {
        kind: "text",
        heading: "Plaster walls and how we repair them",
        paragraphs: [
          "Many homes built before 1950 still have plaster walls. Hairline cracks and small holes can be repaired in the plaster itself. Where a section is damaged, it can be replaced with drywall set flush with the original surface, then primed so the repair doesn't show through the paint.",
          "Homes built before 1978 are more likely to have lead-based paint, so sanding or cutting old painted surfaces calls for lead-safe practices.",
        ],
        sources: [ACS, { label: "EPA: protect your family from sources of lead", url: "https://www.epa.gov/lead/protect-your-family-sources-lead" }],
      },
      {
        kind: "list",
        heading: "Is your house in a historic district?",
        intro: "Montgomery Planning lists several historic areas in Silver Spring where exterior work may need a Historic Area Work Permit first:",
        items: [
          "Capitol View Park Historic District",
          "National Park Seminary Historic District in Forest Glen",
          "Woodside, which has been under historic review since 1976 (its status was being reconsidered in 2026)",
        ],
        sources: [HAWP, { label: "Montgomery Planning: historic preservation map", url: "https://mcatlas.org/hp2/" }],
      },
      {
        kind: "text",
        heading: "Living in Takoma Park?",
        paragraphs: [
          "According to the City of Takoma Park, it asks for a letter from the city before Montgomery County will permit a fence or deck there. If your address is near the line, check which side you're on before planning outdoor work.",
        ],
      },
    ],
    services: ["framing-drywall-repair-and-installation", "house-painting-services"],
    nearby: ["wheaton", "bethesda", "college-park"],
  },
  {
    slug: "wheaton",
    name: "Wheaton",
    title: "Floors, Bathrooms & Repairs in Wheaton, MD",
    description:
      "Flooring, bathroom and home repair work for Wheaton's post-war homes, where the median house dates from 1960. Call for a quote.",
    eyebrow: "Median home built in 1960",
    h1: "Updating Wheaton's 1950s homes",
    intro:
      "Wheaton's median home was built in 1960, and more than half of its houses date from 1950 to 1979. Post-war houses here include Cape Cods, ranches and split-levels, so many projects are about updating a smaller house from that era.",
    stats: [
      { value: "1960", label: "Median year homes were built" },
      { value: "55%", label: "Built 1950-1979" },
      { value: "60%", label: "Single-family detached" },
    ],
    neighborhoods: ["Wheaton Hills", "Monterey Village", "Wheaton Crest", "Kemp Mill Estates"],
    sections: [
      {
        kind: "compare",
        heading: "Common post-war house types, and what they often need",
        rows: [
          { label: "Cape Cod", value: "Small upstairs rooms under sloped ceilings: drywall and ceiling repairs, fresh paint, and flooring that ties the two floors together." },
          { label: "Rancher", value: "One level and often original hardwood under carpet: board repair, or vinyl plank where floors are past saving." },
          { label: "Split-level", value: "Short stair runs between levels: matching flooring and stair treads across every half-level." },
        ],
      },
      {
        kind: "list",
        heading: "Small bathrooms, smart updates",
        items: [
          "Replacing original wall tile and the tub surround",
          "A vanity sized to the room instead of the largest one that fits",
          "Repairing water-damaged drywall around tubs and windows",
          "Fresh paint suited to a bathroom's humidity",
        ],
      },
      {
        kind: "text",
        heading: "Permits in Wheaton",
        paragraphs: [
          "Wheaton is unincorporated, so Montgomery County handles permits here. The county's Department of Permitting Services is right in Wheaton, on Reedie Drive. Decks of any height need a permit, and fences generally top out at 6 feet 6 inches.",
        ],
        sources: [DPS_DECKS, DPS_FENCES],
      },
    ],
    services: ["tile-and-wood-floor-services", "bathroom-remodeling"],
    nearby: ["silver-spring", "olney", "rockville"],
  },
  {
    slug: "gaithersburg",
    name: "Gaithersburg",
    title: "Fences, Painting & Repairs in Gaithersburg, MD",
    description:
      "Fence, painting and repair work in Gaithersburg, MD: City permits, Montgomery Village rules and Kentlands design guidelines explained.",
    eyebrow: "Three approval paths",
    h1: "Gaithersburg home projects: which rules apply to you?",
    intro:
      "A Gaithersburg mailing address can mean three different approval paths. Inside city limits, the City of Gaithersburg issues permits. Montgomery Village shares the mailing name but is an unincorporated community, so county rules apply there along with the Village's own architectural review. And planned communities like Kentlands add their own design rules.",
    stats: [
      { value: "1989", label: "Median year homes were built" },
      { value: "29%", label: "Townhouses" },
      { value: "52%", label: "In buildings with 2+ units" },
    ],
    neighborhoods: ["Kentlands", "Lakelands", "Quince Orchard", "Olde Towne", "Montgomery Village"],
    sections: [
      {
        kind: "compare",
        heading: "Who approves your fence?",
        rows: [
          { label: "City of Gaithersburg", value: "According to the city's fence permit page: a city permit for all new fences, additions and changes. Fences generally top out at 6 feet, may be limited to 3-4 feet in front yards, and must follow your community's guidelines." },
          { label: "Montgomery Village", value: "County rules, plus a Montgomery Village Foundation application for new or replacement fences and even for re-staining. Fences sit 1 to 6 inches inside the property line." },
          { label: "Kentlands & Lakelands", value: "Inside the city, with community design rules on top of the city permit." },
        ],
        sources: [
          { label: "City of Gaithersburg: fence permits", url: "https://www.gaithersburgmd.gov/services/permitting-inspections/residential-permits/fence-permits" },
          { label: "Montgomery Village: before you build or stain a fence", url: "https://montgomeryvillage.com/press-room/village-news/what-to-know-before-you-build-or-stain-a-fence" },
        ],
      },
      {
        kind: "text",
        heading: "Repainting in a planned community",
        paragraphs: [
          "In Montgomery Village, each community has its own style and color criteria, and re-staining a fence needs an application. In Kentlands, designed in the late 1980s as a traditional town, exterior changes follow the community's guidelines. Get the color approved before the painter buys the paint.",
          "The city's historic preservation page lists two historic districts, where exterior changes need a Historic Area Work Permit first.",
        ],
        sources: [{ label: "City of Gaithersburg: historic preservation", url: "https://www.gaithersburgmd.gov/services/planning-services/historic-preservation" }],
      },
    ],
    services: ["fence-repair-and-installation-services", "house-painting-services"],
    nearby: ["rockville", "germantown", "north-potomac"],
  },
  {
    slug: "germantown",
    name: "Germantown",
    title: "Decks, Floors & Repairs in Germantown, MD",
    description:
      "Deck and flooring work for Germantown's 1980s-90s townhouses and single-family homes, with HOA and county permit steps explained.",
    eyebrow: "Townhouse country",
    h1: "Germantown homes: decks, floors and townhouse projects",
    intro:
      "Germantown grew fast in the 1980s and 1990s; its master plan laid it out as a town center surrounded by villages. Today about four in ten homes are townhouses, more than in any other town we serve. Townhouse projects come with their own limits: shared walls, small yards and HOA rules.",
    stats: [
      { value: "41%", label: "Townhouses" },
      { value: "60%", label: "Built 1980-1999" },
      { value: "1990", label: "Median year homes were built" },
    ],
    neighborhoods: ["Gunners Lake", "Kingsview", "Churchill", "Middlebrook", "Clopper's Mill", "Neelsville"],
    sections: [
      {
        kind: "steps",
        heading: "Replacing a townhouse deck: the usual order",
        steps: [
          { title: "HOA approval", body: "Many of Germantown's villages have community associations. If yours does, get its sign-off on the design and materials first." },
          { title: "County permit", body: "Montgomery County requires a permit for every deck. Simple single-level decks with no roof or hot tub can use the county's standard deck details." },
          { title: "Footings", body: "Footings go at least 30 inches deep, the county's frost line." },
        ],
        sources: [DPS_DECKS],
      },
      {
        kind: "list",
        heading: "Floors in a 1990s townhouse",
        items: [
          "Original carpet on stairs and bedrooms, ready for vinyl plank or wood treads",
          "Basement levels, where solid hardwood isn't recommended and vinyl plank or engineered wood are options",
          "Kitchen and entry tile from the original build",
        ],
      },
    ],
    services: ["deck-repair-and-installation", "tile-and-wood-floor-services"],
    nearby: ["gaithersburg", "north-potomac", "olney"],
  },
  {
    slug: "olney",
    name: "Olney",
    title: "Decks, Kitchens & Repairs in Olney, MD",
    description:
      "Deck and kitchen projects for Olney's 1980s-90s owner-occupied homes and townhouse communities. Montgomery County permits. Call for a quote.",
    eyebrow: "89% owner-occupied",
    h1: "Olney homes: decks, kitchens and long-term upkeep",
    intro:
      "Olney was largely farmland until the 1960s, and most of its homes were built between 1980 and 1999. It also has the highest share of owner-occupied homes of any town we serve: 89%.",
    stats: [
      { value: "89%", label: "Owner-occupied" },
      { value: "53%", label: "Built 1980-1999" },
      { value: "67%", label: "Single-family detached" },
    ],
    neighborhoods: ["Lake Hallowell", "Arden Woods"],
    sections: [
      {
        kind: "list",
        heading: "Signs an older deck needs more than stain",
        items: [
          "Boards that feel soft or flex underfoot",
          "Railings or posts that move when you push them",
          "Rust on fasteners or at the ledger where the deck meets the house",
          "Stairs pulling away from the deck frame",
        ],
      },
      {
        kind: "text",
        heading: "Kitchens from the 1980s and 90s",
        paragraphs: [
          "Many Olney kitchens still have their original builder cabinets and counters. A remodel can be a full replacement or a refresh: new counters and backsplash, painted or refaced cabinets, and new flooring.",
        ],
      },
      {
        kind: "text",
        heading: "Permits and nearby historic towns",
        paragraphs: [
          "Olney is unincorporated, so Montgomery County handles deck and fence permits. Communities like Lake Hallowell, with about 200 single-family homes and 200 townhomes, also have HOA review. Montgomery Planning lists historic districts in nearby Brookeville and Sandy Spring, so check the rules if your property sits in one.",
        ],
        sources: [DPS_DECKS, HAWP],
      },
    ],
    services: ["deck-repair-and-installation", "kitchen-remodeling"],
    nearby: ["germantown", "wheaton", "rockville"],
  },
  {
    slug: "college-park",
    name: "College Park",
    title: "Painting, Drywall & Repairs in College Park, MD",
    description:
      "Painting and drywall repairs in College Park, MD, in Prince George's County: two permit offices, Old Town historic rules and older homes.",
    eyebrow: "Prince George's County",
    h1: "College Park repairs: a different county, different rules",
    intro:
      "College Park is the one town we serve outside Montgomery County. It sits in Prince George's County, so projects can need both a county permit and a City of College Park permit. Its housing is a mix of historic neighborhoods, student rentals and older single-family homes.",
    stats: [
      { value: "34%", label: "Owner-occupied" },
      { value: "1981", label: "Median year homes were built" },
      { value: "1889", label: "Old Town development began" },
    ],
    neighborhoods: ["Old Town", "Calvert Hills", "Hollywood", "Daniels Park", "Sunnyside", "Cherry Hill"],
    sections: [
      {
        kind: "compare",
        heading: "Two permit offices",
        rows: [
          { label: "Prince George's County DPIE", value: "The county building permit. According to the county, a fence on any corner lot needs a permit regardless of height." },
          { label: "City of College Park", value: "City code requires a city permit for construction the county permits." },
          { label: "Old Town historic district", value: "A county-designated district where exterior work needs a Historic Area Work Permit from the Prince George's Historic Preservation Commission." },
        ],
        sources: [
          { label: "Old Town College Park Historic District design guidelines", url: "https://pgplanning.org/wp-content/uploads/2023/10/Old-Town-College-Park-Historic-District-Design-Guidelines.pdf" },
        ],
      },
      {
        kind: "text",
        heading: "Old Town's houses",
        paragraphs: [
          "Old Town College Park was built mostly between 1889 and 1950. American Foursquares, Cape Cods and bungalows line its streets, along with fraternity and sorority houses. Older plaster walls and many layers of paint are common, and painting work here should start with careful prep.",
        ],
        sources: [{ label: "Maryland Historical Trust: Old Town College Park HD", url: "https://apps.mht.maryland.gov/nr/NRDetail.aspx?NRID=1617" }],
      },
      {
        kind: "list",
        heading: "For landlords between tenants",
        intro: "With most homes rented, a lot of College Park work happens between leases:",
        items: [
          "Patching holes and dents in drywall",
          "Repainting walls, ceilings and trim",
          "Repairing water damage around bathrooms and windows",
        ],
      },
    ],
    services: ["house-painting-services", "framing-drywall-repair-and-installation"],
    nearby: ["silver-spring", "wheaton", "bethesda"],
  },
];

export function getTown(slug: string) {
  return TOWNS.find((t) => t.slug === slug);
}
