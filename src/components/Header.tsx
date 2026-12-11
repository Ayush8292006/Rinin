"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { siteConfig } from "@/data/site";

const navLinks = [
  { href: "/shop", label: "Collection" },
  { href: "/about", label: "About Us" },
  { href: "/wholesale", label: "Wholesale" },
  { href: "/track-order", label: "Track Order" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { totalItems, openCart } = useCart();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome =
    pathname === "/" ||
    pathname === "/contact" ||
    pathname === "/wholesale" ||
    pathname === "/faq" ||
    pathname === "/track-order";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 40);
      if (currentY > 120 && currentY > lastY) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastY = currentY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
    }
  };

  if (pathname?.startsWith("/admin")) return null;

  return (
    <>
      <header
        className={`fixed top-4 sm:top-6 left-4 right-4 z-50 transition-all duration-300 ${
          hidden ? "-translate-y-28 opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        <div
          className={`mx-auto max-w-5xl rounded-full px-5 sm:px-7 h-14 sm:h-15 flex items-center justify-between gap-4 transition-all duration-300 ${
            scrolled || !isHome
              ? "glass-capsule-scrolled text-espresso"
              : "glass-capsule text-ivory"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            className="font-serif text-xl sm:text-2xl tracking-[0.22em] font-semibold"
          >
            {siteConfig.brandName}
          </Link>

          {/* Desktop Nav */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-6 text-xs tracking-[0.06em]"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:opacity-75 transition-opacity py-1"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search products"
              className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-ivory/15 transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open cart (${totalItems} items)`}
              className="relative w-10 h-10 rounded-full flex items-center justify-center hover:bg-ivory/15 transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              {totalItems > 0 && (
                <span className="absolute top-1 right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-terracotta text-ivory text-[10px] font-medium flex items-center justify-center tabular-nums">
                  {totalItems}
                </span>
              )}
            </button>

            <Link
              href="/contact#bulk"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-full bg-terracotta text-ivory text-xs tracking-[0.08em] hover:bg-terracotta-light transition-colors"
            >
              Get Quote →
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center hover:bg-ivory/15 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Inline Search Bar */}
        {searchOpen && (
          <div className="border-t border-espresso/10 bg-ivory/95 backdrop-blur-md px-5 py-3">
            <form
              onSubmit={handleSearch}
              className="mx-auto max-w-2xl flex items-center gap-3"
            >
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search bedsheets, bath linen, 180 GSM..."
                autoFocus
                className="flex-1 rounded-full bg-sand-light/70 border border-espresso/15 px-5 py-2.5 text-sm text-espresso placeholder:text-espresso/50 focus:outline-none focus:border-terracotta"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-espresso text-ivory text-xs uppercase tracking-[0.14em]"
              >
                Search
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Mobile Full-Screen Overlay Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[70] bg-espresso text-ivory flex flex-col justify-between p-6 sm:p-10">
          <div className="flex items-center justify-between">
            <span className="font-serif text-2xl tracking-[0.22em]">
              {siteConfig.brandName}
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="w-11 h-11 rounded-full border border-ivory/20 flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-5 my-auto">
            {navLinks.map((link, idx) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-serif text-3xl sm:text-4xl text-ivory hover:text-sand transition-colors flex items-baseline gap-4"
              >
                <span className="text-xs font-sans text-gold tracking-[0.2em]">
                  0{idx + 1}
                </span>
                <span>{link.label}</span>
              </Link>
            ))}
          </nav>

          <div className="pt-6 border-t border-ivory/15 flex flex-col gap-3">
            <Link
              href="/contact#bulk"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center py-3.5 rounded-full bg-terracotta text-ivory text-xs uppercase tracking-[0.16em]"
            >
              Request Bulk Quote
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
