# RINEN — Placeholders & Client-Supplied Assets

Because `/brand` and `/reference` were not present at build time, the following placeholders are used and must be replaced with Rinen's official assets and verified details before launch:

1. **Brand Logo & Wordmark (`src/components/LogoIntro.tsx`, `src/components/Header.tsx`)**
   - Currently uses a typographic `RINEN` SVG wordmark. Replace with Rinen's official SVG logo if a custom mark is supplied.
2. **Product & Category Photography (`public/images/cat-*.svg`)**
   - Currently uses 7 warm-toned editorial SVG placeholders. Replace with high-res WebP/AVIF product photography (4:5 aspect ratio).
3. **Contact, Address & Social Links (`src/data/site.ts`, `src/config/social.ts`)**
   - `legalName`, `email`, `bulkEmail`, `phone`, `address`, `whatsappNumber`, and social media URLs are marked `(Placeholder)`.
4. **Stats, Testimonials & Certifications (`src/data/stats.ts`, `src/app/about/page.tsx`)**
   - Hospitality property count, OEKO-TEX Standard 100 mention, and sample testimonials are marked `(Placeholder)`.
5. **Legal Policies (`src/app/policies/[slug]/page.tsx`)**
   - Privacy, Terms, Shipping, and Cancellation & Refund pages are editable templates. Review with legal counsel before go-live.
