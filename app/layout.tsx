import type { Metadata } from "next";
import { Bodoni_Moda, Montserrat } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/Preloader";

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

export const metadata: Metadata = {
  title: "E-SUMMIT '26 — The Investor's Table",
  description:
    "Bengaluru • 01–03 Dec 2026 • Entrepreneurship Cell, Dayananda Sagar College of Engineering.",
};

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
      </body>
    </html>
  );
}
