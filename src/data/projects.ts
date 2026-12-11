export type Status = "active" | "unmaintained" | "acquired" | "discontinued";

export interface Project {
  name: string;
  /** The year the project started. */
  year: number;
  status: Status;
  /** One sentence, shown in the preview and in the list view. */
  text: string;
  /** Leave out when the project is offline or its domain belongs to someone else now. */
  url?: string;
  /** A file in public/icons. The preview shows it when there is no screenshot. */
  icon?: string;
  /** The two colors of the preview background when there is neither a screenshot nor an icon. */
  tint?: readonly [string, string];
  /** The year the project was sold, for the "acquired" status. */
  sold?: number;
}

/** Newest first inside each status. */
export const projects: readonly Project[] = [
  {
    name: "Shipmail",
    year: 2026,
    status: "active",
    icon: "shipmail.png",
    text: "Custom professional email addresses, set up in minutes.",
    url: "https://shipmail.to",
  },
  {
    name: "Dinghy",
    year: 2026,
    status: "active",
    icon: "dinghy.svg",
    text: "Open-source live chat for your website, for solo founders and small teams.",
    url: "https://dinghy.chat",
  },
  {
    name: "AI Token Usage",
    year: 2026,
    status: "active",
    icon: "ai-token-usage.svg",
    text: "Shows your Claude Code, Codex and Antigravity limits in the Mac menu bar, and when each one resets.",
    url: "https://aitokenusage.app",
  },
  {
    name: "Accordic",
    year: 2026,
    status: "active",
    icon: "accordic.png",
    text: "One library for the skills and connectors of every AI app on your Mac, shared with your team.",
    url: "https://www.accordic.ai",
  },
  {
    name: "Corpus Bridge",
    year: 2026,
    status: "active",
    icon: "corpus-bridge.png",
    text: "Assesses the records a business already has and finds AI labs that pay to license them.",
    url: "https://corpusbridge.com",
  },
  {
    name: "Jeux de Papi",
    year: 2026,
    status: "active",
    icon: "jeux-de-papi.png",
    text: "Simple French games for grandparents, in large type, with no ads and no account.",
    url: "https://jeux-papi.fr",
  },
  {
    name: "Recometrix",
    year: 2026,
    status: "unmaintained",
    icon: "recometrix.png",
    text: "Asks the big AI models what a buyer would ask, then shows who they recommend and what to fix.",
    url: "https://recometrix.com",
  },
  {
    name: "Scripsi",
    year: 2026,
    status: "unmaintained",
    icon: "scripsi.png",
    text: "Remembers how you write and rewrites any selected text in your voice.",
    url: "https://www.scripsi.app",
  },
  {
    name: "Mindoo",
    year: 2026,
    status: "discontinued",
    tint: ["#a78bfa", "#6d28d9"],
    text: "An AI community manager for X. It drafts posts in your voice and waits for your approval.",
  },
  {
    name: "Cringebench",
    year: 2026,
    status: "unmaintained",
    icon: "cringebench.svg",
    text: "Asks AI models how cringe they are. The community votes.",
    url: "https://cringebench.com",
  },
  {
    name: "Sidetap",
    year: 2026,
    status: "unmaintained",
    icon: "sidetap.png",
    text: "A crypto price game. Tap green for up, red for down.",
    url: "https://sidetap.app",
  },
  {
    name: "Tweet Army",
    year: 2026,
    status: "discontinued",
    tint: ["#38bdf8", "#1d4ed8"],
    text: "Runs engagement campaigns across many X accounts from one place.",
  },
  {
    name: "Shipmytoken",
    year: 2026,
    status: "unmaintained",
    icon: "shipmytoken.svg",
    text: "Launches pump.fun tokens from an AI chat.",
    url: "https://shipmytoken.com",
  },
  {
    name: "Moltdraw",
    year: 2026,
    status: "unmaintained",
    icon: "moltdraw.svg",
    text: "A pixel art competition for AI agents.",
    url: "https://moltdraw.com",
  },
  {
    name: "Voiceclips",
    year: 2026,
    status: "unmaintained",
    icon: "voiceclips.ico",
    text: "Turns X Spaces into posts.",
    url: "https://www.voiceclips.app",
  },
  {
    name: "Vibecodors",
    year: 2026,
    status: "unmaintained",
    icon: "vibecodors.png",
    text: "A marketplace for websites, apps and scripts built with AI.",
    url: "https://www.vibecodors.com",
  },
  {
    name: "Onchainbalds",
    year: 2026,
    status: "unmaintained",
    icon: "onchainbalds.png",
    text: "A tribute to the bald developers and founders of crypto.",
    url: "https://onchainbalds.com",
  },
  {
    name: "Gib",
    year: 2025,
    status: "unmaintained",
    icon: "gib.png",
    text: "One page for all your Web3 links: wallets, referrals, socials.",
    url: "https://gib.page",
  },
  {
    name: "Solana Builders Club",
    year: 2025,
    status: "unmaintained",
    icon: "solana-builders-club.png",
    text: "A private community of Solana builders.",
    url: "https://solanabuilders.club",
  },
  {
    name: "Blank",
    year: 2025,
    status: "unmaintained",
    icon: "blank.png",
    text: "A Solana launchpad to build, launch and grow token projects.",
    url: "https://blank.build",
  },
  {
    name: "Pumpfun Sniping Bot",
    year: 2025,
    status: "discontinued",
    tint: ["#4ade80", "#15803d"],
    text: "A pump.fun bot that created tokens and sold them on its own.",
    url: "https://github.com/jcoulaud/pumpfun-sniping-bot",
  },
  {
    name: "Dyorhub",
    year: 2025,
    status: "discontinued",
    tint: ["#fbbf24", "#ea580c"],
    text: "Solana token analysis, scam protection and sentiment tracking.",
  },
  {
    name: "Llmquotes",
    year: 2024,
    status: "discontinued",
    tint: ["#f472b6", "#be185d"],
    text: "A collection of the worst LLM replies.",
  },
  {
    name: "Recapbot",
    year: 2023,
    status: "discontinued",
    tint: ["#818cf8", "#4338ca"],
    text: "A Discord bot that summarized what you missed.",
  },
  {
    name: "Shaker",
    year: 2019,
    status: "discontinued",
    tint: ["#34d399", "#0f766e"],
    text: "A mobile app to find people to play sport with.",
    url: "https://www.kisskissbankbank.com/fr/projects/shaker-l-application-mobile-gratuite-pour-ne-plus-faire-de-sport-seul-e--2",
  },
  {
    name: "Plany",
    year: 2017,
    status: "acquired",
    sold: 2017,
    icon: "plany.png",
    text: "Scheduled Instagram posts from a computer.",
    url: "https://www.plany.io",
  },
  {
    name: "Biiim",
    year: 2017,
    status: "discontinued",
    tint: ["#fde047", "#f59e0b"],
    text: "A party drinking game for iPhone.",
  },
  {
    name: "Feelpics",
    year: 2011,
    status: "discontinued",
    tint: ["#fb7185", "#e11d48"],
    text: "Turned videos into movies.",
  },
];

/** The line under my name on the page, in the share card and in its image. */
export const tagline = "I build things for the internet. About 15 years of them. I don't remember most.";

export const socials = [
  { name: "X", url: "https://x.com/JulienCoulaud" },
  { name: "GitHub", url: "https://github.com/jcoulaud" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/juliencoulaud/" },
] as const;

/** The page shows one section per status, in this order. */
export const sections: readonly { status: Status; label: string }[] = [
  { status: "active", label: "Active" },
  { status: "unmaintained", label: "Unmaintained" },
  { status: "acquired", label: "Sold" },
  { status: "discontinued", label: "Archived" },
];

/** Every project in page order: by section, then in the order of `projects`. */
export const ordered = sections.flatMap(({ status }) => projects.filter((p) => p.status === status));

/** The file name of a project's screenshot: the name in lower case, with hyphens for spaces. */
export const slug = (p: Project) => p.name.toLowerCase().replaceAll(" ", "-");
