import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { WhatsAppPill } from "@/components/WhatsAppPill";
import { LogoIntro } from "@/components/LogoIntro";
import { ScrollToTop } from "@/components/ScrollToTop";
import { siteConfig } from "@/data/site";

const playfair = Playfair_Display({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: `${siteConfig.brandName} — The Linen Atelier | Pure Indian Flax Linen`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "Premium Indian linen brand crafting stonewashed 180 GSM bedsheets, waffle bath linen, duvets, quilts, and hospitality linen.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.brandName,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-espresso linen-grain">
        <CartProvider>
          <ScrollToTop />
          <LogoIntro />
          <Header />
          <CartDrawer />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppPill />
        </CartProvider>
      </body>
    </html>
  );
}
