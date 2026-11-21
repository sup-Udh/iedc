import type { Metadata } from "next";
import About from "@/components/about/About";
import "./about.css";

export const metadata: Metadata = {
  title: "About — E-SUMMIT '26",
  description: "Four past summits, our sponsors and the philosophy behind E-SUMMIT '26 and the Innovation & Entrepreneurship Development Cell, DSCE Bengaluru.",
  openGraph: { title: "About — E-SUMMIT '26", description: "Four past summits, our sponsors and the philosophy behind E-SUMMIT '26.", url: "/about" },
};

export default function AboutPage() {
  return <About />;
}
