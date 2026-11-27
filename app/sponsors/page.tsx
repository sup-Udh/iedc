import type { Metadata } from "next";
import SponsorsPage from "@/components/sponsors/SponsorsPage";
import "./sponsors.css";

export const metadata: Metadata = {
  title: "Sponsors — E-SUMMIT '26",
  description: "The brands and partners backing E-SUMMIT '26, Bengaluru, 01–03 Dec 2026.",
  openGraph: { title: "Sponsors — E-SUMMIT '26", description: "The brands and partners backing E-SUMMIT '26.", url: "/sponsors" },
};

export default function Page() {
  return <SponsorsPage />;
}
