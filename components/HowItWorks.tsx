"use client";

import { motion } from "framer-motion";
import { Brain, Plug, Sparkles } from "lucide-react";
import Section, { gradientText } from "./Section";

const steps = [
  {
    icon: Brain,
    title: "Create a brain",
    description:
      "Sign up free and make a brain for yourself, a project or a client. Start empty, or with a few starter skills.",
  },
  {
    icon: Plug,
    title: "Connect your AI",
    description:
      "The Connect AI page gives you the steps for your tool, with your address filled in. Sign in from the tool, or paste an API key.",
    tools: ["Claude Code", "Claude apps", "VS Code", "n8n", "Any MCP client"],
  },
  {
    icon: Sparkles,
    title: "It remembers",
    description:
      "Your agents save decisions, people and the state of your work as they go, and read them back in the next session, in any tool.",
  },
];

export default function HowItWorks() {
  return (
    <Section
      id="how-it-works"
      eyebrow="How it works"
      title={
        <>
          Set up once. <span className={gradientText}>Every tool remembers.</span>
        </>
      }
    >
      <div className="grid gap-4 md:grid-cols-3">
        {steps.map((step, i) => (
          <motion.div
            key={step.title}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-sm text-zinc-500">0{i + 1}</span>
              <span className="w-9 h-9 rounded-lg bg-violet-500/15 flex items-center justify-center">
                <step.icon className="w-5 h-5 text-violet-300" />
              </span>
            </div>
            <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">{step.description}</p>
            {step.tools && (
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {step.tools.map((tool) => (
                  <li key={tool} className="text-xs px-2 py-1 rounded-md border border-white/10 text-zinc-300">
                    {tool}
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
