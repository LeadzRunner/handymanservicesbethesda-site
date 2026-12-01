// Blog posts. Written from verified research (research/*.md); every legal or
// numeric fact has a source listed on the post. No invented first-person
// experience. Byline = business name. datePublished = real first publish date;
// change dateModified only when facts or advice materially change.
import type { Source } from "./towns";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: [string, string]; rows: [string, string][] }
  | { type: "callout"; text: string };

export type Post = {
  slug: string;
  title: string; // <= ~60 chars
  description: string; // <= ~155 chars
  h1: string;
  excerpt: string;
  datePublished: string;
  dateModified?: string;
  photo: string; // job photo file name in /photos/jobs/
  service: string; // related service slug
  towns: string[]; // related town slugs
  blocks: Block[];
  sources: Source[];
};

const DPS_DECKS: Source = {
  label: "Montgomery County DPS: residential decks",
  url: "https://www.montgomerycountymd.gov/department-permitting-services/all-permits/residential-permits/residential-decks-permit-process",
};
const DPS_FENCES: Source = {
  label: "Montgomery County DPS: residential fences",
  url: "https://www.montgomerycountymd.gov/department-permitting-services/all-permits/residential-permits/residential-fence-permit-process",
};

export const POSTS: Post[] = [
  {
    slug: "deck-permit-montgomery-county-md",
    title: "Do You Need a Deck Permit in Montgomery County, MD?",
    description:
      "Yes, for every deck. What Montgomery County requires, when Rockville, Gaithersburg or College Park rules apply instead, and why HOA approval is separate.",
    h1: "Do you need a permit for a deck in Montgomery County?",
    excerpt:
      "Yes: Montgomery County requires a building permit for every deck, whatever its height. Here's who issues it where you live, and what else to check.",
    datePublished: "2026-12-01",
    photo: "wood-deck-power-washed-stained",
    service: "deck-repair-and-installation",
    towns: ["germantown", "olney", "north-potomac", "potomac"],
    blocks: [
      {
        type: "p",
        text: "Yes. Montgomery County's Department of Permitting Services (DPS) requires a building permit for all decks, regardless of how high they sit above the ground. A low platform deck needs one just like a second-story deck does.",
      },
      { type: "h2", text: "Who issues the permit depends on where you live" },
      {
        type: "table",
        head: ["Where the house is", "Who issues the deck permit"],
        rows: [
          ["Unincorporated Montgomery County (Bethesda, Potomac, Silver Spring, Wheaton, Germantown, Olney, North Potomac, Montgomery Village)", "Montgomery County DPS"],
          ["Inside Rockville city limits", "City of Rockville (its rules differ from the county's)"],
          ["Inside Gaithersburg city limits", "City of Gaithersburg"],
          ["College Park", "Prince George's County DPIE, plus a City of College Park permit"],
          ["Town of Chevy Chase, Glen Echo and other incorporated towns", "The county permit, then a town permit as well"],
        ],
      },
      {
        type: "callout",
        text: "Your mailing address can mislead you. Much of North Potomac uses a Gaithersburg or Rockville address but is an unincorporated Census-designated place outside both cities, so the county issues the permit.",
      },
      { type: "h2", text: "What the county looks at" },
      {
        type: "ul",
        items: [
          "Footings: Montgomery County's frost line is 30 inches, and deck footings need to go at least that deep.",
          "Standard details: the county publishes standard deck details for simple decks. They cover single-span, single-level decks only, with no roofs, screened porches, hot tubs or other extra loads.",
          "Larger or more complex decks need a fuller review with drawings.",
        ],
      },
      { type: "h2", text: "The county permit doesn't cover your HOA" },
      {
        type: "p",
        text: "Montgomery County does not enforce covenants or deed restrictions. If your home is in an HOA community, its architectural review is a separate approval, and many communities want it before you apply for the permit.",
      },
      { type: "h2", text: "Repairs versus new decks" },
      {
        type: "p",
        text: "Whether a repair needs a permit depends on the work. If you plan to replace framing or footings, enlarge the deck or build a new one, check with the permit office before work starts.",
      },
    ],
    sources: [
      DPS_DECKS,
      { label: "Montgomery County DPS: residential construction design parameters", url: "https://www.montgomerycountymd.gov/DPS/Resources/Files/RCI/ResidentialConstructionDesignParameters.pdf" },
      { label: "Town of Chevy Chase: building permits", url: "https://townofchevychase.org/363/Building-Permit" },
    ],
  },
  {
    slug: "fence-rules-montgomery-county-rockville-gaithersburg",
    title: "Fence Rules: Montgomery County, Rockville, Gaithersburg",
    description:
      "Fence permits, height limits, corner lots and HOA rules in Montgomery County, Rockville, Gaithersburg and Montgomery Village, in one place.",
    h1: "Fence rules in Montgomery County, Rockville and Gaithersburg",
    excerpt:
      "Which office permits your fence, how tall it can be, what changes on a corner lot, and when re-staining needs approval.",
    datePublished: "2026-12-01",
    photo: "new-wood-privacy-fence-and-gate",
    service: "fence-repair-and-installation-services",
    towns: ["rockville", "gaithersburg", "potomac"],
    blocks: [
      {
        type: "p",
        text: "Most new fences in this area need a permit, but which office issues it depends on whether your home is in unincorporated Montgomery County, inside Rockville or Gaithersburg city limits, or in Montgomery Village. Here are the rules for each.",
      },
      { type: "h2", text: "Unincorporated Montgomery County" },
      {
        type: "ul",
        items: [
          "Fences generally top out at 6 feet 6 inches.",
          "Corner lots: within 15 feet of the intersection, fences are limited to 3 feet so drivers can see.",
          "No fences inside drainage or utility easements.",
          "A fence built on the property line needs a letter of approval from the neighbor.",
          "Replacing a fence with the same type, in the same place, at the same height is exempt, but only if the original fence was permitted.",
        ],
      },
      { type: "h2", text: "City of Rockville" },
      {
        type: "p",
        text: "Inside Rockville city limits, the City issues fence permits. Its Express Permit pilot offers a faster review for eligible fences and sheds, applied for online on Tuesday mornings. Fences that need forestry, historic or public works review, or that sit in drainage easements or floodplains, don't qualify. In the city's historic districts, the Historic District Commission reviews fence installations, so apply before any work.",
      },
      { type: "h2", text: "City of Gaithersburg" },
      {
        type: "p",
        text: "According to the city's fence permit page, Gaithersburg requires a permit for all new fences, additions and changes. Fences generally top out at 6 feet, front-yard fences may be limited to 3 or 4 feet, and every fence has to follow the community's architectural guidelines. Get your HOA's approval before applying.",
      },
      { type: "h2", text: "Montgomery Village" },
      {
        type: "p",
        text: "Montgomery Village often uses Gaithersburg addresses but is an unincorporated community, so county rules apply. On top of that, the Montgomery Village Foundation requires an application for new or replacement fences, and even for re-staining. Fences there sit 1 to 6 inches inside the property line, and each community has its own style and color rules.",
      },
      { type: "h2", text: "A quick checklist before you order materials" },
      {
        type: "ol",
        items: [
          "Confirm which office covers your address, county or city.",
          "Get HOA approval for style, height and color.",
          "Check for easements on your plat.",
          "On a property-line fence in the county, get your neighbor's letter.",
          "Apply for the permit, then build.",
        ],
      },
    ],
    sources: [
      DPS_FENCES,
      { label: "City of Rockville: Express Permit Program", url: "https://www.rockvillemd.gov/?p=61757" },
      { label: "City of Rockville: historic property alterations", url: "https://www.rockvillemd.gov/services/make-alterations-to-a-historic-property/" },
      { label: "City of Gaithersburg: fence permits", url: "https://www.gaithersburgmd.gov/services/permitting-inspections/residential-permits/fence-permits" },
      { label: "Montgomery Village: before you build or stain a fence", url: "https://montgomeryvillage.com/press-room/village-news/what-to-know-before-you-build-or-stain-a-fence" },
    ],
  },
  {
    slug: "renovating-in-an-hoa-community-montgomery-county",
    title: "Renovating in an HOA Community: What to Check First",
    description:
      "Decks, fences, paint and more in Montgomery County HOA communities: what usually needs approval, in what order, and how it fits with county permits.",
    h1: "Renovating in an HOA community: what to check first",
    excerpt:
      "In a planned community, the HOA's approval usually comes before the permit. Here's what typically needs review and how King Farm, Montgomery Village and others handle it.",
    datePublished: "2026-12-01",
    photo: "composite-deck-stairs-white-railings",
    service: "house-painting-services",
    towns: ["rockville", "gaithersburg", "germantown", "olney"],
    blocks: [
      {
        type: "p",
        text: "If your home is in a planned community, check your HOA's architectural rules before anything else. The county or city permit and the HOA approval are separate, and the county does not enforce HOA covenants, so a permit alone doesn't protect you from an HOA asking you to change or remove the work.",
      },
      { type: "h2", text: "What usually needs HOA approval" },
      {
        type: "ul",
        items: [
          "New or replacement fences, and in some communities, re-staining",
          "Decks, patios and anything that changes the back of the house",
          "Exterior color changes on siding, trim, doors and shutters",
          "Windows, doors and roofing that look different from the original",
        ],
      },
      {
        type: "p",
        text: "Check whether your community reviews interior work too. Even when it doesn't, it may have rules on work hours, dumpsters and deliveries.",
      },
      { type: "h2", text: "How three local communities handle it" },
      {
        type: "table",
        head: ["Community", "What their rules say"],
        rows: [
          ["King Farm (Rockville)", "Projects need the HOA's approval letter with the city permit application. Changing exterior colors needs a Design Review Application; repainting in the same color doesn't."],
          ["Montgomery Village", "New or replacement fences, and re-staining, need a Montgomery Village Foundation application. Each community has its own style and color criteria."],
          ["Avenel (Potomac)", "A 2006 county dispute decision describes exterior changes going through a Modifications Committee under the community's declaration."],
        ],
      },
      { type: "h2", text: "The usual order" },
      {
        type: "ol",
        items: [
          "Read your community's guidelines and approved colors or styles.",
          "Submit the HOA application with drawings, photos or color samples.",
          "Once approved, apply for the county or city permit if the project needs one.",
          "Start work only after both approvals are in hand.",
        ],
      },
      { type: "h2", text: "If you disagree with your HOA" },
      {
        type: "p",
        text: "Montgomery County's Commission on Common Ownership Communities resolves disputes between owners and their associations.",
      },
    ],
    sources: [
      { label: "King Farm: building permits & home improvement", url: "https://kingfarm.org/building-permits-home-improvement/" },
      { label: "King Farm: exterior paint colors", url: "https://kingfarm.org/exterior-paint-colors/" },
      { label: "Montgomery Village: before you build or stain a fence", url: "https://montgomeryvillage.com/press-room/village-news/what-to-know-before-you-build-or-stain-a-fence" },
      DPS_DECKS,
      { label: "Montgomery County CCOC: architectural control", url: "https://montgomerycountymd.gov/DHCA/housing/commonownership/faq-architectural_control.html" },
    ],
  },
  {
    slug: "deck-power-washing-and-staining-maryland",
    title: "Deck Power Washing & Staining in Maryland: A Guide",
    description:
      "When a Maryland deck needs washing and stain, how to prep it, the mistakes that ruin wood, and when a deck needs repairs instead of stain.",
    h1: "Deck power washing and staining: what Maryland homeowners should know",
    excerpt:
      "Stain protects sound wood from sun and water. Here's how to tell when your deck needs it, how the job should go, and when stain isn't enough.",
    datePublished: "2026-12-01",
    photo: "pool-deck-power-washed-and-stained",
    service: "deck-repair-and-installation",
    towns: ["olney", "germantown", "north-potomac"],
    blocks: [
      {
        type: "p",
        text: "A wood deck needs cleaning and fresh stain when water stops beading on the surface, the color has gone gray, or the old finish is peeling. Stain protects sound wood from sun and moisture. It can't fix boards that are soft, split or loose; those need repairs first.",
      },
      { type: "h2", text: "What Maryland weather does to a deck" },
      {
        type: "p",
        text: "Montgomery County rates its weathering conditions as severe, with repeated freezing and thawing every winter. Water that soaks into unprotected wood freezes and expands, which opens cracks and loosens fasteners over time. The county also rates termite risk as moderate to heavy, another reason to keep wood sealed and inspect it.",
      },
      { type: "h2", text: "Signs your deck is due" },
      {
        type: "ul",
        items: [
          "Water soaks in instead of beading up",
          "Gray, faded wood where the sun hits most",
          "Peeling or flaking stain from a previous coat",
          "Mildew or dark stains in shaded areas",
        ],
      },
      { type: "h2", text: "How the job should go" },
      {
        type: "ol",
        items: [
          "Inspect first: walk the deck, push on railings, check boards near the house and the stairs.",
          "Replace damaged boards and tighten or replace loose fasteners.",
          "Clean the wood. If a pressure washer is used, Sherwin-Williams suggests a 45-degree tip at 1,200 to 1,400 psi, held 8 to 12 inches from the surface and sprayed with the grain, so the water cleans without damaging the wood.",
          "Let the wood dry completely. Cabot advises letting a washed deck dry for two to three days before staining.",
          "Stain in dry weather and out of direct sun. Cabot's instructions call for air and wood temperatures between 50 and 90°F; check the label of the product you use.",
        ],
      },
      {
        type: "callout",
        text: "New pressure-treated wood needs time to dry before it takes paint or solid stain. King Farm in Rockville, for example, advises waiting 90 to 120 days before painting new pressure-treated wood.",
      },
      { type: "h2", text: "How often to re-stain" },
      {
        type: "p",
        text: "There's no fixed schedule. Cabot says a finish is still working as long as it repels water, so the bead test above is the best guide.",
      },
      { type: "h2", text: "When stain isn't enough" },
      {
        type: "p",
        text: "If boards flex underfoot, railing posts move when you push them, or the fasteners where the deck meets the house are rusted, the deck needs structural repair before it needs stain. A rebuild is also when footings get checked against the county's 30-inch frost depth.",
      },
      { type: "h2", text: "HOA communities" },
      {
        type: "p",
        text: "Some communities regulate stain color. In Montgomery Village, even re-staining a fence needs an application, and King Farm specifies stain colors for fences and rear decks. Check your community's rules before you buy stain.",
      },
    ],
    sources: [
      { label: "Cabot: staining exterior decks", url: "https://www.cabotstain.com/en/how-to/stain/staining-exterior-decks" },
      { label: "Sherwin-Williams: how to prepare a deck for stain", url: "https://www.sherwin-williams.com/en-us/project-center/stain/how-to-prepare-deck-stain" },
      { label: "Montgomery County DPS: residential construction design parameters", url: "https://www.montgomerycountymd.gov/DPS/Resources/Files/RCI/ResidentialConstructionDesignParameters.pdf" },
      { label: "King Farm: exterior paint colors", url: "https://kingfarm.org/exterior-paint-colors/" },
      { label: "Montgomery Village: before you build or stain a fence", url: "https://montgomeryvillage.com/press-room/village-news/what-to-know-before-you-build-or-stain-a-fence" },
      DPS_DECKS,
    ],
  },
  {
    slug: "repair-or-replace-wood-fence",
    title: "Repair or Replace Your Wood Fence? How to Decide",
    description:
      "Leaning posts, broken boards or a fence knocked down by a tree: how to tell when a wood fence can be repaired and when replacing it makes more sense.",
    h1: "Repair or replace? How to tell if your wood fence is worth saving",
    excerpt:
      "A few broken boards and one leaning post are a repair. Rot at the base of most posts is a replacement. Here's how to tell the difference.",
    datePublished: "2026-12-01",
    photo: "fence-stain-before-and-after",
    service: "fence-repair-and-installation-services",
    towns: ["rockville", "gaithersburg", "potomac"],
    blocks: [
      {
        type: "p",
        text: "Start with the posts. If the posts are solid, a fence with broken boards, a sagging gate or one leaning section is usually worth repairing. If many posts are rotted at ground level, replacing the fence usually makes more sense than repairing it post by post.",
      },
      { type: "h2", text: "Check the posts first" },
      {
        type: "ul",
        items: [
          "Push the top of each post. More than a little movement means the post or its footing has failed.",
          "Probe the wood right at ground level, where rot starts. Soft wood there means the post is near the end.",
          "Look for posts that have risen or tilted. Freeze-thaw winters push shallow posts up out of the ground.",
          "Replacement posts set in the ground should be pressure-treated lumber rated for ground contact (Use Category UC4A or higher). Lumber rated UC3B is for above-ground use only.",
        ],
      },
      { type: "h2", text: "Usually a repair" },
      {
        type: "ul",
        items: [
          "A few cracked or missing boards or pickets",
          "One or two leaning posts in an otherwise solid fence",
          "A sagging or dragging gate",
          "Storm damage to one section, like a fallen branch",
          "Gray, weathered wood that's still solid: cleaning and stain bring it back",
        ],
      },
      { type: "h2", text: "Usually a replacement" },
      {
        type: "ul",
        items: [
          "Rot at the base of most of the posts",
          "Long sections leaning the same way",
          "Boards split and rotted along most of the run",
          "A fence you'd like to change in height, style or material anyway",
        ],
      },
      { type: "h2", text: "Permits for repairs vs new fences" },
      {
        type: "p",
        text: "In unincorporated Montgomery County, replacing a fence with the same type, in the same location, at the same height is exempt from a permit, but only if the original fence was permitted. A new fence, or a change in height or location, needs a permit. Rockville and Gaithersburg run their own fence permits, and many HOAs want to approve the style first.",
      },
    ],
    sources: [
      { label: "YellaWood: treated lumber retention and use categories", url: "https://yellawood.com/resources/product-education/retention" },
      DPS_FENCES,
      { label: "City of Gaithersburg: fence permits", url: "https://www.gaithersburgmd.gov/services/permitting-inspections/residential-permits/fence-permits" },
      { label: "City of Rockville: Express Permit Program", url: "https://www.rockvillemd.gov/?p=61757" },
    ],
  },
  {
    slug: "plaster-or-drywall-repair-older-homes",
    title: "Plaster or Drywall? Wall Repair in Older Homes",
    description:
      "How to tell plaster from drywall, how each is repaired, and what owners of 1950s-70s and older Montgomery County homes should know first.",
    h1: "Plaster or drywall? Repairing walls in older Bethesda-area homes",
    excerpt:
      "Many older homes here have plaster, not drywall. The repair is different, and knowing which you have helps you plan.",
    datePublished: "2026-12-01",
    photo: "drywall-hole-before-repair",
    service: "framing-drywall-repair-and-installation",
    towns: ["silver-spring", "bethesda", "college-park"],
    blocks: [
      {
        type: "p",
        text: "Homes built before the 1950s often have plaster walls; later homes usually have drywall, and some have both. Plaster cracks and small holes can be repaired in the plaster itself. Larger damaged areas can be cut out and replaced with drywall, set flush with the old wall so the repair disappears under paint.",
      },
      { type: "h2", text: "Why this matters here" },
      {
        type: "p",
        text: "In Silver Spring about a quarter of homes were built before 1950, and in Bethesda, Wheaton and Rockville the largest share date from 1950 to 1979. College Park's Old Town was built mostly between 1889 and 1950.",
      },
      { type: "h2", text: "How to tell which you have" },
      {
        type: "table",
        head: ["Clue", "What it suggests"],
        rows: [
          ["The wall feels hard and cold, and a tap sounds solid", "Plaster"],
          ["A pushpin goes in easily", "Drywall"],
          ["Long diagonal cracks from door and window corners", "Common in plaster"],
          ["Visible seams or nail pops in straight lines", "Drywall"],
          ["The house was built before the 1950s", "Plaster is more likely"],
        ],
      },
      { type: "h2", text: "How each is repaired" },
      { type: "h3", text: "Plaster" },
      {
        type: "p",
        text: "The National Park Service calls cracks the easiest plaster repair, as long as whatever caused the movement has been stabilized first. Hairline cracks are opened slightly, filled and finished. Where plaster has come loose from the wall behind it, it's reattached before patching. Damaged sections are cut back to solid material and filled, or replaced with drywall shimmed to match the plaster's thickness.",
      },
      { type: "h3", text: "Drywall" },
      {
        type: "p",
        text: "Small holes get a patch, tape and joint compound; larger ones get a new piece of drywall screwed to backing. Each repair is finished in several thin coats, sanded and primed so it doesn't show through the paint.",
      },
      { type: "h2", text: "Before any repair in an older home" },
      {
        type: "ul",
        items: [
          "If a stain caused the damage, find and fix the leak first.",
          "Homes built before 1978 are more likely to have lead-based paint. EPA estimates that 69% of homes built from 1940 to 1959 and 24% of those built from 1960 to 1977 have it, so sanding and cutting old painted walls calls for lead-safe practices.",
          "In Montgomery County historic districts, Historic Area Work Permits cover exterior changes such as painting masonry or replacing window sashes.",
        ],
      },
    ],
    sources: [
      { label: "National Park Service: should I replace my plaster ceiling?", url: "https://www.nps.gov/articles/should-i-replace-my-plaster-ceiling.htm" },
      { label: "EPA: protect your family from sources of lead", url: "https://www.epa.gov/lead/protect-your-family-sources-lead" },
      { label: "U.S. Census Bureau, ACS 2020-2024 (Census Reporter)", url: "https://censusreporter.org/" },
      { label: "Maryland Historical Trust: Old Town College Park HD", url: "https://apps.mht.maryland.gov/nr/NRDetail.aspx?NRID=1617" },
      { label: "Montgomery Planning: Historic Area Work Permits", url: "https://montgomeryplanning.org/planning/historic/historic-area-work-permits/" },
    ],
  },
  {
    slug: "vinyl-plank-vs-hardwood-basements-kitchens",
    title: "Vinyl Plank vs Hardwood for Basements and Kitchens",
    description:
      "Luxury vinyl plank or hardwood? How moisture, rooms below grade, stairs and existing floors decide which floor fits each room of your home.",
    h1: "Luxury vinyl plank vs hardwood: which floor for which room",
    excerpt:
      "Hardwood suits dry living spaces; vinyl plank handles moisture. Here's how to choose room by room, including basements and stairs.",
    datePublished: "2026-12-01",
    photo: "vinyl-plank-floor-new-baseboard",
    service: "tile-and-wood-floor-services",
    towns: ["rockville", "wheaton", "germantown"],
    blocks: [
      {
        type: "p",
        text: "Choose by room. Solid hardwood belongs in dry, above-ground living spaces; flooring maker Bruce says solid hardwood shouldn't go below grade, while engineered wood can, including basements. Luxury vinyl plank (LVP) is a common choice where moisture is possible, such as basements, kitchens, laundry rooms and entries, installed with the maker's moisture test and underlayment. Many homes end up with more than one.",
      },
      { type: "h2", text: "Room by room" },
      {
        type: "table",
        head: ["Room", "Usual choice"],
        rows: [
          ["Basement (below grade)", "Vinyl plank or engineered wood. Solid hardwood isn't recommended below grade."],
          ["Kitchen", "Vinyl plank or tile handle spills best; hardwood can work if it continues from the next room."],
          ["Living and dining rooms", "Hardwood, or repairing the original hardwood if it's there."],
          ["Bedrooms", "Either. Many older homes have hardwood under the carpet."],
          ["Bathrooms, laundry rooms and mudrooms", "Tile or vinyl plank. Bruce doesn't recommend hardwood in these moisture-prone rooms."],
          ["Rentals", "Vinyl plank, for durability between tenants."],
        ],
      },
      { type: "h2", text: "Check under the carpet first" },
      {
        type: "p",
        text: "In homes built from the 1940s through the 1970s, common in Wheaton, Rockville and Bethesda, original hardwood is sometimes hiding under carpet. Damaged boards can be cut out and replaced so the repair blends in, which can be a better answer than covering the floor.",
      },
      { type: "h2", text: "Townhouses and split-levels" },
      {
        type: "p",
        text: "Multi-level homes add stairs to the decision. Plan how the new floor meets each stair: new treads, a matching stair nose, or carpet left on the stairs. In condos and some townhouse communities, check whether the association requires a sound-reducing underlayment.",
      },
      { type: "h2", text: "What any new floor needs" },
      {
        type: "ul",
        items: [
          "A flat, solid subfloor: high and low spots show through thin floors",
          "The maker's moisture-testing and underlayment instructions, especially on concrete: vinyl lets little vapor through, so moisture trapped underneath can cause bubbling, warping and subfloor damage",
          "For hardwood, steady indoor humidity: Bruce recommends keeping it between 35% and 55%",
          "Clean transitions where the new floor meets tile or another floor",
          "New baseboard or shoe molding to finish the edges",
        ],
      },
    ],
    sources: [
      { label: "Bruce: hardwood flooring FAQs", url: "https://www.bruce.com/en-us/support/hardwood-flooring-faqs.html" },
      { label: "Huber Engineered Woods: preventing moisture damage under luxury vinyl", url: "https://huberwood.com/blog/four-ways-to-prevent-moisture-damage-under-luxury-vinyl-flooring" },{ label: "U.S. Census Bureau, ACS 2020-2024 (Census Reporter)", url: "https://censusreporter.org/" }],
  },
  {
    slug: "walk-in-shower-or-tub-bathroom-remodel",
    title: "Walk-In Shower or Tub? Planning a Bathroom Remodel",
    description:
      "How to decide between a walk-in shower and a tub when you remodel a bathroom: space, who uses it, cleaning, and keeping one tub in the house.",
    h1: "Walk-in shower or tub? How to decide when you remodel",
    excerpt:
      "It comes down to who uses the bathroom, how much space you have, and whether the house keeps at least one tub.",
    datePublished: "2026-12-01",
    photo: "shower-glass-door-mosaic-accent",
    service: "bathroom-remodeling",
    towns: ["bethesda", "north-potomac", "wheaton"],
    blocks: [
      {
        type: "p",
        text: "Pick a walk-in shower if the people using the bathroom shower daily and want easy access. Keep a tub if young children bathe there, someone in the house soaks regularly, or it's the only bathroom with a tub. A common plan is to turn the primary bath's unused tub into a shower and keep a tub in the hall bath.",
      },
      {
        type: "p",
        text: "In a 2024 National Association of Home Builders survey of more than 3,000 home buyers, 78% rated having both a shower and a tub in the primary bathroom as essential or desirable.",
      },
      { type: "h2", text: "Questions that decide it" },
      {
        type: "ul",
        items: [
          "Who uses this bathroom, and how? Small children usually mean a tub.",
          "Is there another tub in the house?",
          "Does anyone need an easier step-in, now or later?",
          "How much floor space is there? A tub-shower combo fits the smallest rooms.",
        ],
      },
      { type: "h2", text: "Walk-in shower" },
      {
        type: "ul",
        items: [
          "Easier to step into than a tub",
          "A glass door and tile walls make a small room feel larger",
          "A built-in bench or niche adds seating and storage",
          "Larger tile means fewer grout lines to clean",
        ],
      },
      { type: "h2", text: "Safety either way" },
      {
        type: "p",
        text: "CDC data (from 2008) found that about two-thirds of bathroom injuries treated in emergency rooms happened in the tub or shower. Non-slip surfaces and grab bars inside and outside the tub or shower are simple to add during a remodel.",
      },
      { type: "h2", text: "Tub or tub-shower combo" },
      {
        type: "ul",
        items: [
          "Needed for bathing small children",
          "Fits the tub alcoves found in many older homes",
          "A tile surround and glass door update it without changing the layout",
        ],
      },
      { type: "h2", text: "What older bathrooms here often need" },
      {
        type: "p",
        text: "In 1950s-1970s homes, the tub area is a common place for water damage: loose tile, soft drywall around the window, stains on the ceiling below. Whichever you choose, the walls behind it should be taken back to a solid, water-resistant base before new tile goes on.",
      },
    ],
    sources: [
      { label: "NAHB Eye on Housing: what home buyers want in bathrooms (2024)", url: "https://eyeonhousing.org/2024/09/home-buyers-are-looking-for-amenity-loaded-kitchens-and-bathrooms/" },
      { label: "CDC MMWR: nonfatal bathroom injuries", url: "https://www.cdc.gov/mmwr/preview/mmwrhtml/mm6022a1.htm" },{ label: "U.S. Census Bureau, ACS 2020-2024 (Census Reporter)", url: "https://censusreporter.org/" }],
  },
  {
    slug: "exterior-house-painting-prep",
    title: "What to Fix Before You Paint Your House Exterior",
    description:
      "Rot repair, scraping, caulking and priming: the prep that decides how long exterior paint lasts, plus HOA and historic-district rules to check.",
    h1: "What to fix before you paint the outside of your house",
    excerpt:
      "What has to happen before the first coat of exterior paint, and which approvals to get first.",
    datePublished: "2026-12-01",
    photo: "french-doors-caulked-and-painted",
    service: "house-painting-services",
    towns: ["silver-spring", "gaithersburg", "college-park"],
    blocks: [
      {
        type: "p",
        text: "Before an exterior repaint, rotted wood gets repaired, loose paint gets scraped, gaps get caulked and bare wood gets primed. Benjamin Moore advises finding and correcting the cause of any peeling before you repaint.",
      },
      { type: "h2", text: "The prep, in order" },
      {
        type: "ol",
        items: [
          "Repair rot first: soft trim, sills and siding boards, often found near the ground, at corners and under windows.",
          "Wash the surface so paint bonds to wood, not dirt and mildew.",
          "Scrape and sand loose, peeling paint back to a firm edge.",
          "Caulk gaps around windows, doors and trim joints.",
          "Prime bare wood and repairs.",
          "Paint on a dry surface, within the temperature range on the product label. Benjamin Moore advises keeping the surface more than 5 degrees above the dew point, and Sherwin-Williams recommends staying in range and above the dew point for 48 hours after painting.",
        ],
      },
      { type: "h2", text: "Spring and fall in Maryland" },
      {
        type: "p",
        text: "Spring and fall need extra care. Sherwin-Williams warns about warm days followed by cold nights, and dew that forms as soon as the sun sets and can damage paint that hasn't cured. Painting earlier in the day leaves time to dry before evening.",
      },
      { type: "h2", text: "Where to look for rot" },
      {
        type: "ul",
        items: [
          "Siding and trim where they meet the foundation or a hose bib",
          "Window sills and the bottoms of door frames",
          "Porch and screen-porch framing",
          "Anywhere paint has peeled and water has been getting in",
        ],
      },
      {
        type: "callout",
        text: "Homes built before 1978 may have lead-based paint. EPA says lead paint in good condition is usually not a problem, but scraping and sanding it calls for lead-safe practices: wetting the surface first, sanding as little as possible and cleaning up thoroughly.",
      },
      { type: "h2", text: "Approvals before you pick a color" },
      {
        type: "ul",
        items: [
          "HOA communities: many require a design review to change exterior colors. In King Farm, repainting in the same color doesn't need one; a new color does.",
          "Montgomery County historic districts: repainting non-masonry surfaces is ordinary maintenance, but painting brick or stone needs a Historic Area Work Permit.",
          "Old Town College Park: exterior changes follow the district's design guidelines and need county historic review.",
        ],
      },
    ],
    sources: [
      { label: "Sherwin-Williams: exterior application FAQs", url: "https://www.sherwin-williams.com/home-builders/products/resources/faqs/exterior-product-application-faqs" },
      { label: "Sherwin-Williams: late-season painting", url: "https://www.sherwin-williams.com/painting-contractors/business-builders/paint-technology-and-application/sw-art-late-season-painting" },
      { label: "Benjamin Moore: painting your home's exterior", url: "https://www.benjaminmoore.com/en-us/interior-exterior-paints-stains/how-to-advice/exteriors/painting-home-exterior" },
      { label: "Benjamin Moore: painting and temperature", url: "https://benjaminmoore.com/en-ca/interior-exterior-paints-stains/how-to-advice/exteriors/temperature" },
      { label: "EPA: protect your family from sources of lead", url: "https://www.epa.gov/lead/protect-your-family-sources-lead" },
      { label: "King Farm: exterior paint colors", url: "https://kingfarm.org/exterior-paint-colors/" },
      { label: "Montgomery Planning: Historic Area Work Permits", url: "https://montgomeryplanning.org/planning/historic/historic-area-work-permits/" },
      { label: "Old Town College Park HD design guidelines", url: "https://pgplanning.org/wp-content/uploads/2023/10/Old-Town-College-Park-Historic-District-Design-Guidelines.pdf" },
    ],
  },
  {
    slug: "water-damaged-drywall-repair-after-leak",
    title: "After a Leak: How Water-Damaged Drywall Is Repaired",
    description:
      "What happens to drywall and ceilings after a leak: stopping the water, drying, deciding what to cut out, and repairing so stains don't come back.",
    h1: "After a leak: how water-damaged drywall gets repaired",
    excerpt:
      "Fix the leak, dry everything, cut out what can't be saved, then rebuild. Here's what each step involves and why the order matters.",
    datePublished: "2026-12-01",
    photo: "basement-drywall-installation-in-progress",
    service: "framing-drywall-repair-and-installation",
    towns: ["silver-spring", "college-park", "germantown"],
    blocks: [
      {
        type: "p",
        text: "First stop the leak, then dry the area quickly and completely: EPA advises drying water-damaged areas within 24 to 48 hours to prevent mold. Drywall that stayed wet, sagged, crumbled or grew mold is cut out and replaced; drywall that only stained and dried firm can often be sealed and repainted. Patching before everything is dry is how stains and mold come back.",
      },
      { type: "h2", text: "Step by step" },
      {
        type: "ol",
        items: [
          "Stop the source: the plumbing leak, the roof, the window or the overflow.",
          "Dry the area. Fans and dehumidifiers move moisture out of walls, floors and cavities.",
          "Decide what stays. EPA's guidance says wallboard wet by clean water can be dried in place if there's no obvious swelling and the seams are intact; otherwise it's removed and replaced.",
          "Cut out the damaged section back to solid material, and dry the cavity behind it.",
          "Replace, tape and finish the new drywall.",
          "Prime with a stain-blocking primer, then paint.",
        ],
      },
      { type: "h2", text: "Signs drywall has to come out" },
      {
        type: "ul",
        items: [
          "It feels soft or crumbles when pressed",
          "The ceiling sags between joists",
          "Paper facing has bubbled or peeled",
          "Mold is visible, or there's a musty smell",
        ],
      },
      { type: "h2", text: "When it's more than a patch" },
      {
        type: "p",
        text: "EPA recommends professional cleanup when mold covers more than about 10 square feet, or when the water came from sewage or other contaminated water. Drywall soaked by sewage or flood water should be replaced, not dried.",
      },
      { type: "h2", text: "Why stains come back" },
      {
        type: "p",
        text: "Water stains tend to bleed through regular paint. A stain-blocking primer seals them in first, but only after the material behind it is fully dry.",
      },
      { type: "h2", text: "In older homes" },
      {
        type: "p",
        text: "Plaster handles water differently. The National Park Service lists long-term moisture as one reason plaster may need replacing, and even then only the damaged areas need to come out. In homes built before 1978, disturbing old painted surfaces calls for lead-safe practices.",
      },
    ],
    sources: [
      { label: "National Park Service: should I replace my plaster ceiling?", url: "https://www.nps.gov/articles/should-i-replace-my-plaster-ceiling.htm" },
      { label: "EPA: mold remediation guide, chapter 4", url: "https://epa.gov/mold/mold-remediation-schools-and-commercial-buildings-guide-chapter-4" },
      { label: "EPA: mold cleanup in your home", url: "https://www.epa.gov/mold/mold-cleanup-your-home" },
      { label: "Walls & Ceilings: Gypsum Association guidance on water-damaged gypsum board", url: "https://www.wconline.com/articles/89708-ga-provides-recommendations-for-assessing-repairing-gypsum-boards-and-panels" },{ label: "U.S. EPA: a brief guide to mold, moisture and your home", url: "https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home" }],
  },
];

// Posts related to a service and/or town: same service first, then shared towns.
export function relatedPosts(opts: { service?: string; town?: string; towns?: string[]; exclude?: string; limit?: number }) {
  const { service, town, exclude, limit = 3 } = opts;
  const towns = opts.towns ?? (town ? [town] : []);
  const score = (p: Post) => (service && p.service === service ? 2 : 0) + p.towns.filter((t) => towns.includes(t)).length;
  return POSTS.filter((p) => p.slug !== exclude && score(p) > 0)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}
