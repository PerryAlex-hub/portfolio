import type { WallColor } from "@/lib/machine/core/palette";
import type { Technology } from "./technologies";

export type ScreenMedia =
  | { kind: "page"; src: string; closeUp: string }
  | { kind: "code"; code: string; accent: string };

export type ProjectGroup = "products" | "web" | "hackathons" | "tools";

export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  kind: string;
  group: ProjectGroup;
  summary: string;
  role: string;
  stack: Technology[];
  points: { title: string; text: string }[];
  links: [ProjectLink, ...ProjectLink[]];
  screen: ScreenMedia;
};

export const projects: Project[] = [
  {
    slug: "qademy",
    name: "Qademy",
    kind: "Learning platform",
    group: "products",
    summary:
      "Students upload a lecture and get summaries, quizzes and an AI tutor that has read it. Then they study it together, live. On web, iPhone and Android.",
    role: "Full-stack engineer on the web app, mobile app, backend and admin",
    stack: ["Next.js", "React Native", "Express.js", "PostgreSQL", "Redis"],
    points: [
      {
        title: "A tutor that has read the lecture",
        text: "Uploads are split, embedded and searched by meaning, so every answer comes from the student's own material.",
      },
      {
        title: "Study groups that feel like one room",
        text: "Chat, presence and shared notes update live. Two people can edit the same note without losing a word.",
      },
      {
        title: "Heavy work stays out of the way",
        text: "Converting files and generating questions runs on background queues, so the app stays quick while it happens.",
      },
    ],
    links: [{ label: "Visit Qademy", href: "https://www.qademy.app/" }],
    screen: { kind: "page", src: "/media/qademy.webp", closeUp: "/media/close/qademy.webp" },
  },
  {
    slug: "evexai",
    name: "EvexAI",
    kind: "Hiring platform",
    group: "products",
    summary:
      "Candidates are interviewed by a talking 3D AI interviewer. Recruiters get a clear picture of the person, not just a CV.",
    role: "Full-stack engineer",
    stack: ["Next.js", "Express.js", "Prisma", "WebRTC"],
    points: [
      {
        title: "An interview, not a form",
        text: "The interviewer speaks, listens and follows up in real time, right in the browser.",
      },
      {
        title: "One path from applicant to shortlist",
        text: "Selecting candidates, inviting them by email and scoring their interviews all happen in one place.",
      },
      {
        title: "Matching that keeps up",
        text: "Candidate matching runs in the background, so recruiters can search thousands of profiles without waiting.",
      },
    ],
    links: [{ label: "Visit EvexAI", href: "https://recruiter.evexai.ink/" }],
    screen: { kind: "page", src: "/media/evexai.webp", closeUp: "/media/close/evexai.webp" },
  },
  {
    slug: "tandem",
    name: "Tandem",
    kind: "Collaborative coding rooms",
    group: "tools",
    summary:
      "Share a code and solve a problem together: one editor, one whiteboard, voice, and real test results that everyone sees.",
    role: "Designed and built alone",
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Redis", "Docker"],
    points: [
      {
        title: "Two people, one document",
        text: "The editor and whiteboard use conflict-free data types, so simultaneous edits always end up identical for everyone.",
      },
      {
        title: "Rooms that outlive a server",
        text: "Every update passes through Redis and is saved to PostgreSQL. A room can move between servers, or restart, and carry on.",
      },
      {
        title: "Code that really runs",
        text: "Submissions run in a sandbox against full test sets and are graded in nine languages.",
      },
    ],
    links: [
      { label: "Open Tandem", href: "https://tandem-iota-peach.vercel.app/" },
      { label: "See the code", href: "https://github.com/PerryAlex-hub/Tandem" },
    ],
    screen: { kind: "page", src: "/media/tandem.webp", closeUp: "/media/close/tandem.webp" },
  },
  {
    slug: "vitalscan",
    name: "VitalScan",
    kind: "Cavista Hackathon winner",
    group: "hackathons",
    summary:
      "Estimates signals such as heart rate from a face scan, explains the results and helps people book a doctor.",
    role: "Scanning service and its connection to the app",
    stack: ["Next.js", "Node.js", "Express.js"],
    points: [
      {
        title: "A camera instead of a cuff",
        text: "Tiny colour changes in the skin, picked up by an ordinary camera, are turned into an estimated pulse.",
      },
      {
        title: "Results while you watch",
        text: "Readings stream back to the page during the scan instead of arriving at the end.",
      },
      {
        title: "A next step, not just a number",
        text: "Results are explained in plain language, with a way to book an appointment.",
      },
    ],
    links: [{ label: "Open VitalScan", href: "https://cavista-unik.vercel.app/auth/login" }],
    screen: { kind: "page", src: "/media/vitalscan.webp", closeUp: "/media/close/vitalscan.webp" },
  },
  {
    slug: "speak2page",
    name: "Speak2Page",
    kind: "Writing tool",
    group: "products",
    summary:
      "Record a video or a voice note and get back a structured, readable article that is ready to publish.",
    role: "Designed and built alone",
    stack: ["Next.js", "Tailwind CSS", "PostgreSQL"],
    points: [
      {
        title: "Talk first, write later",
        text: "A recording is transcribed, then reshaped into an article with a title, sections and a clear order.",
      },
      {
        title: "Made to be edited",
        text: "The draft opens in the browser, so the writer keeps the final say.",
      },
    ],
    links: [{ label: "Visit Speak2Page", href: "https://www.speak2page.app/" }],
    screen: { kind: "page", src: "/media/speak2page.webp", closeUp: "/media/close/speak2page.webp" },
  },
  {
    slug: "lagos-command-centre",
    name: "Lagos Command Centre",
    kind: "Public service website",
    group: "web",
    summary:
      "The website for the Lagos State Command & Control Centre, where people find emergency numbers, safety advice and official news.",
    role: "Built the public site and its admin",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL"],
    points: [
      {
        title: "Staff run it themselves",
        text: "News, notices, safety guides and page text are edited in a private admin, with separate rights for editors and administrators.",
      },
      {
        title: "The number is never far away",
        text: "Emergency lines stay in view at the top of the site, on any screen.",
      },
      {
        title: "Careful with access",
        text: "Invitations work once and expire after a day, and every permission is checked on the server.",
      },
    ],
    links: [
      { label: "Visit the website", href: "https://lsccc.vercel.app/" },
      { label: "See the code", href: "https://github.com/PerryAlex-hub/lsccc-web" },
    ],
    screen: { kind: "page", src: "/media/lagos-command-centre.webp", closeUp: "/media/close/lagos-command-centre.webp" },
  },
  {
    slug: "lsccc-inventory",
    name: "LSCCC Inventory",
    kind: "Equipment tracking system",
    group: "web",
    summary:
      "Shows the Lagos command centre what equipment it has, who is holding it and what needs repair.",
    role: "Designed and built alone",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    points: [
      {
        title: "The count is always right",
        text: "Two people can record stock at the same moment without losing an item, and a retried request is never counted twice.",
      },
      {
        title: "Everything has a history",
        text: "Each receipt, handover, fault and repair is kept with the name of the person who recorded it.",
      },
      {
        title: "Staff join by invitation",
        text: "There is no public sign-up. Officers record activity, and administrators decide who gets in.",
      },
    ],
    links: [
      { label: "Open the app", href: "https://lsccc-inventory.vercel.app/" },
      { label: "See the code", href: "https://github.com/PerryAlex-hub/lsccc-inventory" },
    ],
    screen: { kind: "page", src: "/media/lsccc-inventory.webp", closeUp: "/media/close/lsccc-inventory.webp" },
  },
  {
    slug: "canpart",
    name: "CANPART",
    kind: "3D portfolio for a designer",
    group: "web",
    summary:
      "A graphic designer's work shown as a 3D gallery you travel through by scrolling. Eight case studies, 66 pieces.",
    role: "Designed and built alone",
    stack: ["Next.js", "TypeScript", "Three.js", "Tailwind CSS"],
    points: [
      {
        title: "Scrolling walks the hall",
        text: "The camera moves past standing artwork, and each sheet bends with the speed of the scroll.",
      },
      {
        title: "Different on a phone, on purpose",
        text: "Side walls vanish on a narrow screen, so the gallery turns to face the visitor instead.",
      },
    ],
    links: [{ label: "Visit CANPART", href: "https://canpart-portfolio.vercel.app/" }],
    screen: { kind: "page", src: "/media/canpart.webp", closeUp: "/media/close/canpart.webp" },
  },
  {
    slug: "pulseagent",
    name: "PulseAgent",
    kind: "Third of 595 teams, DSN x Bluechip",
    group: "hackathons",
    summary:
      "An AI agent that predicts how a customer would rate a product, writes the review they might leave and suggests what to show them next.",
    role: "Backend and the link between the API and the agents",
    stack: ["Python", "FastAPI", "Docker"],
    points: [
      {
        title: "Two jobs, one customer",
        text: "One agent imagines the review. The other ranks what that same person is likely to want.",
      },
      {
        title: "It sounds like home",
        text: "Reviews and suggestions are tuned to Nigerian shoppers, prices and ways of speaking.",
      },
    ],
    links: [{ label: "See the code", href: "https://github.com/Inference-ng/pulseagent_ai" }],
    screen: { kind: "page", src: "/media/pulseagent.webp", closeUp: "/media/close/pulseagent.webp" },
  },
  {
    slug: "quakebase",
    name: "Quakebase",
    kind: "Database change tester",
    group: "tools",
    summary:
      "Rehearses a database change on a temporary Postgres while simulated users are busy, then shows who got stuck, for how long and why.",
    role: "Designed and built alone",
    stack: ["Go", "PostgreSQL", "Docker"],
    points: [
      {
        title: "See the freeze before users do",
        text: "It starts its own Postgres, sends traffic from simulated users and runs the change in the middle. A replay shows every request that got stuck and the lock behind it.",
      },
      {
        title: "Finds damage that raises no error",
        text: "It compares the data before and after, tries the old and new app against the change, and stops it halfway to see what is left behind.",
      },
      {
        title: "Catches the double tap",
        text: "It plays the same action twice in many different orders, to find a payment that could go through two times.",
      },
      {
        title: "Tried on real projects",
        text: "It builds the databases of 17 open-source projects from their own history, and a GitHub Action can report on every pull request.",
      },
    ],
    links: [{ label: "See the code", href: "https://github.com/PerryAlex-hub/quakebase" }],
    screen: { kind: "page", src: "/media/quakebase.webp", closeUp: "/media/close/quakebase.webp" },
  },
  {
    slug: "refound",
    name: "ReFound",
    kind: "Campus lost and found",
    group: "tools",
    summary:
      "Replaces scattered group chats with one place to report, match and safely return lost property on campus.",
    role: "Led the build, backend and frontend",
    stack: ["Next.js", "TypeScript", "Java", "Spring Boot", "PostgreSQL"],
    points: [
      {
        title: "It does the searching",
        text: "Each new report is scored against the others by category, time, place and wording, and likely owners are told.",
      },
      {
        title: "Proof before handover",
        text: "The finder records a detail only the owner would know. A claim has to match it before contacts are shared.",
      },
    ],
    links: [{ label: "See the code", href: "https://github.com/PerryAlex-hub/ReFound" }],
    screen: { kind: "page", src: "/media/refound.webp", closeUp: "/media/close/refound.webp" },
  },
  {
    slug: "sniply",
    name: "Sniply",
    kind: "Windows desktop app",
    group: "tools",
    summary:
      "Watches a lecture on screen and saves each new slide by itself, then turns them into one PDF. Nothing leaves the computer.",
    role: "Designed and built alone",
    stack: ["Python", "Qt", "OpenCV", "SQLite"],
    points: [
      {
        title: "It knows a new slide",
        text: "Each frame has to settle, then passes two image comparisons, so cursor movement and repeated slides are never saved.",
      },
      {
        title: "It follows the slides",
        text: "When a chat panel opens or the window changes, it finds the slide area again. If it can't, it stops and says so.",
      },
      {
        title: "You can look away",
        text: "It reads the lecture window directly, so capture carries on while you work in another app.",
      },
    ],
    links: [{ label: "See the code", href: "https://github.com/PerryAlex-hub/Sniply" }],
    screen: { kind: "page", src: "/media/sniply.webp", closeUp: "/media/close/sniply.webp" },
  },
  {
    slug: "slipway",
    name: "Slipway",
    kind: "Peer-to-peer file transfer",
    group: "tools",
    summary:
      "Sends a file straight from one browser to another with a six-digit code. The file is never stored on a server.",
    role: "Designed and built alone",
    stack: ["Next.js", "TypeScript", "Fastify", "WebRTC"],
    points: [
      {
        title: "A direct line",
        text: "A small server introduces the two devices, then steps aside. The file travels between them over an encrypted connection.",
      },
      {
        title: "Picks up where it stopped",
        text: "The receiver remembers which pieces it already has, so a dropped connection doesn't mean starting again.",
      },
      {
        title: "Every piece is checked",
        text: "Pieces are verified as they arrive and written straight to storage, so large files don't fill up memory.",
      },
    ],
    links: [
      { label: "Open Slipway", href: "https://slipway-beta.vercel.app/" },
      { label: "See the code", href: "https://github.com/PerryAlex-hub/Slipway" },
    ],
    screen: { kind: "page", src: "/media/slipway.webp", closeUp: "/media/close/slipway.webp" },
  },
  {
    slug: "llmix",
    name: "llmix",
    kind: "Open-source package",
    group: "tools",
    summary:
      "Lets developers move an app from one AI provider to another by changing one word.",
    role: "Designed and built alone",
    stack: ["TypeScript", "Node.js", "npm"],
    points: [
      {
        title: "One way to ask",
        text: "Chat, streaming, generating and summarising work the same whichever provider is behind them.",
      },
      {
        title: "Shorter prompts",
        text: "An optional step trims a prompt before it is sent and reports how much it saved.",
      },
    ],
    links: [
      { label: "View on npm", href: "https://www.npmjs.com/package/llmix" },
      { label: "See the code", href: "https://github.com/PerryAlex-hub/llmix-sdk" },
    ],
    screen: {
      kind: "code",
      accent: "provider",
      code: `createAI({
  provider: "openai",
  apiKey,
});`,
    },
  },
  {
    slug: "reqwall",
    name: "reqwall",
    kind: "Rate limiter for Express",
    group: "tools",
    summary:
      "Protects an Express API from too many requests with one line of setup, and lets the developer choose how the limit behaves.",
    role: "Designed and built alone",
    stack: ["TypeScript", "Node.js", "Express.js", "npm"],
    points: [
      {
        title: "Two ways to limit",
        text: "Token bucket allows short bursts. Sliding window keeps a strict count. Switching between them is one option.",
      },
      {
        title: "Different rules for different routes",
        text: "A login page can be strict while the rest of the API stays relaxed.",
      },
      {
        title: "Nothing else to install",
        text: "It runs in memory with no other packages, and tells blocked callers when to try again.",
      },
    ],
    links: [
      { label: "View on npm", href: "https://www.npmjs.com/package/reqwall" },
      { label: "See the code", href: "https://github.com/PerryAlex-hub/reqwall-sdk" },
    ],
    screen: {
      kind: "code",
      accent: "algorithm",
      code: `app.use(reqwall({
  algorithm: "token-bucket",
  maxTokens: 100,
  windowMs: 60000,
}));`,
    },
  },
];

const FEATURED = ["qademy", "evexai", "tandem", "quakebase"];

export const featured = projects.filter(({ slug }) => FEATURED.includes(slug));

export const projectGroups: { id: ProjectGroup; title: string; color: WallColor }[] = [
  { id: "products", title: "Products", color: "slate" },
  { id: "web", title: "Web projects", color: "stone" },
  { id: "hackathons", title: "Hackathons", color: "wine" },
  { id: "tools", title: "Tools and open source", color: "pine" },
];

export function roomOf(group: ProjectGroup): WallColor {
  return projectGroups.find(({ id }) => id === group)?.color ?? "stone";
}

export function findProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function nextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
