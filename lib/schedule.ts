export type SlotId = "am" | "am1" | "am2" | "pm";
export type DayLabel = "DAY 01" | "DAY 02" | "DAY 03";

export type EventItem = {
  n: string;
  day: DayLabel;
  slot: SlotId;
  tag: string;
  title: string;
  blurb?: string;
  /** shown on the hero's horizontal card rail */
  hero?: boolean;
};

/** Time slots from the official timetable sheet (1:00 – 2:00 PM is lunch every day). */
export const SLOTS: Record<SlotId, { time: string; start: string; end: string; part: string }> = {
  am: { time: "9:00 AM – 1:00 PM", start: "9:00", end: "1:00 PM", part: "MORNING" },
  am1: { time: "9:00 – 11:00 AM", start: "9:00", end: "11:00 AM", part: "MORNING" },
  am2: { time: "11:00 AM – 1:00 PM", start: "11:00", end: "1:00 PM", part: "LATE MORNING" },
  pm: { time: "2:00 – 4:00 PM", start: "2:00", end: "4:00 PM", part: "AFTERNOON" },
};

const e = (n: number, day: DayLabel, slot: SlotId, title: string, extra: Partial<EventItem> = {}): EventItem => ({
  n: String(n).padStart(2, "0"),
  day,
  slot,
  tag: SLOTS[slot].part,
  title,
  hero: true,
  ...extra,
});

export const EVENTS: EventItem[] = [
  // ---- Day 1 ----
  e(1, "DAY 01", "am", "Team Assembly and Inauguration", { tag: "OPENING", hero: false }),
  e(2, "DAY 01", "pm", "Speaker Session", { tag: "SPEAKER" }),
  e(3, "DAY 01", "pm", "Startup Auction"),
  e(4, "DAY 01", "pm", "Courtroom Verdict"),
  // ---- Day 2 ----
  e(5, "DAY 02", "am1", "The House is Lying", { tag: "PITCH ARENA", blurb: "Founders defend numbers the room is trained to doubt." }),
  e(6, "DAY 02", "am1", "Trade Crusade"),
  e(7, "DAY 02", "am1", "Sales Showdown", { tag: "SALES LAB", blurb: "Ninety seconds. One buyer. Close or get cut." }),
  e(8, "DAY 02", "am2", "Co-founder Hunt", { tag: "NETWORKING", blurb: "Speed-matching for builders, operators and the first believers." }),
  e(9, "DAY 02", "am2", "Workshop", { tag: "WORKSHOP" }),
  e(10, "DAY 02", "am2", "The Domino Effect"),
  e(11, "DAY 02", "pm", "Panel Discussion", { tag: "PANEL" }),
  e(12, "DAY 02", "pm", "Profit Panic"),
  // ---- Day 3 ----
  e(13, "DAY 03", "am1", "Corporate Roundtable", { tag: "ROUNDTABLE" }),
  e(14, "DAY 03", "am1", "Master Class [Amit]", { tag: "MASTER CLASS" }),
  e(15, "DAY 03", "am2", "Pivot and Plant"),
  e(16, "DAY 03", "am2", "The Risk Reward", { tag: "CAPITAL", blurb: "Live term-sheet negotiation against institutional capital." }),
  e(17, "DAY 03", "am2", "Coffee with CEO", { tag: "CEO SESSION" }),
  e(18, "DAY 03", "pm", "Vote of Thanks and Valedictory", { tag: "CLOSING", hero: false }),
];

export const HERO_EVENTS = EVENTS.filter((x) => x.hero);

export const DAYS = [
  { id: "day-1", label: "DAY 01", num: "1", date: "01 DEC", weekday: "TUESDAY", theme: "The Opening Bets" },
  { id: "day-2", label: "DAY 02", num: "2", date: "02 DEC", weekday: "WEDNESDAY", theme: "The Raise" },
  { id: "day-3", label: "DAY 03", num: "3", date: "03 DEC", weekday: "THURSDAY", theme: "The Close" },
] as const;
