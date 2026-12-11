"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/site";
import { socialConfig, getWhatsAppUrl } from "@/config/social";

export function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="bg-espresso text-ivory pt-20 pb-12 px-5 sm:px-8 border-t border-gold/20">
      <div className="mx-auto max-w-7xl">
        {/* Top Thread & Brand */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-14 border-b border-ivory/15">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-gold mb-3">
              The Linen Atelier
            </p>
            <Link
              href="/"
              className="font-serif text-4xl sm:text-5xl tracking-[0.22em] text-ivory"
            >
              {siteConfig.brandName}
            </Link>
            <p className="font-serif italic text-sand text-lg mt-2">
              {siteConfig.tagline}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact#bulk"
              className="px-6 py-3 rounded-full bg-terracotta text-ivory text-xs uppercase tracking-[0.16em] hover:bg-terracotta-light transition-colors"
            >
              Hospitality & Bulk
            </Link>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full border border-ivory/25 text-ivory text-xs uppercase tracking-[0.16em] hover:bg-ivory/10 transition-colors"
            >
              WhatsApp Atelier
            </a>
          </div>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 py-14 text-sm">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-gold mb-4">
              Collection
            </p>
            <ul className="space-y-2.5 text-ivory/80">
              <li>
                <Link href="/shop?category=bedsheets" className="hover:text-sand">
                  Bedsheets
                </Link>
              </li>
              <li>
                <Link href="/shop?category=bath-linen" className="hover:text-sand">
                  Bath Linen
                </Link>
              </li>
              <li>
                <Link href="/shop?category=duvets-covers" className="hover:text-sand">
                  Duvets & Covers
                </Link>
              </li>
              <li>
                <Link href="/shop?category=quilts-dohars" className="hover:text-sand">
                  Quilts & Dohars
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-sand">
                  View All Linen
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-gold mb-4">
              Atelier
            </p>
            <ul className="space-y-2.5 text-ivory/80">
              <li>
                <Link href="/about" className="hover:text-sand">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/contact#bulk" className="hover:text-sand">
                  Hotel & Bulk Supply
                </Link>
              </li>
              <li>
                <Link href="/track-order" className="hover:text-sand">
                  Track My Order
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-sand">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-gold mb-4">
              Policies
            </p>
            <ul className="space-y-2.5 text-ivory/80">
              <li>
                <Link href="/policies/shipping" className="hover:text-sand">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/policies/refund" className="hover:text-sand">
                  Cancellation & Refund
                </Link>
              </li>
              <li>
                <Link href="/policies/privacy" className="hover:text-sand">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/policies/terms" className="hover:text-sand">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-gold mb-4">
              Studio
            </p>
            <address className="not-italic text-ivory/75 space-y-1.5 leading-relaxed">
              <p>{siteConfig.address.line1}</p>
              <p>
                {siteConfig.address.city}, {siteConfig.address.state}{" "}
                {siteConfig.address.pincode}
              </p>
              <p className="pt-2">{siteConfig.phone}</p>
              <p>{siteConfig.email}</p>
            </address>
            <div className="flex gap-4 mt-4 text-xs uppercase tracking-[0.14em] text-gold">
              <a
                href={socialConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ivory"
              >
                Instagram
              </a>
              <a
                href={socialConfig.pinterest}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ivory"
              >
                Pinterest
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-ivory/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/55">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights
            reserved.
          </p>
          <p>{siteConfig.gstNote}</p>
        </div>
      </div>
    </footer>
  );
}
