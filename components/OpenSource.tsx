"use client";

import { useState } from "react";
import { Copy, Check, Github, FileText, Terminal, HardDrive, BookOpen } from "lucide-react";
import Section from "./Section";
import ButtonLink from "./ButtonLink";
import { links } from "../lib/site";

const tabs = [
  {
    id: "claude-code",
    label: "Claude Code",
    code: `# Add the marketplace (run in your terminal, not in Claude Code)
claude plugin marketplace add remember-md/marketplace

# Install the plugin; the @remember-md qualifier is required
claude plugin install remember@remember-md

# Then start Claude Code and initialize your brain
/remember:init`,
  },
  {
    id: "openclaw",
    label: "OpenClaw",
    code: `# Install the plugin
openclaw plugins install @remember-md/remember

# Initialize your brain
/remember:init`,
  },
];

const points = [
  {
    icon: HardDrive,
    title: "Local and private",
    text: "Your brain is a folder of Markdown files on your machine. No account, no cloud.",
  },
  {
    icon: Terminal,
    title: "Captures as you work",
    text: "Say \"remember this\" in Claude Code or OpenClaw, or run /remember:process to pull decisions and people out of past sessions.",
  },
  {
    icon: BookOpen,
    title: "Obsidian native",
    text: "Wikilinks, frontmatter and a plain folder layout. Open it in Obsidian, grep it, keep it in git.",
  },
];

export default function OpenSource() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const [copied, setCopied] = useState(false);
  const active = tabs.find((t) => t.id === activeTab)!;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(active.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Section
      id="open-source"
      eyebrow="Open source"
      title="Prefer to keep it on your machine?"
      subtitle="The Remember plugin for Claude Code and OpenClaw is free, MIT licensed and runs entirely on your computer."
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] items-start">
        <ul className="space-y-5">
          {points.map((p) => (
            <li key={p.title} className="flex gap-4">
              <span className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                <p.icon className="w-4 h-4 text-violet-300" />
              </span>
              <div>
                <h3 className="font-semibold mb-1">{p.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{p.text}</p>
              </div>
            </li>
          ))}
          <li className="flex flex-col sm:flex-row gap-3 pt-2">
            <ButtonLink href={links.repo} variant="secondary" external>
              <Github className="w-4 h-4" />
              View on GitHub
            </ButtonLink>
            <ButtonLink href={links.readme} variant="secondary" external>
              <FileText className="w-4 h-4" />
              Read the docs
            </ButtonLink>
          </li>
        </ul>

        <div id="install" className="code-editor p-3 sm:p-5 scroll-mt-24 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-3 sm:mb-4">
            <div className="flex items-center gap-1" role="tablist" aria-label="Install the plugin">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setCopied(false);
                  }}
                  className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${
                    activeTab === tab.id ? "bg-white/10 text-zinc-100" : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-white/10 hover:bg-white/5 transition-colors text-zinc-300 hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>
          <pre className="text-xs sm:text-sm text-zinc-300 font-mono leading-relaxed overflow-x-auto">
            <code>{active.code}</code>
          </pre>
        </div>
      </div>
    </Section>
  );
}
