"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Section from "./Section";

const faqs = [
  {
    q: "What is Remember?",
    a: "Remember is a shared memory for your AI tools. Your agents read and write brains of Markdown notes over MCP, so every tool starts from what you already know. It comes two ways: Remember Pro, a hosted service at app.remember.md, and a free, open source plugin for Claude Code and OpenClaw that keeps a brain on your own machine.",
  },
  {
    q: "What is Remember Pro?",
    a: "Remember Pro is the hosted service. You create brains in a web dashboard, connect your AI tools to them, and invite people into a team with a role per brain. Every change records who made it and through which agent, with diffs and undo. It starts on a free plan, no card needed.",
  },
  {
    q: "Which AI tools can connect to Remember Pro?",
    a: "Any MCP client. The Connect AI page has step-by-step guides for Claude Code, the Claude apps on web and desktop, VS Code, Grok Build and n8n, with your address filled in. Tools that support it sign in through the browser; for the others you create an API key. On the Claude Free plan you can add one custom connector.",
  },
  {
    q: "Is Remember free?",
    a: "The free plan of Remember Pro costs nothing and needs no card: 1 member, 3 brains, 25 MB of notes and 5,000 AI calls a month. Paid team plans are coming; their prices are not set yet. The plugin is MIT licensed and free.",
  },
  {
    q: "Where does my data live?",
    a: "With Remember Pro, your brains are stored in a Postgres database on our server, served over HTTPS at app.remember.md, with daily backups. With the free plugin, everything stays on your machine as Markdown files (by default in ~/remember), with no cloud component and no telemetry.",
  },
  {
    q: "Can I export my notes?",
    a: "Yes, at any time. Your notes are Markdown. In Remember Pro you can download any brain as a zip of Markdown files from the dashboard and open it in Obsidian, VS Code or any text editor. With the plugin, the files are already on your disk.",
  },
  {
    q: "Do the plugin and Remember Pro share a brain?",
    a: "Not today. They are separate: the plugin keeps a brain on your machine, Remember Pro keeps hosted brains your tools reach over the internet. Both store notes as Markdown.",
  },
  {
    q: "How do I install the plugin in Claude Code?",
    a: "From your terminal run 'claude plugin marketplace add remember-md/marketplace' followed by 'claude plugin install remember@remember-md', then start Claude Code and run /remember:init. Use the terminal commands, not the /plugin slash command: an unrelated plugin is also named 'remember' in the default marketplace, and the slash command ignores the @remember-md qualifier and installs the wrong one. If you already got the wrong one, remove it with 'claude plugin uninstall remember@claude-plugins-official'.",
  },
  {
    q: "How do I install the plugin on OpenClaw?",
    a: "Run 'openclaw plugins install @remember-md/remember' in your terminal, then start a new session and run /remember:init.",
  },
  {
    q: "Can the plugin process my old sessions?",
    a: "Yes. Run /remember:process to scan past Claude Code and OpenClaw sessions and pull decisions, people, tasks and insights into your brain, even from months ago.",
  },
  {
    q: "Does the plugin work with Obsidian?",
    a: "Yes. The plugin writes Obsidian-native Markdown with wikilinks, YAML frontmatter and a plain folder layout, so your brain opens as a vault with graph view, backlinks and search. No Obsidian plugins needed.",
  },
  {
    q: "Can I control what the plugin captures?",
    a: "Yes. Add a REMEMBER.md file to any project to set capture rules, routing, templates and language. Global rules live in ~/remember/REMEMBER.md and a project's file overrides them.",
  },
];

function FAQItem({ faq, index }: { faq: (typeof faqs)[0]; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      className="border-b border-white/5"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: Math.min(index, 6) * 0.04 }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4 sm:py-5 text-left group"
        aria-expanded={open}
      >
        <span className="text-white font-medium text-base sm:text-lg pr-4 group-hover:text-zinc-200 transition-colors">
          {faq.q}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-5 h-5 text-zinc-500 flex-shrink-0" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="text-zinc-300 pb-4 sm:pb-5 text-sm sm:text-base leading-relaxed">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <Section id="faq" eyebrow="FAQ" title="Questions">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="border-t border-white/5 max-w-3xl mx-auto">
        {faqs.map((faq, i) => (
          <FAQItem key={faq.q} faq={faq} index={i} />
        ))}
      </div>
    </Section>
  );
}
