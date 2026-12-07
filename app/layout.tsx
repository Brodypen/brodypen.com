import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import Starfield from "@/components/Starfield";
import Cursor from "@/components/Cursor";
import DonutRain from "@/components/DonutRain";
import Dock from "@/components/Dock";
import { site } from "@/content/site";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", weight: ["500", "700", "800"] });
const sans = Geist({ subsets: ["latin"], variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Brody Pen", template: "%s · Brody Pen" },
  description: site.hero.intro.join(" "),
  openGraph: { title: "Brody Pen", description: site.hero.intro[0], url: site.url, siteName: "brodypen.com", locale: "en_US", type: "website" },
  twitter: { card: "summary_large_image" },
  alternates: { types: { "application/rss+xml": "/rss.xml" } },
};

export const viewport: Viewport = { themeColor: "#0d0a24" };

// Set the saved theme before first paint so there's no flash.
const themeScript = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="nebula" suppressHydrationWarning className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] btn btn-primary">
          Skip to content
        </a>
        <div className="nebula" aria-hidden />
        <Starfield />
        <main id="main">{children}</main>
        <Dock />
        <DonutRain />
        <Cursor />
      </body>
    </html>
  );
}
