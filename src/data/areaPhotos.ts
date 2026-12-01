// 3 job photos per service-area card, for variety (Kobi, 2026-11-30).
// Photos are NOT tied to a town: captions and alt text describe the job only,
// never a location. Replace with real per-town jobs when known.
import type { Photo } from "./photos";

export const AREA_PHOTOS: Record<string, Photo[]> = {
  "bethesda": [
    {
      "src": "/photos/jobs/pool-deck-power-washed-and-stained.webp",
      "alt": "Wood pool deck and railing after power washing and staining",
      "width": 510,
      "height": 372
    },
    {
      "src": "/photos/jobs/bathroom-remodel-vanity-mirror-install.webp",
      "alt": "Worker on a ladder finishing a bathroom remodel above a new white vanity",
      "width": 510,
      "height": 444
    },
    {
      "src": "/photos/jobs/herringbone-vinyl-floor-cabinet.webp",
      "alt": "Herringbone wood-look floor under a white storage cabinet",
      "width": 382,
      "height": 510
    }
  ],
  "potomac": [
    {
      "src": "/photos/jobs/new-privacy-fence-backyard.webp",
      "alt": "Backyard with a new wood privacy fence",
      "width": 680,
      "height": 510
    },
    {
      "src": "/photos/jobs/balcony-and-french-doors-painted.webp",
      "alt": "Balcony balustrade and French doors after caulking and painting",
      "width": 510,
      "height": 403
    },
    {
      "src": "/photos/jobs/basement-framing-new-walls.webp",
      "alt": "Basement with new wood framing",
      "width": 382,
      "height": 510
    }
  ],
  "north-potomac": [
    {
      "src": "/photos/jobs/shower-glass-door-mosaic-accent.webp",
      "alt": "Shower with marble-look walls, a mosaic accent band and a glass sliding door",
      "width": 382,
      "height": 510
    },
    {
      "src": "/photos/jobs/wainscoting-and-vinyl-plank-floor.webp",
      "alt": "New white wainscoting panels above a gray vinyl plank floor",
      "width": 680,
      "height": 510
    },
    {
      "src": "/photos/jobs/new-wood-fence-beside-shed.webp",
      "alt": "New wood privacy fence beside a backyard shed",
      "width": 382,
      "height": 510
    }
  ],
  "rockville": [
    {
      "src": "/photos/jobs/basement-framing-bathroom-walls.webp",
      "alt": "Basement with new framing for interior walls",
      "width": 382,
      "height": 510
    },
    {
      "src": "/photos/jobs/deck-power-washing-in-progress.webp",
      "alt": "Worker power washing a second-story wood deck",
      "width": 1600,
      "height": 900
    },
    {
      "src": "/photos/jobs/tiled-shower-with-glass-door.webp",
      "alt": "Bathroom with a tiled shower, mosaic floor and sliding glass door",
      "width": 382,
      "height": 510
    }
  ],
  "silver-spring": [
    {
      "src": "/photos/jobs/staircase-new-treads-iron-balusters.webp",
      "alt": "Staircase with new wood treads, white risers and black iron balusters",
      "width": 382,
      "height": 510
    },
    {
      "src": "/photos/jobs/kitchen-granite-countertop-oak-cabinets.webp",
      "alt": "Kitchen with black granite countertops and oak cabinets",
      "width": 382,
      "height": 510
    },
    {
      "src": "/photos/jobs/fence-posts-set-new-installation.webp",
      "alt": "New fence posts set in a backyard",
      "width": 680,
      "height": 510
    }
  ],
  "wheaton": [
    {
      "src": "/photos/jobs/basement-framing-before-drywall.webp",
      "alt": "Unfinished basement with new framing before drywall",
      "width": 382,
      "height": 510
    },
    {
      "src": "/photos/jobs/lattice-top-wood-fence-finished.webp",
      "alt": "Finished lattice-top wood privacy fence",
      "width": 510,
      "height": 408
    },
    {
      "src": "/photos/jobs/accessible-bathroom-remodel-wood-look-floor.webp",
      "alt": "Remodeled bathroom with subway tile, grab bar, floating vanity and wood-look floor",
      "width": 510,
      "height": 322
    }
  ],
  "gaithersburg": [
    {
      "src": "/photos/jobs/apartment-renovation-kitchen-backsplash.webp",
      "alt": "Apartment mid-renovation with a new white kitchen and blue tile backsplash",
      "width": 680,
      "height": 510
    },
    {
      "src": "/photos/jobs/pool-deck-stained-lattice-skirting.webp",
      "alt": "Stained above-ground pool deck with lattice skirting",
      "width": 510,
      "height": 362
    },
    {
      "src": "/photos/jobs/deck-stairs-white-railings-backyard.webp",
      "alt": "Composite deck steps with white railings leading to a backyard",
      "width": 382,
      "height": 510
    }
  ],
  "germantown": [
    {
      "src": "/photos/jobs/composite-deck-stairs-white-railings.webp",
      "alt": "Composite deck stairs with white railings",
      "width": 382,
      "height": 510
    },
    {
      "src": "/photos/jobs/fence-stain-before-and-after.webp",
      "alt": "Wood fence half stained, showing before and after",
      "width": 1600,
      "height": 900
    },
    {
      "src": "/photos/jobs/vinyl-plank-floor-new-baseboard.webp",
      "alt": "Gray vinyl plank floor with new white baseboard",
      "width": 680,
      "height": 510
    }
  ],
  "olney": [
    {
      "src": "/photos/jobs/wood-deck-power-washed-stained.webp",
      "alt": "Wood deck and railing after power washing and staining",
      "width": 1600,
      "height": 899
    },
    {
      "src": "/photos/jobs/stone-look-tile-walk-in-shower.webp",
      "alt": "Walk-in shower with large stone-look wall tile",
      "width": 382,
      "height": 510
    },
    {
      "src": "/photos/jobs/deck-railing-new-top-rail.webp",
      "alt": "Stained deck with a new top rail on the railing",
      "width": 680,
      "height": 510
    }
  ],
  "college-park": [
    {
      "src": "/photos/jobs/new-picket-fence-and-gate.webp",
      "alt": "New wood picket fence with a gate",
      "width": 1600,
      "height": 900
    },
    {
      "src": "/photos/jobs/french-doors-caulked-and-painted.webp",
      "alt": "French doors and trim after caulking and painting",
      "width": 510,
      "height": 398
    },
    {
      "src": "/photos/jobs/marble-look-tile-shower-bench.webp",
      "alt": "Shower bench and walls in large marble-look tile",
      "width": 510,
      "height": 439
    }
  ]
};
