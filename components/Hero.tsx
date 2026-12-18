"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, Plug, FileText, Undo2, Lock } from "lucide-react";
import ButtonLink from "./ButtonLink";
import { gradientText } from "./Section";
import { links } from "../lib/site";

const badges = [
  { icon: Plug, label: "Any MCP client" },
  { icon: FileText, label: "Markdown you can export" },
  { icon: Undo2, label: "Every change can be undone" },
  { icon: Lock, label: "Free plan, no card" },
];

// An example of a brain's change list, as the dashboard shows it. Illustrative, not live data.
const activity = [
  { who: "Claude Code", action: "saved", target: "Projects/site/decisions.md", tone: "text-emerald-300" },
  { who: "n8n", action: "added to", target: "Clients/acme.md", tone: "text-sky-300" },
  { who: "Claude", action: "held a lookalike of", target: "People/sarah-chen.md", tone: "text-amber-300" },
  { who: "VS Code", action: "updated", target: "Tasks/launch.md", tone: "text-emerald-300" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden gradient-mesh">
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 pt-28 sm:pt-36 pb-14 sm:pb-20">
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-400/20 bg-violet-500/10 text-xs sm:text-sm text-violet-200 mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-violet-300" />
            Hosted brains, plus a free open source plugin
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-5"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
          >
            One brain.{" "}
            <span className={gradientText}>Every AI tool.</span>
          </motion.h1>

          <motion.p
            className="text-base sm:text-xl text-zinc-300 max-w-2xl mx-auto mb-8 leading-relaxed"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
          >
            Remember is a shared memory for your AI tools. Your agents read and write the same
            brains over MCP, so Claude, VS Code and n8n all start from what you already know.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-3 justify-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
          >
            <ButtonLink href={links.register}>
              Create a free account
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </ButtonLink>
            <ButtonLink href={links.repo} variant="secondary" external>
              <Github className="w-4 h-4" />
              Self-host it, open source
            </ButtonLink>
          </motion.div>
        </div>

        <motion.div
          className="relative max-w-3xl mx-auto mt-12 sm:mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28 }}
        >
          <div className="absolute -inset-6 bg-gradient-to-b from-violet-600/15 via-indigo-600/5 to-transparent rounded-3xl blur-2xl pointer-events-none" />
          <div className="relative code-editor overflow-hidden shadow-2xl shadow-violet-950/40">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
              <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <span className="w-3 h-3 rounded-full bg-[#28c840]" />
              <span className="ml-2 text-xs text-zinc-500 font-mono">connect Claude Code</span>
            </div>
            <pre className="px-4 py-4 text-xs sm:text-sm font-mono text-zinc-300 overflow-x-auto">
              <code>
                <span className="text-emerald-300">$</span>{" claude mcp add --transport http remember-gabi \\\n    https://app.remember.md/mcp"}
              </code>
            </pre>
            <div className="border-t border-white/5 px-4 py-4">
              <p className="text-[11px] uppercase tracking-[0.16em] text-zinc-500 mb-3">Your agents at work (example)</p>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                {activity.map((row) => (
                  <li key={row.target} className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="font-medium text-zinc-100">{row.who}</span>
                    <span className={row.tone}>{row.action}</span>
                    <span className="font-mono text-zinc-400 break-all">{row.target}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="relative z-10 w-full border-t border-white/5 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto py-4 px-4 sm:px-8 grid grid-cols-2 md:grid-cols-4 gap-3">
          {badges.map((b) => (
            <div key={b.label} className="flex items-center gap-2 text-xs sm:text-sm text-zinc-300">
              <b.icon className="w-4 h-4 text-violet-300 flex-shrink-0" />
              {b.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
