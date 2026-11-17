// ─────────────────────────────────────────────────────────────
// EDIT ME — all copy, people, links and placeholders for /about.
// Nothing here is a verified fact unless you replace it: founding
// year, dates, bios and contact details are placeholders.
// ─────────────────────────────────────────────────────────────

export const ORG = {
  short: "E-SUMMIT '26",
  cell: "Entrepreneurship Cell",
  college: "Dayananda Sagar College of Engineering",
  city: "Bengaluru",
  est: "20XX", // ← founding year (placeholder)
};

export const SOCIALS = [
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "YouTube", href: "#" },
];

export const CONTACT = {
  email: "hello@your-domain.com", // ← placeholder
  phone: "+91 00000 00000", // ← placeholder
  address: "Dayananda Sagar College of Engineering, Bengaluru",
};

export const STORY = {
  statement: "We believe great ideas deserve the space to become something real.",
  purpose:
    "To build an environment where ideas can grow, people can connect and possibilities can become reality.",
  columns: [
    "We are a community driven by curiosity, ambition and the belief that innovation begins when people come together.\n\nThrough entrepreneurship, collaboration and meaningful experiences, we aim to create an environment where ideas can grow, people can connect and possibilities can become reality.",
    "We bring together students, founders, mentors, investors and innovators through experiences that encourage experimentation, learning and building.\n\nOur goal is to make entrepreneurship more accessible, collaborative and exciting for the next generation.",
  ],
};

export type Person = {
  name: string; // first name used as the oversized typographic layer
  role: string;
  bio: string;
  social: { label: string; href: string };
  image: string;
  /** object-position for the main crop (keeps the face in frame) */
  focus: string;
  /** object-position + zoom for the secondary crop */
  focus2: string;
  zoom2: number;
};

// Names are taken from the supplied file names (sash.jpg, vansh.jpeg) — replace with full names.
export const PEOPLE: Person[] = [
  {
    name: "Sash",
    role: "Role — edit me",
    bio: "Add a short biography: what they built, why they joined the Entrepreneurship Cell, and what they want people to take away from E-SUMMIT.",
    social: { label: "LinkedIn", href: "#" },
    image: "/founders/sash.jpg",
    focus: "36% 48%",
    focus2: "36% 52%",
    zoom2: 1.7,
  },
  {
    name: "Vansh",
    role: "Role — edit me",
    bio: "Add a short biography: their journey, their focus inside the cell, and the one idea that shaped how the summit works.",
    social: { label: "Instagram", href: "#" },
    image: "/founders/vansh.jpeg",
    focus: "37% 40%",
    focus2: "44% 38%",
    zoom2: 1.9,
  },
];

export const PHILOSOPHY = [
  { line: "Think big.", note: "Start with the version nobody dares to say aloud." },
  { line: "Question everything.", note: "Assumptions are only borrowed beliefs." },
  { line: "Build what's next.", note: "Ideas count once they exist." },
];

export const MISSION =
  "To foster a culture of entrepreneurship, curiosity and collaboration by creating opportunities for people to explore ideas, learn and build.";
export const VISION =
  "To inspire the next generation of entrepreneurs and innovators through an ecosystem built on creativity, knowledge and meaningful connections.";

export const TIMELINE = [
  { year: "20XX", label: "Founding", text: "Placeholder — describe how the Entrepreneurship Cell began.", image: 0 },
  { year: "20XX", label: "Early initiatives", text: "Placeholder — the first workshops, talks and experiments.", image: 1 },
  { year: "20XX", label: "Community growth", text: "Placeholder — how the community of builders expanded.", image: 0 },
  { year: "20XX", label: "Major activities", text: "Placeholder — flagship events and programmes.", image: 1 },
  { year: "2026", label: "E-SUMMIT '26", text: "Bengaluru · 01–03 December 2026 — the Investor's Table.", image: 1 },
];

export const ECOSYSTEM = [
  { id: "founders", name: "Founders", text: "People willing to turn a hunch into a company." },
  { id: "investors", name: "Investors", text: "Capital that backs conviction, not just slides." },
  { id: "students", name: "Students", text: "The curious ones who ask why, then build." },
  { id: "mentors", name: "Mentors", text: "Experience, handed down at exactly the right moment." },
  { id: "innovators", name: "Innovators", text: "Tinkerers turning new ideas into working things." },
  { id: "leaders", name: "Industry Leaders", text: "Operators who know what scale demands." },
  { id: "collaborators", name: "Collaborators", text: "Communities and partners who build alongside us." },
];

export const VALUES = [
  { word: "Curiosity", text: "We start by asking better questions." },
  { word: "Collaboration", text: "Ideas grow faster with more hands on them." },
  { word: "Creativity", text: "Unusual angles are a feature, not a risk." },
  { word: "Initiative", text: "Begin before you feel ready." },
  { word: "Innovation", text: "Make something that did not exist yesterday." },
  { word: "Impact", text: "Measured by what changes, not what is said." },
];

export const MENU = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "#story" },
  { label: "People", href: "#people" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Journey", href: "#journey" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Values", href: "#values" },
];
