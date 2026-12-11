# RINEN — Staging & QA Test Checklist

- [ ] **Intro & Home:** Signature logo intro plays once per session (`sessionStorage`), skippable via click/Esc, reduced-motion fallback works.
- [ ] **Shop & Variants:** Category filters, search, sort, variant selection (size/colour/pack), stock status, and Add to Cart / Buy Now.
- [ ] **Cart & Checkout:** Quantity updates, free-shipping threshold (₹2,999), PIN serviceability check, guest checkout, Razorpay order creation & signature verification.
- [ ] **Webhooks & Edge Cases:** Out-of-stock rejection, payment signature mismatch rejection, duplicate webhook idempotency.
- [ ] **Shiprocket:** Send to Shiprocket from `/admin`, AWB generation, and `/track-order` lookup.
- [ ] **Admin & Sales Dashboard:** Login (`admin@rinen.in`), date-range filter, CSV export, stock adjustment, order cancellation + atomic stock restore + refund, enquiry list.
- [ ] **SEO & Policies:** `/sitemap.xml`, `/robots.txt` (admin/cart/checkout/order disallowed), Product JSON-LD, 404 page, policy pages.
- [ ] **Responsive:** Verified at 360px, 390px, 430px, 768px, 1024px, 1280px, 1440px, 1920px with zero horizontal overflow.
