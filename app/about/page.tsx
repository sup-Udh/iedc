import type { Metadata } from "next";
import About from "@/components/about/About";
import "./about.css";

export const metadata: Metadata = {
  title: "About — E-SUMMIT '26",
  description: "The people, philosophy and journey behind E-SUMMIT '26 and the Entrepreneurship Cell, DSCE Bengaluru.",
};

export default function AboutPage() {
  return <About />;
}
