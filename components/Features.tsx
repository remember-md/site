"use client";

import { motion } from "framer-motion";
import { Plug, Wand2, Users, History, ScrollText, CopyCheck } from "lucide-react";
import Section from "./Section";

const features = [
  {
    icon: Plug,
    title: "Connect any MCP client",
    description:
      "Claude Code, the Claude apps, VS Code, n8n and anything else that speaks MCP. Sign in from the tool, or use an API key where sign-in is not supported.",
  },
  {
    icon: Wand2,
    title: "Skills, served to Claude",
    description:
      "Keep your team's how-to skills in the brain. Claude picks them up as native skills, and other agents read them through the same connection.",
  },
  {
    icon: Users,
    title: "Teams, roles and access",
    description:
      "Invite people to a team. Choose who can read, edit or maintain each brain. An agent never reaches more than its person can.",
  },
  {
    icon: History,
    title: "Full history, undo",
    description:
      "Every change records who made it and through which agent. Read the diff of any version and undo a change in one click.",
  },
  {
    icon: ScrollText,
    title: "Project instructions",
    description:
      "General rules for the brain, plus instructions for each project. Agents receive them when they start work, so every tool follows the same playbook.",
  },
  {
    icon: CopyCheck,
    title: "No duplicate facts",
    description:
      "When a new note looks like one you already have, the save is held and the agent is told which note it matches, so it adds to that note instead of starting a second one.",
  },
];

export default function Features() {
  return (
    <Section
      id="features"
      eyebrow="What it does"
      title="Memory your agents share, with a record of every change"
      subtitle="Remember Pro is the hosted service at app.remember.md. This is what it does today."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-violet-400/30 hover:bg-white/[0.04] transition-colors"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: (i % 3) * 0.06 }}
          >
            <f.icon className="w-5 h-5 text-violet-300 mb-4" />
            <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">{f.description}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
