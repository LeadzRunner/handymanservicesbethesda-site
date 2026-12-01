# Names, alt text and processing rules for the client's Google Business Profile photos
# (pasted by Kobi 2026-11-30, source-material/gbp-photos/<n>.webp|jpg).
# Run:  python -I scripts/gbp-photo-manifest.py
# Output: public/photos/jobs/<name>.webp (stripped metadata, max 1600px) for "use"
#         rows, and source-material/gbp-photos/manifest.csv for every photo.
# crop: None | ("top", f) remove top fraction f | ("band", a, b) keep rows a..b
import csv, os, sys
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "source-material", "gbp-photos")
OUT = os.path.join(ROOT, "public", "photos", "jobs")

# n: (file-name, alt text, service, status, crop)
# status: use | not-our-service (client does not do water-damage drying) | privacy (house number visible: customer address) | stock (not his work) | text (keyword text can't be cropped) | other (not a listed service)
P = {
 2: ("pool-deck-power-washed-and-stained", "Wood pool deck and railing after power washing and staining", "deck", "use", ("band", .13, .86)),
 3: ("basement-remodel-framing-new-walls", "Basement remodel with new wood stud walls framed", "drywall", "text", None),
 4: ("pool-deck-stained-lattice-skirting", "Stained above-ground pool deck with lattice skirting", "deck", "use", ("band", .16, .87)),
 5: ("door-frame-rot-before-replacement", "Rotted exterior door frame before replacement", "other", "use", ("top", .14)),
 6: ("brick-colonial-front-entry-columns", "Brick colonial front entry with white columns and arched window", "painting", "use", None),
 7: ("basement-framing-bathroom-walls", "Basement with new framing for interior walls", "drywall", "use", None),
 8: ("screened-porch-frame-rot-before", "Screened porch with rotted frame and beam before repair", "other", "use", ("top", .14)),
 9: ("vinyl-siding-house-burgundy-shutters", "House exterior with vinyl siding, white windows and burgundy shutters", "painting", "use", None),
 10: ("stock-luxury-kitchen", "Stock photo, not a client job", "kitchen", "stock", None),
 11: ("bathroom-remodel-vanity-mirror-install", "Worker on a ladder finishing a bathroom remodel above a new white vanity", "bathroom", "use", ("top", .13)),
 12: ("wainscoting-and-vinyl-plank-floor", "New white wainscoting panels above a gray vinyl plank floor", "flooring", "use", None),
 13: ("french-doors-caulked-and-painted", "French doors and trim after caulking and painting", "painting", "use", ("top", 0.22)),
 14: ("stock-deck-with-text", "Stock photo with ad text, not a client job", "deck", "stock", None),
 15: ("basement-drywall-installation-in-progress", "Basement walls mid-installation with new drywall sheets", "drywall", "use", None),
 16: ("screened-porch-before-frame-replacement", "Screened porch with peeling paint before frame replacement", "other", "use", ("top", .13)),
 17: ("siding-rot-at-foundation-before-repair", "Rotted siding board at the foundation beside a hose bib, before repair", "painting", "use", None),
 18: ("front-door-with-sidelights", "White six-panel front door with sidelights", "other", "use", None),
 19: ("stock-kitchen-cabinet-install", "Stock photo, not a client job", "kitchen", "stock", None),
 20: ("bathroom-ceiling-painting-roller", "Painter rolling a bathroom ceiling next to a glass shower", "painting", "use", ("top", 0.18)),
 21: ("stock-window-framing", "Stock photo, not a client job", "other", "stock", None),
 22: ("two-car-garage-vinyl-siding", "Detached two-car garage with vinyl siding and white doors", "other", "privacy", None),
 23: ("staircase-new-treads-iron-balusters", "Staircase with new wood treads, white risers and black iron balusters", "flooring", "use", None),
 24: ("new-wood-privacy-fence-and-gate", "New pressure-treated wood privacy fence with a double gate", "fence", "use", None),
 25: ("deck-stairs-before-rebuild", "Worn deck and stairs before repair, with keyword text", "deck", "text", None),
 26: ("deck-railing-new-top-rail", "Stained deck with a new top rail on the railing", "deck", "use", None),
 27: ("stock-pool-deck-with-text", "Stock photo with ad text, not a client job", "deck", "stock", None),
 28: ("stock-drywall-ceiling", "Stock photo, not a client job", "drywall", "stock", None),
 29: ("tiled-shower-with-glass-door", "Bathroom with a tiled shower, mosaic floor and sliding glass door", "bathroom", "use", None),
 30: ("marble-look-tile-shower-bench", "Shower bench and walls in large marble-look tile", "bathroom", "use", ("top", .14)),
 31: ("stock-fence-with-text", "Stock photo with ad text, not a client job", "fence", "stock", None),
 32: ("basement-gym-room-finished", "Finished basement room with wood floor, under evening lighting", "flooring", "use", None),
 33: ("bathroom-vanity-subway-tile-wall", "Floating bathroom vanity with a gray top and white subway tile wall", "bathroom", "use", None),
 34: ("shower-glass-door-mosaic-accent", "Shower with marble-look walls, a mosaic accent band and a glass sliding door", "bathroom", "use", None),
 35: ("handyman-assembling-exercise-bike", "Handyman Services Bethesda worker assembling an exercise bike", "other", "use", None),
 36: ("deck-stairs-white-railings-backyard", "Composite deck steps with white railings leading to a backyard", "deck", "use", None),
 37: ("stock-empty-white-room", "Stock photo, not a client job", "other", "stock", None),
 38: ("new-lattice-fence-installation-in-progress", "Lattice-top wood fence being installed, with lumber on site", "fence", "use", ("top", .2)),
 39: ("new-wood-fence-beside-shed", "New wood privacy fence beside a backyard shed", "fence", "use", None),
 40: ("yard-grading-mini-skid-steer", "Mini skid steer grading a yard beside a concrete patio", "other", "use", None),
 41: ("wall-mounted-monitor-installation", "Wall-mounted monitor and keyboard arm installed in a hallway", "other", "use", None),
 42: ("stained-privacy-fence-with-text", "Stained privacy fence, with keyword text", "fence", "text", None),
 43: ("block-wall-demolition", "Concrete block wall partly demolished beside a door", "other", "use", None),
 44: ("water-damage-drying-equipment", "Room with drying fans set up after water damage", "drywall", "not-our-service", None),
 45: ("metal-shed-assembled-on-base", "Black metal storage shed assembled on a wood base", "other", "use", None),
 46: ("stock-wall-panels", "Stock photo, not a client job", "other", "stock", None),
 47: ("retail-hallway-painted-gray", "Retail back hallway with fresh gray walls and pendant light", "painting", "use", None),
 48: ("bedroom-before-renovation", "Small carpeted room before renovation", "other", "use", None),
 49: ("vinyl-plank-floor-tile-transition", "Wood-look vinyl plank floor meeting tile at a doorway", "flooring", "use", None),
 50: ("office-door-rockledge-drive-gbp", "Handyman Services Bethesda office door, Rockledge Drive", "other", "use", None),
 51: ("tub-shower-white-tile", "Tub and shower with white square tile and rain shower head", "bathroom", "use", None),
 52: ("smart-keypad-deadbolt-installed", "Keypad deadbolt and lever handle installed on a door", "other", "use", None),
 53: ("excavation-jackhammer-trench", "Jackhammer breaking ground in an excavation trench", "other", "other", None),
 54: ("basement-floor-trench-pipe-work", "Basement floor opened for pipe work", "other", "other", None),
 55: ("deck-lattice-skirting-stained", "Deck lattice skirting and railing after power washing and staining", "deck", "use", ("top", .2)),
 56: ("bicycle-sink-vanity-bathroom", "Custom bathroom vanity built from a vintage bicycle frame", "bathroom", "use", None),
 57: ("double-hung-window-interior", "Double-hung window inside a home", "other", "use", None),
 58: ("apartment-renovation-kitchen-backsplash", "Apartment mid-renovation with a new white kitchen and blue tile backsplash", "kitchen", "use", None),
 59: ("chain-link-fence-overgrown-before", "Overgrown chain-link fence before repair", "fence", "use", None),
 60: ("stone-look-tile-walk-in-shower", "Walk-in shower with large stone-look wall tile", "bathroom", "use", None),
 61: ("herringbone-vinyl-floor-cabinet", "Herringbone wood-look floor under a white storage cabinet", "flooring", "use", None),
 62: ("kitchen-granite-countertop-oak-cabinets", "Kitchen with black granite countertops and oak cabinets", "kitchen", "use", None),
 63: ("installing-vinyl-plank-flooring", "Installer laying vinyl plank flooring in an empty room", "flooring", "use", None),
 64: ("exterior-door-frame-repair", "Exterior door and frame opened for repair", "other", "use", None),
 65: ("basement-framing-walkway", "Basement with new framing and tools along a walkway", "drywall", "use", None),
 66: ("vinyl-plank-floor-new-baseboard", "Gray vinyl plank floor with new white baseboard", "flooring", "use", None),
 67: ("exterior-door-replacement-with-text", "New exterior door, with keyword text", "other", "text", None),
 68: ("utility-room-floor-pipe-work", "Utility room floor opened for pipe work", "other", "other", None),
 69: ("herringbone-floor-drawer-install", "Cabinet drawer installed over a herringbone floor", "flooring", "use", None),
 70: ("accessible-bathroom-remodel-wood-look-floor", "Remodeled bathroom with subway tile, grab bar, floating vanity and wood-look floor", "bathroom", "use", ("band", .19, .82)),
 71: ("stock-laminate-install-gloves", "Stock photo, not a client job", "flooring", "stock", None),
 72: ("new-privacy-fence-backyard", "Backyard with a new wood privacy fence", "fence", "use", None),
 73: ("stained-picket-fence-with-text", "Stained wood fence along a lawn, with keyword text", "fence", "text", None),
 74: ("brick-colonial-portico-front-door", "Brick colonial with a white columned portico and black front door", "painting", "privacy", None),
 75: ("new-fence-boards-installation-with-text", "Worker installing new fence boards, with keyword text", "fence", "text", None),
 76: ("basement-framing-before-drywall", "Unfinished basement with new framing before drywall", "drywall", "use", None),
 77: ("siding-rot-hose-bib-before", "Rotted siding beside a hose bib before repair", "painting", "use", None),
 78: ("broken-stair-handrail-before", "Bent metal stair handrail before repair", "other", "use", None),
 79: ("screened-porch-new-frame", "Screened porch with new frame and trim", "other", "use", ("top", 0.21)),
 80: ("drywall-hole-before-repair", "Hole in drywall next to a light switch, before repair", "drywall", "use", ("top", 0.17)),
 81: ("framing-with-pipes-before-drywall", "Wall framing with pipes, before drywall", "other", "other", None),
 82: ("screened-porch-exterior-before", "Screened porch exterior before frame replacement", "other", "use", ("top", .12)),
 83: ("chain-link-fence-damaged-by-tree", "Chain-link fence knocked down by a fallen tree", "fence", "use", None),
 84: ("double-doors-laundry-room", "Double doors in a laundry room", "other", "use", None),
 85: ("rotted-sill-plate-before-repair", "Rotted siding and sill at the foundation before repair", "other", "use", None),
 86: ("basement-framing-new-walls", "Basement with new wood framing", "drywall", "use", None),
 87: ("lattice-fence-posts-installation", "New lattice-top fence sections and posts being installed", "fence", "use", ("top", .2)),
 88: ("composite-deck-stairs-white-railings", "Composite deck stairs with white railings", "deck", "use", None),
 89: ("fence-posts-set-new-installation", "New fence posts set in a backyard", "fence", "use", None),
 90: ("closet-drying-fan-water-damage", "Closet with a drying fan after water damage", "drywall", "not-our-service", None),
 91: ("lattice-top-wood-fence-finished", "Finished lattice-top wood privacy fence", "fence", "use", ("top", .2)),
 92: ("leaning-wood-fence-with-text", "Leaning wood fence before repair, with keyword text", "fence", "text", None),
 93: ("tree-on-chain-link-fence", "Tree branch fallen on a chain-link fence", "fence", "use", None),
 94: ("ceiling-drywall-hole-before-repair", "Hole in a wall near the ceiling before drywall repair", "drywall", "use", None),
 95: ("wood-gate-with-text", "Wood fence gate, with keyword text", "fence", "text", None),
 96: ("deck-stairs-worn-before", "Worn deck stairs before restoration", "deck", "use", None),
 97: ("lattice-fence-new-installation", "New lattice-top fence along a yard", "fence", "use", ("top", .17)),
 98: ("french-doors-frame-repair-with-text", "French doors after frame repair, with caption text", "other", "text", None),
 99: ("lattice-fence-and-gate-new", "New lattice-top wood fence with a gate", "fence", "use", None),
 100: ("weathered-gate-with-text", "Weathered wood gate, with keyword text", "fence", "text", None),
 101: ("lattice-top-fence-new-run", "Long run of new lattice-top wood fence", "fence", "use", None),
 102: ("weathered-picket-fence-small", "Weathered wood fence", "fence", "use", None),
 103: ("balcony-and-french-doors-painted", "Balcony balustrade and French doors after caulking and painting", "painting", "use", ("top", 0.21)),
 104: ("painting-ceiling-roller-apartment", "Painter rolling a ceiling with furniture covered in plastic", "painting", "use", None),
 105: ("wood-deck-power-washed-stained", "Wood deck and railing after power washing and staining", "deck", "use", None),
 106: ("fence-stain-before-and-after", "Wood fence half stained, showing before and after", "fence", "use", None),
 107: ("new-picket-fence-and-gate", "New wood picket fence with a gate", "fence", "use", None),
 108: ("deck-power-washing-in-progress", "Worker power washing a second-story wood deck", "deck", "use", None),
}

