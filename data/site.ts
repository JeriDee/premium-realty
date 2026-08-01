/* ════════════════════════════════════════════════════════════════════════
   SITE CONFIGURATION — WHITE-LABEL REBRANDING
   ────────────────────────────────────────────────────────────────────────
   This file is the single place to rebrand the template.

   ❗ ALL VALUES BELOW ARE PLACEHOLDERS.
   No real company names, phone numbers, emails, addresses or URLs are
   used anywhere in this project. Replace every value below with your own.
   ════════════════════════════════════════════════════════════════════════ */

export const site = {
  /* Branding — replace with your company name */
  name: "No Name Realty",
  legalName: "No Name Realty",

  /* Used in the navbar lockup, e.g. "NO NAME REALTY" */
  shortName: "No Name Realty",
  brandMark: "N",

  /* Marketing copy */
  tagline: "Luxury Real Estate",
  description:
    "Discover exceptional homes, luxury apartments and investment opportunities across Nigeria's finest addresses.",

  /* Website URL (used for metadata / sitemap) */
  url: "https://your-domain.example.com",

  /* ── Contact placeholders ─────────────────────────────── */
  phone: "+234 800 000 0000",
  phoneDisplay: "+234 800 000 0000",
  whatsappNumber: "2348000000000", // international format, no "+"
  whatsappMessage:
    "Hello, I found you through your website and I'd like to enquire about a property.",
  email: "hello@yourcompany.example.com",
  address: "12 Example Crescent, Ikoyi, Lagos, Nigeria",
  hours: "Mon – Sat: 9:00am – 6:00pm",

  /* ── Google Maps embed ──────────────────────────────────
     Replace with your own embed URL (Share → Embed a map → copy iframe src).
     This placeholder renders a generic Lagos map.                          */
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Lagos%2C%20Nigeria&t=&z=11&ie=UTF8&iwloc=&output=embed",

  /* ── Social media placeholders ────────────────────────── */
  social: {
    instagram: "https://instagram.com/your-handle",
    facebook: "https://facebook.com/your-page",
    twitter: "https://x.com/your-handle",
    linkedin: "https://linkedin.com/company/your-page",
  },

  /* ── AI Assistant (Chatbase) ────────────────────────────
     Your live Chatbase widget id lives here. To swap bots,
     replace the id below with the new one (Settings → Widget
     → "Chatbot Id" in Chatbase).                                    */
  chatbaseWidgetId: "mrD-Uh6klVJJjl3f9UfmJ",

  /* ── Navigation ───────────────────────────────────────── */
  nav: [
    { label: "Home", href: "/" },
    { label: "Properties", href: "/properties" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] as const,
};

export type Site = typeof site;
