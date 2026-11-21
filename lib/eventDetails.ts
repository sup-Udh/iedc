export type Fx = "aurora" | "bars" | "dominoes" | "pulse" | "spot" | "network" | "zigzag" | "grid";

export type EventDetail = {
  fx: Fx;
  /** accent colour used by the modal for this event */
  accent: string;
  kind: string;
  desc: string;
  points?: string[];
  venue?: string;
  team?: string;
  contacts?: { name: string; phone: string }[];
  form?: string;
};

/** keyed by EventItem.n. Anything missing simply isn't shown in the dialog. */
export const DETAILS: Record<string, EventDetail> = {
  "01": { fx: "aurora", accent: "#f2f5d8", kind: "Opening Ceremony", desc: "Teams assemble, the summit is inaugurated and the three-day table is set." },
  "02": {
    fx: "spot", accent: "#e5d7c5", kind: "Keynote", desc: "A headline speaker takes the stage to open the afternoon.",
    form: "https://docs.google.com/forms/d/e/1FAIpQLSe2utPaWCyopIf-5akuqcdiFbGmINaP7M31_UnNk7FqD5FzcQ/viewform",
  },
  "03": {
    fx: "bars", accent: "#f0c987", kind: "Live Auction", desc: "Back startups, bid against rival teams and build the winning portfolio.",
    form: "https://docs.google.com/forms/d/e/1FAIpQLScgzjcRqKMefXeya6-l-cZ2XLO_UfSd7NIyKO_mU-3iboGTdw/viewform",
  },
  "04": {
    fx: "spot", accent: "#e8c9a0", kind: "Courtroom Simulation",
    desc: "Startup disputes put on trial. Argue the case, cross-examine and win the verdict.",
    form: "https://docs.google.com/forms/d/e/1FAIpQLSfrwZWbqW-jIJEPnBikK-ihF4nk8FWnqx94uM-eIYdDi1QHbw/viewform?usp=publish-editor",
  },
  "05": {
    fx: "pulse", accent: "#ff9aa8", kind: "Casino-Inspired Puzzle Competition",
    desc: "Think you can outsmart the house? A thrilling, casino-inspired puzzle competition packed with logic, pattern recognition and code-solving across three high-stakes rounds. Manage your team's virtual chip balance, crack hidden rules and finish with the highest score to win.",
    points: ["Three high-stakes rounds", "Manage your team's virtual chip balance", "Crack hidden rules, finish with the top score"],
    contacts: [
      { name: "Mitanshu", phone: "9417433694" },
      { name: "Akshatanjali", phone: "6366349633" },
    ],
    form: "https://docs.google.com/forms/d/e/1FAIpQLSe5IbxDNSjPxNm2ZmuYJBc0TEuoc8y62j1Gdfv4Lhyw_N66fA/viewform?usp=publish-editor",
  },
  "06": {
    fx: "bars", accent: "#9fe3c0", kind: "Trading Competition",
    desc: "Read the market, place your trades and out-earn every other desk.",
    form: "https://docs.google.com/forms/d/e/1FAIpQLSdn3jIdM79Tj0zV32mBC7ucdDKHEoeuxeWZ1d6DE57uDXnMlA/viewform?usp=header",
  },
  "07": {
    fx: "pulse", accent: "#ffb089", kind: "Sales Lab",
    desc: "Ninety seconds. One buyer. Close or get cut.",
    form: "https://docs.google.com/forms/d/e/1FAIpQLSeSv5UY5CNsYAae9fh023m3Zy2CnmxNun1hmD4PcaclaoQMcg/viewform?usp=publish-editor",
  },
  "08": {
    fx: "network", accent: "#c9b6ff", kind: "Networking",
    desc: "Speed-matching for builders, operators and the first believers.",
    form: "https://docs.google.com/forms/d/e/1FAIpQLSdXfnOviha_PKdQ8Xe_uBrFJlqBdRvgS7pvPqxRFE3QhTKm6g/viewform?usp=publish-editor",
  },
  "09": {
    fx: "grid", accent: "#a8d8ff", kind: "Workshop", desc: "A hands-on working session led by industry practitioners.",
    form: "https://docs.google.com/forms/d/e/1FAIpQLSe0igzdxkXDHUv1EiSs9wvL7vOo1ZA_XpPfDs2qmy4DKEbykA/viewform?usp=sharing&ouid=108081463918909082633",
  },
  "10": {
    fx: "dominoes", accent: "#ffd37a", kind: "Startup Simulation",
    desc: "One move changes everything. Step into a startup team, manage your budget, tackle unexpected challenges and make decisions that take your startup to the top or bring it crashing down.",
    points: ["Team-based startup simulation", "Manage a budget under pressure", "Every move has a consequence"],
    form: "https://docs.google.com/forms/d/e/1FAIpQLSeGQQ9tcpVgKc-GxwLILVF8dP3oeSR2vkFDJN_Fn5901jRu6Q/viewform?usp=sharing&ouid=114228730105080655815",
  },
  "11": { fx: "spot", accent: "#e5d7c5", kind: "Panel", desc: "Founders and investors on the record, answering the hard questions." },
  "12": {
    fx: "bars", accent: "#8ff0b0", kind: "Live Market Simulation",
    desc: "Your team gets serious capital and one job: run the streets and own the market. Undercut rivals, dodge market shocks and capture the customers. The money is fake, the competition is real.",
    points: ["No business degree required", "Out-think, outsell, outlast", "One team walks away as CEO of the Year"],
    venue: "CD Sagar Building 10",
    form: "https://docs.google.com/forms/d/e/1FAIpQLSePkktMaXpqY-dFeWxiLHqPpSifarUj1ZZAn5salek1dn65Jg/viewform?usp=sharing&ouid=114228730105080655815",
  },
  "13": {
    fx: "grid", accent: "#e5d7c5", kind: "Corporate Simulation & Business Strategy",
    desc: "Step into the shoes of a corporate decision-maker. Represent real-world companies, analyse business challenges, defend strategic decisions, challenge industry rivals and pitch strategies to drive growth.",
    points: ["Represent a real company", "Defend decisions, challenge rivals", "Think like a leader"],
    contacts: [
      { name: "Akshtanjali", phone: "6366349633" },
      { name: "Shashwat", phone: "7032521777" },
      { name: "Paninee", phone: "8797077437" },
    ],
    form: "https://docs.google.com/forms/d/e/1FAIpQLSfRky7huAl6q6zpBqcpqUNylBPiH5bkGgOB8BJj4q21xDQp_w/viewform?usp=sharing&ouid=114228730105080655815",
  },
  "14": {
    fx: "aurora", accent: "#f2f5d8", kind: "Master Class", desc: "An in-depth session with Amit on building and scaling.",
    form: "https://docs.google.com/forms/d/1IjRFgK_k31qdU7gatZ6Y56ws61cOj8esT2fjpEBYyqE/viewform",
  },
  "15": {
    fx: "network", accent: "#9fe3c0", kind: "Competitive Tournament",
    desc: "Lock in your squad and dominate the lobby! Test your tactical gameplay and team synergy in our official competitive tournament. Battle through high-pressure Best-of-1 matches, secure your Round Difference and fight your way to the on-site finals to be crowned Tournament Champions.",
    points: ["Best-of-1 matches", "Secure your Round Difference", "On-site finals, crowned Tournament Champions"],
    contacts: [
      { name: "Mitanshu", phone: "9417433694" },
      { name: "Akshatanjali", phone: "6366349633" },
    ],
    form: "https://docs.google.com/forms/d/e/1FAIpQLSfmlyTEUSmOH48Hoigsp_nlo0umGCe515MeX1m6GUgnQbVi9g/viewform?usp=publish-editor",
  },
  "16": {
    fx: "zigzag", accent: "#ff8f8f", kind: "Startup Failure Analysis & Turnaround",
    desc: "Ever wondered if you could save a failed startup? Analyse real startup failures, redesign their business model and pitch your revival strategy to a panel of judges.",
    points: ["Analyse real startup failures", "Redesign the business model", "Pitch your revival to the judges"],
    contacts: [
      { name: "Aarshi", phone: "9234352571" },
      { name: "Gouri", phone: "8317344690" },
      { name: "Akshtanjali", phone: "6366349633" },
    ],
    form: "https://docs.google.com/forms/d/e/1FAIpQLSfaKNCVoi0rgY_IcKx6Yw9yAciiMfWCvAl2bPYKvnh1fS-C7g/viewform?usp=sharing&ouid=10712835195626287911",
  },
  "17": {
    fx: "spot", accent: "#e5d7c5", kind: "CEO Session", desc: "An intimate conversation with a CEO. Bring your questions.",
    form: "https://docs.google.com/forms/d/1lZOjPcuZ6qvNqlwm7N0RPonS1AleCQfXFKIFiMVW1Xw/viewform?edit_requested=true",
  },
  "18": { fx: "aurora", accent: "#f2f5d8", kind: "Closing", desc: "Vote of thanks, results and the valedictory to close the summit." },
};
