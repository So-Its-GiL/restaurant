import type { Metadata, Viewport } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://ano-concepts.com"),
  title: { default: "año | Restaurant & Bar Consulting", template: "año | %s" },
  description:
    "año is a Philippines-based boutique restaurant & bar consultancy: strategic reports, branding, concept creation and pre-opening technical services.",
  openGraph: {
    title: "año | Restaurant & Bar Consulting",
    description: "Boutique restaurant & bar consultancy bringing your vision to life with expertise, creativity, and passion for hospitality.",
    images: ["/img/crops/hero.webp"],
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0d3228" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/weiss.otf" as="font" type="font/otf" crossOrigin="" />
        <link rel="preload" href="/fonts/woodland.otf" as="font" type="font/otf" crossOrigin="" />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
