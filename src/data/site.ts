// Single source of truth for business facts shown on the site and in schema.
// Only facts confirmed by Kobi (see project memory) belong here.
// Never add: an MHIC number, "licensed", "bonded", "insured", round-the-clock
// or emergency claims.

export const SITE = {
  name: "Handyman Services Bethesda",
  url: "https://handymanservicesbethesda.com",
  // Client's own number for now; switch to a local call-tracking number ~2026-12-30.
  phone: {
    display: "(800) 304-6716",
    href: "tel:+18003046716",
  },
  email: "handymanservicesbethesda@gmail.com",
  address: {
    street: "6710A Rockledge Dr, Suite 400-412",
    locality: "Bethesda",
    region: "MD",
    postalCode: "20817",
    country: "US",
  },
  // His Google Business Profile (from Kobi, 2026-11-30).
  googlePlaceId: "ChIJo3E-KB67xoER8Q8O9qVgx9Q",
  googleCid: "15332329722320130033",
  // Official Google Maps share-embed for his listing (from the old site), recentered.
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d95000!2d-77.13!3d39.06!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x81c6bb1e283e71a3%3A0xd4c760a5f60e0ff1!2sHandyman%20Services%20Bethesda!5e0!3m2!1sen!2sus!4v1721196994813!5m2!1sen!2sus",
  googleMapsUrl: "https://maps.google.com/?cid=15332329722320130033",
  // Map pin from his Google Business Profile (Kobi, 2026-12-01).
  geo: { latitude: 38.98839905, longitude: -77.08235095 },
  // Profiles the business controls (Kobi, 2026-12-01). Shown in the footer.
  social: [
    { label: "Facebook", url: "https://www.facebook.com/profile.php?id=100069540048167" },
    { label: "X (Twitter)", url: "https://x.com/HandyBethesda" },
  ],
  yearsInBusiness: "10+",
  // Warranty wording approved by Kobi 2026-11-30 (see HOW_IT_WORKS in content.ts).
  laborWarrantyDays: 30,
  // Hours from his Google Business Profile (Kobi, 2026-12-01). Must stay identical to GBP.
  hours: [
    { label: "Monday - Friday", display: "7 AM - 8 PM", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:00", closes: "20:00" },
    { label: "Saturday", display: "8 AM - 6 PM", days: ["Saturday"], opens: "08:00", closes: "18:00" },
    { label: "Sunday", display: "9 AM - 5 PM", days: ["Sunday"], opens: "09:00", closes: "17:00" },
  ],
} as const;

// The site stays hidden from search engines until launch is approved.
// Set SITE_LIVE=true in the hosting environment only after Kobi approves go-live.
export const SITE_LIVE = process.env.SITE_LIVE === "true";
