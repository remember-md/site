"use client";

import { motion } from "framer-motion";

// One section frame for the landing page: an anchor id, a centred heading block and the content below it.
export default function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className = "",
}: {
  id: string;
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-20 py-16 md:py-24 px-4 sm:px-8 relative ${className}`}>
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-14"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-300 mb-3">{eyebrow}</p>
          )}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">{title}</h2>
          {subtitle && <p className="text-zinc-400 text-base sm:text-lg leading-relaxed">{subtitle}</p>}
        </motion.div>
        {children}
      </div>
    </section>
  );
}

export const gradientText = "bg-gradient-to-r from-violet-300 via-violet-400 to-indigo-400 bg-clip-text text-transparent";
