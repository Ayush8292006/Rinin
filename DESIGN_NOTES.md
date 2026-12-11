# RINEN — Design Notes & Architecture Plan

> **Note on Inputs:** `/reference` and `/brand` were not present in the workspace at project start. All brand copy, product imagery, contact details, certifications, and stats are implemented using clearly marked placeholders in `src/data/*` and catalogued in `PLACEHOLDERS.md` for the client to supply.

---

## 1. Design Direction: "The Linen Atelier"

Rinen is a premium Indian linen brand (bedsheets, bath linen, duvets, quilts, pillows, cushions, and room linen) serving both retail customers and hospitality/bulk buyers.

- **Mood & Restraint:** Quiet, tactile, editorial. Generous ivory whitespace, warm espresso typography, sand secondary surfaces, terracotta primary actions, and gold reserved strictly for hairline rules, numbered section markers (`01 / Collection`), and fine atelier details.
- **Anti-Patterns Avoided:** No pure `#000`/`#fff`, no neon/purple/blue gradients, no glowing orbs, no generic 3-column icon cards, no emojis, no buzzwords ("elevate", "seamless", "cutting-edge"), no sharp rectangles.
- **Typography:**
  - **Display / Editorial Serif:** `Cormorant Garamond` (self-hosted woff2 via `next/font/google`) — high-contrast editorial serif with expressive italics for accent words in headlines.
  - **UI / Body Sans:** `DM Sans` (self-hosted woff2 via `next/font/google`) — clean, legible geometric-humanist sans for specs (TC, GSM, dimensions), pricing, forms, and admin UI.
- **Shape Language:**
  - Arch-topped image masks (`border-radius: 999px 999px 24px 24px`) evoking Indian hospitality doorways/windows.
  - Soft `20px–28px` rounded panels; pill buttons, badges, and inputs (`9999px`).
  - Fabric-swatch product cards with a stitched dashed inner border, hanging tag, and number pill.
- **Signature Motif:** A thin gold/terracotta SVG "thread" line that stitches between sections, draws on scroll, and terminates in a small knot near the footer.
- **Imagery Treatment:** Consistent `4/5` aspect ratio for product cards, warm sand/terracotta colour-grade overlay class so all photography feels like a single studio shoot.

---

## 2. Design Tokens

| Token | Hex | Usage |
|---|---|---|
| `--terracotta` | `#884C42` | Primary CTAs, key accents, active states |
| `--terracotta-light` | `#A66A60` | Hover states, secondary accents |
| `--terracotta-tint` | `#C9A49E` | Subtle borders, tags |
| `--ivory` | `#F5F0E8` | Main background |
| `--sand` | `#D4C0A8` | Secondary surfaces, dividers, hover fills |
| `--espresso` | `#352722` | Primary text, dark full-bleed sections, footer |
| `--gold` | `#B49A69` | Hairlines, small labels, numerals, section markers |

---

## 3. Sitemap

- `/` — Home (Signature Logo Intro, Split Arch Hero, Trust Strip, Brand Intro, Collection Showcase, Best Sellers, Craft Story, Bulk/Hotel Supply Teaser, Stats, Promise/Testimonials, Care/FAQ Teaser, Closing CTA + WhatsApp)
- `/about` — About Us (Brand story, values, timeline, atelier imagery, certification placeholders)
- `/shop` — Shop / Catalog (Category filters, sort, swatch-card grid, search)
- `/shop/[slug]` — Product Detail Page (Gallery, variants: size/colour/TC/GSM/pack, stock status, Add to Cart, Buy Now, specs, care, shipping/returns, related products)
- `/cart` — Cart Page (also accessible via slide-over Cart Drawer)
- `/checkout` — Checkout (Customer details, shipping address, PIN serviceability check, order summary, shipping rate, Razorpay payment)
- `/order/[orderNumber]` — Order Confirmation & Tracking
- `/track-order` — Track My Order (Order ID + phone/email lookup)
- `/contact` — Contact & Bulk Enquiry (Retail contact form + Bulk/Hospitality enquiry form, WhatsApp, address/hours/map placeholders)
- `/policies/privacy`, `/policies/terms`, `/policies/shipping`, `/policies/refund` — Policy pages
- `/admin` — Secure Admin Dashboard (Login, Overview & Sales Dashboard with real DB aggregations + charts + CSV export, Products & Categories, Inventory, Orders & Shiprocket/Razorpay actions, Customers, Enquiries)

