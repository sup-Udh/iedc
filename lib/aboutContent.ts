// ─────────────────────────────────────────────────────────────
// EDIT ME — all copy, people, links and placeholders for /about.
// Summit history comes from "previous summit.txt". Founder roles/bios,
// social links and contact details are still placeholders.
// ─────────────────────────────────────────────────────────────

export const ORG = {
  short: "E-SUMMIT '26",
  cell: "Innovation & Entrepreneurship Development Cell",
  abbr: "IEDC",
  college: "Dayananda Sagar College of Engineering",
  city: "Bengaluru",
  est: "2022", // first summit on record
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

export const PHILOSOPHY = [
  { line: "Think big.", note: "Start with the version nobody dares to say aloud." },
  { line: "Question everything.", note: "Assumptions are only borrowed beliefs." },
  { line: "Build what's next.", note: "Ideas count once they exist." },
];

export const MISSION =
  "To foster a culture of entrepreneurship, curiosity and collaboration by creating opportunities for people to explore ideas, learn and build.";
export const VISION =
  "To inspire the next generation of entrepreneurs and innovators through an ecosystem built on creativity, knowledge and meaningful connections.";

export type SummitItem = { t: string; d?: string; m?: string };
export type SummitGroup = { title: string; items: SummitItem[]; chips?: boolean };
export type Summit = {
  year: string;
  label: string;
  dates: string;
  stats: { n: string; l: string }[];
  text: string[];
  groups: SummitGroup[];
  note?: string;
};

/** chronological: rendered top to bottom as the journey */
export const SUMMITS: Summit[] = [
  {
    year: "2022",
    label: "E-SUMMIT '22",
    dates: "15–16 June 2022 · 2 days",
    stats: [
      { n: "~1,800", l: "Footfall" },
      { n: "64,000", l: "Impressions" },
      { n: "700+", l: "At speaker sessions" },
    ],
    text: [
      "The inauguration began at 9:00 AM on 15 June with Guest of Honour Mr. Roshan Ray, alumnus, founder of Seed Paper India and Shark Tank India finalist, in the presence of Dr. C P S Prakash (Principal, DSCE), Dr. Galiswamy (Secretary, DSI) and Dr. Suma V (Faculty Coordinator, IEDC-DSCE).",
      "A two-day entrepreneurial mega-fest that drew students from DSCE and colleges across Bangalore into entrepreneurship and leadership-building activities.",
    ],
    groups: [
      {
        title: "Speaker sessions · Day 1 · PC Sagar Auditorium",
        items: [
          { t: "Roshan Ray", d: "Founder, Seed Paper India · Shark Tank India finalist · alumnus", m: "10:00 AM" },
          { t: "Mukesh Kumar", d: "Founder, Digitafly.com · VP, BridgeLabz · alumnus", m: "11:05 AM" },
        ],
      },
      {
        title: "Interview sessions · Day 2",
        items: [
          { t: "Aura with Author", d: "Sandhya Mendonca, founder of Raintree Media, TEDx speaker and author of ‘Disrupt and Conquer’" },
          { t: "Assemble with Avalon", d: "Shashank Udupa (COO) and Abhinav Arora (CMO), Avalon Labs", m: "3:30 PM" },
        ],
      },
      {
        title: "Workshops",
        items: [
          { t: "Web 3.0 / NFT", d: "Mr. Sagar, MKTM Pvt. Ltd. Blockchain basics and minting your own NFT" },
          { t: "Crypto", d: "Mr. Gautam, Crypto Capable. How crypto works and ways to mine it" },
          { t: "Digital Marketing", d: "Powered by Axon Labs. Ad craft, email writing, social media" },
          { t: "Stock Market", d: "Sponsored by Anastrat. Trading vs investing, reading candles" },
        ],
      },
      {
        title: "Activities · participants",
        items: [
          { t: "IPL Auctions", m: "88" },
          { t: "Squid Games", m: "78" },
          { t: "Hunterpreneur", m: "75" },
          { t: "Gangs of Wasseypur", m: "60" },
          { t: "Hunger Games", m: "58" },
          { t: "Harry Potter", m: "53" },
          { t: "NFT", m: "51" },
          { t: "Shark’s Den", m: "35" },
          { t: "Mockstock", m: "22" },
        ],
      },
    ],
    note: "Startup Expo: a platform for early-stage startups to showcase products and build connections.",
  },
  {
    year: "2023",
    label: "E-SUMMIT '23",
    dates: "13–15 December 2023 · 3 days",
    stats: [{ n: "800", l: "Participants" }, { n: "3", l: "Days" }],
    text: [
      "IEDC, DSCE hosted E-Summit ’23 as a mega-event of workshops, panel discussions and hands-on training sessions on critical and creative thinking, alongside competitions built to bring out the innovation and entrepreneurship qualities in students.",
      "800 participants took part, and many went home with prizes and memories for a lifetime.",
    ],
    groups: [
      { title: "Format", chips: true, items: [{ t: "Workshops" }, { t: "Panel discussions" }, { t: "Hands-on training" }, { t: "Competitions" }] },
    ],
  },
  {
    year: "2024",
    label: "E-SUMMIT '24",
    dates: "2–5 December 2024",
    stats: [{ n: "1,200+", l: "Participants" }, { n: "8", l: "Competitions & events" }],
    text: [
      "A flagship event by IEDC bringing students, faculty and industry leaders together to foster entrepreneurial spirit at DSCE. Discussions, workshops and competitions ran across the summit, which opened on 2 December with key speakers.",
      "Several student entrepreneurs registered their startups at the summit.",
    ],
    groups: [
      {
        title: "Inaugural speakers",
        items: [
          { t: "Sam Jaikumar", d: "Ministry of Education Innovation Cell" },
          { t: "Ashik S V", d: "Alumnus · founder, Panjuli Labs" },
        ],
      },
      {
        title: "Talks & workshops",
        items: [
          { t: "Mayank B. Nagori", d: "Founder, Gud Gum. Talk on the entrepreneurial journey" },
          { t: "Biraja Rout", d: "CEO, Biggies Burger. Talk on the entrepreneurial journey" },
          { t: "Salman Qureshi", d: "Zerodha. Personal finance workshop" },
          { t: "Pavan Soni", d: "IIM Bangalore. Design thinking workshop" },
        ],
      },
      {
        title: "Competitions & events",
        chips: true,
        items: [
          { t: "Mockstock" }, { t: "IPL Auctions" }, { t: "Blitz’24 Hackathon" }, { t: "Valorant" },
          { t: "Corporate Strategy Challenge" }, { t: "Junior Carnival" }, { t: "Internship Gateway" }, { t: "Pitch Perfected" },
        ],
      },
      {
        title: "Student startups registered",
        items: [
          { t: "Tilak Sagar", d: "7th Sem, BT" },
          { t: "Omkar Rajesh", d: "7th Sem, CSD" },
          { t: "Kaasif Miraj", d: "7th Sem, AIML" },
          { t: "Kaustubh Kulkarni", d: "5th Sem, ECE" },
        ],
      },
    ],
  },
  {
    year: "2025",
    label: "E-SUMMIT '25",
    dates: "The 2025 edition",
    stats: [{ n: "500+", l: "Students" }, { n: "5", l: "Competitions" }],
    text: [
      "A dynamic platform for presenting ideas that turn existing challenges into opportunities for positive change. Over 500 students showcased startup ideas and entrepreneurial solutions.",
      "Competitions were designed to sharpen idea pitching, strategic thinking, branding and business acumen. Winners received certificates and tokens of appreciation.",
    ],
    groups: [
      { title: "Competitions", chips: true, items: [{ t: "Pitch Perfected" }, { t: "Budget Bingo" }, { t: "Brand It Better" }, { t: "Trading Verse" }, { t: "Startup Auction" }] },
    ],
  },
  {
    year: "2026",
    label: "E-SUMMIT '26",
    dates: "01–03 December 2026 · Bengaluru",
    stats: [{ n: "3", l: "Days" }, { n: "18", l: "Sessions" }],
    text: ["The Investor’s Table. Three days of pitches, simulations, speakers and a seat for everyone who wants to build."],
    groups: [],
  },
];

/** logos live in /public/sponsors (cropped from sponsers.jpg) */
export const SPONSORS = [
  { name: "Zerodha", logo: "/sponsors/zerodha.png" },
  { name: "GeeksforGeeks", logo: "/sponsors/geeksforgeeks.png" },
  { name: "EKSA", logo: "/sponsors/eksa.png" },
  { name: "Plum", logo: "/sponsors/plum.png" },
  { name: "Starbucks", logo: "/sponsors/starbucks.png" },
  { name: "Pizza Hut", logo: "/sponsors/pizza-hut.png" },
  { name: "India Sweet House", logo: "/sponsors/india-sweet-house.png" },
  { name: "Unibic", logo: "/sponsors/unibic.png" },
  { name: "The Body Shop", logo: "/sponsors/the-body-shop.png" },
  { name: "Scuzo Dessert Café", logo: "/sponsors/scuzo.png" },
  { name: "Under25", logo: "/sponsors/under25.png" },
  { name: "Monster Energy", logo: "/sponsors/monster-energy.png" },
  { name: "Bounce", logo: "/sponsors/bounce.png" },
];

/** 2022 sponsors from the summit report, plus the organisations behind our speakers, workshop hosts and guests */
export const PARTNERS = [
  { name: "Stockgrow", role: "Event sponsor", year: "’22" },
  { name: "Axon Labs", role: "Workshop sponsor", year: "’22" },
  { name: "Anastrat", role: "Workshop sponsor", year: "’22" },
  { name: "Seed Paper India", role: "Guest of Honour", year: "’22" },
  { name: "Avalon Labs", role: "Speaker session", year: "’22" },
  { name: "Raintree Media", role: "Speaker session", year: "’22" },
  { name: "BridgeLabz", role: "Speaker session", year: "’22" },
  { name: "Digitafly", role: "Speaker session", year: "’22" },
  { name: "MKTM Pvt. Ltd.", role: "Web 3.0 workshop", year: "’22" },
  { name: "Crypto Capable", role: "Crypto workshop", year: "’22" },
  { name: "Zerodha", role: "Finance workshop", year: "’24" },
  { name: "IIM Bangalore", role: "Design thinking", year: "’24" },
  { name: "Ministry of Education Innovation Cell", role: "Inaugural speaker", year: "’24" },
  { name: "Panjuli Labs", role: "Inaugural speaker", year: "’24" },
  { name: "Gud Gum", role: "Founder talk", year: "’24" },
  { name: "Biggies Burger", role: "Founder talk", year: "’24" },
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
  { label: "Philosophy", href: "#philosophy" },
  { label: "Summits", href: "#journey" },
  { label: "Sponsors", href: "#sponsors" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Values", href: "#values" },
];
