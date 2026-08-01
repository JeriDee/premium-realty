# Premium Real Estate Website Template

A premium, white-label luxury real estate website template for Nigerian real
estate agencies. Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 ·
Framer Motion · Lucide Icons.

> **Note:** All content is placeholder. No real company names, phone numbers,
> emails, logos or addresses are used anywhere in this project.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Rebranding Guide

The template is built to be rebranded from **two files only**:

### 1. `data/site.ts` — brand identity
Replace every placeholder in this file: company name, tagline, phone, email,
address, WhatsApp number, Google Maps embed URL, social links and the
Chatbase widget ID.

### 2. `app/globals.css` — color theme
The luxury palette (deep green / black / white / gold) is defined as raw CSS
variables at the top of the file — the single source of truth for every color
on the site.

### Property content
Replace the fictional portfolio in `data/properties.ts`. Every property needs:
`id, slug, title, price, type, status, location, city, description, bedrooms,
bathrooms, area, yearBuilt, image, gallery, amenities, features, paymentPlan`.
Placeholder images are hosted on Unsplash — swap for your own listings.
`amenities` values map to icons in `components/properties/AmenityIcon.tsx`
(unknown values fall back gracefully).

## Features

- Home, Properties, Single Property, About and Contact pages
- Full property filtering: search, type, bedrooms, location, price, status, sort
- Property detail pages with gallery, overview, features, amenities, payment
  plan, inspection request and related properties
- Floating WhatsApp button + AI assistant widget
  (`components/floating/ChatbaseWidget.tsx`). The Chatbase bot is configured
  in `data/site.ts` → `chatbaseWidgetId` — swap the ID to change bots.
- Inspection and contact forms (connect to your backend / CRM — marked in code)
- Animated sections, count-up statistics and scroll reveals (Framer Motion)
- SEO: metadata, sitemap.xml and robots.txt
- Deploy-ready for Vercel
