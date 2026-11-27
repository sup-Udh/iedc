import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Montserrat } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/Preloader";
import SideScroll from "@/components/SideScroll";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

// Set NEXT_PUBLIC_SITE_URL to the live domain (e.g. https://esummit.example.com) so link previews use absolute URLs.
const SITE =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
const TITLE = "E-SUMMIT '26 — The Investor's Table";
const DESC =
  "Bengaluru • 01–03 Dec 2026 • Three days of pitches, simulations, speakers and competitions. Innovation & Entrepreneurship Development Cell, DSCE.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: TITLE, template: "%s" },
  description: DESC,
  applicationName: "E-SUMMIT '26",
  openGraph: {
    type: "website",
    siteName: "E-SUMMIT '26",
    title: TITLE,
    description: DESC,
    url: "/",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

export const viewport: Viewport = { themeColor: "#632836", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bodoni.variable} ${montserrat.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{document.documentElement.dataset.intro=sessionStorage.getItem('es26-intro')?'done':'play'}catch(e){document.documentElement.dataset.intro='done'}" }} />
        <noscript><style>{".intro{display:none!important}"}</style></noscript>
        <link rel="preload" href="/media/hero.mp4" as="video" type="video/mp4" />
      </head>
      <body>
        <Preloader />
        {children}
        <SideScroll />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
