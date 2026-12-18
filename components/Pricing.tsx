"use client";

import { motion } from "framer-motion";
import { Check, Github, ArrowRight } from "lucide-react";
import Section from "./Section";
import ButtonLink from "./ButtonLink";
import { plans } from "../lib/site";

export default function Pricing() {
  return (
    <Section
      id="pricing"
      eyebrow="Pricing"
      title="Start free. Stay open."
      subtitle="Use the hosted service on the free plan, or run the open source plugin on your own machine. Paid team plans come later."
    >
      <div className="grid gap-4 lg:grid-cols-3 items-stretch">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            className={`relative flex flex-col rounded-2xl p-6 sm:p-7 border ${
              plan.highlight
                ? "border-violet-400/40 bg-gradient-to-b from-violet-500/[0.12] to-indigo-500/[0.04] shadow-xl shadow-violet-950/30"
                : "border-white/10 bg-white/[0.02]"
            }`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
          >
            <h3 className="text-lg font-semibold">{plan.name}</h3>
            <p className="text-sm text-zinc-400 mt-1 mb-5">{plan.description}</p>
            <p className="text-3xl font-bold tracking-tight">{plan.price}</p>
            <p className="text-xs text-zinc-400 mt-1 mb-6">{plan.priceNote}</p>
            <ul className="space-y-2.5 text-sm text-zinc-300 mb-8">
              {plan.items.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <Check className="w-4 h-4 mt-0.5 text-violet-300 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-auto">
              {plan.cta ? (
                <ButtonLink
                  href={plan.cta.href}
                  variant={plan.highlight ? "primary" : "secondary"}
                  external={plan.cta.href.startsWith("https://github.com")}
                  className="w-full"
                >
                  {plan.cta.href.startsWith("https://github.com") && <Github className="w-4 h-4" />}
                  {plan.cta.label}
                  {plan.highlight && <ArrowRight className="w-4 h-4" />}
                </ButtonLink>
              ) : (
                <span className="flex w-full items-center justify-center rounded-lg border border-dashed border-white/15 px-5 py-3 text-sm text-zinc-400">
                  Coming soon
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
