// Every outside link and the plan facts live here, so the page, the footer and the structured data say the same thing.

export const links = {
  // Sign-up opens with the free plan limits; until then this points to sign in (2026-12-18).
  register: "https://app.remember.md/login",
  login: "https://app.remember.md/login",
  repo: "https://github.com/remember-md/remember",
  readme: "https://github.com/remember-md/remember#readme",
  changelog: "https://github.com/remember-md/remember/blob/main/CHANGELOG.md",
  issues: "https://github.com/remember-md/remember/issues",
  org: "https://github.com/remember-md",
  localMcp: "https://github.com/remember-md/mcp",
  contact: "mailto:hello@remember.md",
  codezz: "https://github.com/codezz",
};

export type Plan = {
  name: string;
  price: string;
  priceNote: string;
  description: string;
  items: string[];
  cta: { label: string; href: string } | null;
  highlight?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Free",
    price: "$0",
    priceNote: "No card needed",
    description: "Remember Pro, hosted for you. Start here.",
    items: [
      "1 member",
      "3 brains",
      "25 MB of notes",
      "5,000 AI calls a month",
      "Every AI tool that speaks MCP",
      "History, undo and export",
    ],
    cta: { label: "Create a free account", href: links.register },
    highlight: true,
  },
  {
    name: "Team",
    price: "Coming soon",
    priceNote: "Pricing not set yet",
    description: "Shared brains for a team, with more room.",
    items: [
      "More members, brains and storage",
      "Roles and access per brain",
      "Billing for the whole team",
    ],
    cta: null,
  },
  {
    name: "Self-hosted and local",
    price: "Free",
    priceNote: "Open source, MIT licensed",
    description: "The Remember plugin, on your own machine.",
    items: [
      "Runs in Claude Code and OpenClaw",
      "Notes stay on your disk as Markdown",
      "Opens as an Obsidian vault",
      "No account",
    ],
    cta: { label: "View on GitHub", href: links.repo },
  },
];