def main():
    os.makedirs(OUT, exist_ok=True)
    files = {int(os.path.splitext(f)[0]): f for f in os.listdir(SRC) if os.path.splitext(f)[0].isdigit()}
    missing = sorted(set(files) - set(P)) + sorted(set(P) - set(files))
    if missing:
        sys.exit(f"manifest/file mismatch: {missing}")
    names = [v[0] for v in P.values()]
    assert len(names) == len(set(names)), "duplicate names"
    rows = []
    for n in sorted(P):
        name, alt, service, status, crop = P[n]
        w = h = ""
        if status == "use":
            im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, files[n]))).convert("RGB")
            if crop:
                W, H = im.size
                if crop[0] == "top":
                    im = im.crop((0, int(H * crop[1]), W, H))
                else:
                    im = im.crop((0, int(H * crop[1]), W, int(H * crop[2])))
            im.thumbnail((1600, 1600))
            im.save(os.path.join(OUT, name + ".webp"), "WEBP", quality=80, method=6)
            w, h = im.size
        rows.append({"source": files[n], "name": name + ".webp", "alt": alt, "service": service,
                     "status": status, "cropped": "yes" if crop else "", "width": w, "height": h})
    with open(os.path.join(SRC, "manifest.csv"), "w", newline="", encoding="utf-8") as fh:
        wr = csv.DictWriter(fh, fieldnames=list(rows[0]))
        wr.writeheader(); wr.writerows(rows)
    from collections import Counter
    print(Counter(r["status"] for r in rows))
    print(Counter(r["service"] for r in rows if r["status"] == "use"))

if __name__ == "__main__":
    main()