---

## 4. Backend Decision

**Selected Approach:** **(a) Node.js Full-Stack — Next.js 15 (App Router) + TypeScript + Prisma ORM**

- **Justification:** The client's HostNip plan supports Node.js + PostgreSQL/MySQL. Next.js App Router provides SSR/ISR for SEO-critical product/category pages, API Route Handlers for Razorpay webhooks, Shiprocket integration, and Admin/Sales endpoints, all in one unified codebase.
- **Database:** Prisma ORM configured with SQLite (`file:./dev.db`) for zero-friction local development & automated testing, and ready to switch to PostgreSQL or MySQL via `DATABASE_URL` in production.
- **Security:** `bcryptjs` password hashing, `jose` signed HTTP-only JWT session cookies for admin, server-side price/stock validation, atomic stock decrements, HMAC-SHA256 Razorpay signature & webhook verification, rate limiting, and honeypot spam protection.

---

## 5. Database Schema (Prisma)

- `User` (id, email, passwordHash, name, role, createdAt)
- `Category` (id, name, slug, description, image, sortOrder, published)
- `Product` (id, name, slug, categoryId, description, specsJson, careInstructions, fabricType, threadCount, gsm, featured, published, seoTitle, seoDescription, imagesJson, createdAt, updatedAt)
- `ProductVariant` (id, productId, sku, name, size, color, packSize, priceInr, compareAtInr, stock, lowStockThreshold)
- `StockAdjustment` (id, variantId, delta, reason, createdBy, createdAt)
- `Customer` (id, name, email, phone, address, city, state, pincode, createdAt)
- `Order` (id, orderNumber, customerId, status, paymentStatus, subtotalInr, shippingInr, totalInr, razorpayOrderId, razorpayPaymentId, shiprocketOrderId, shiprocketShipmentId, awbCode, courierName, trackingUrl, shippingAddressJson, notes, createdAt, updatedAt)
- `OrderItem` (id, orderId, productId, variantId, productName, variantName, sku, quantity, unitPriceInr, totalInr)
- `Refund` (id, orderId, razorpayRefundId, amountInr, reason, status, bankDetailsMasked, createdAt)
- `Enquiry` (id, type `CONTACT | BULK`, name, email, phone, businessType, productInterest, quantity, deliveryCity, message, status, createdAt)

---

## 6. Animation Inventory

- **Desktop (`>= 768px`, non-touch, `prefers-reduced-motion: no-preference`):**
  - Signature Logo Intro (first visit per session via `sessionStorage`, skippable via click/Esc, 00–100 loader counter, curtain lift).
  - Lenis smooth scroll (`lerp: 0.08`) synced with `gsap.ticker` + `ScrollTrigger`.
  - Masked line reveals, arch image inner scale (`1.25 -> 1`) + scrubbed parallax, SVG thread line draw on scroll, pinned Craft Story, horizontal swatch-book collection showcase, velocity-reactive marquee, count-up stats, custom cursor dot+ring.
- **Mobile & Tablet (`< 768px` or touch):**
  - No Lenis, no pinned sections, no horizontal scroll-jacking, no custom cursor, no magnetic buttons.
  - Clean 2-column (mobile) / 3-column (tablet) swatch card grid, light one-time CSS/IntersectionObserver fade-up reveals (`12-16px`, `400ms`), sticky add-to-cart bar on PDPs.
- **Cart / Checkout / Admin:** Calm, fast, zero heavy motion.
