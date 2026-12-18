"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Github } from "lucide-react";
import Link from "next/link";
import Logo from "./Logo";
import { links } from "../lib/site";

const navLinks = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Features", href: "/#features" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Open source", href: "/#open-source" },
  { label: "FAQ", href: "/#faq" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#09090b]/80 backdrop-blur-xl"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
        <Link href="/" aria-label="Remember home">
          <Logo />
        </Link>

        <div className="hidden md:flex items-center gap-7 text-sm text-zinc-400">
          {navLinks.map((link) => (
            <Link key={link.label} href={link.href} className="hover:text-white transition-colors">
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={links.repo}
            className="hidden lg:inline-flex items-center gap-2 px-2 py-1.5 text-sm text-zinc-400 hover:text-white transition-colors"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Remember on GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={links.login}
            className="hidden sm:inline-flex px-3 py-1.5 text-sm text-zinc-300 hover:text-white transition-colors"
          >
            Sign in
          </a>
          <a
            href={links.register}
            className="inline-flex items-center px-3.5 py-1.5 rounded-lg bg-gradient-to-br from-[#7c3aed] to-[#4338ca] text-sm font-medium text-white hover:brightness-110 transition"
          >
            Start free
          </a>

          <button
            className="md:hidden p-2 text-zinc-400 hover:text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/5 bg-[#09090b]/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="block text-zinc-300 hover:text-white transition-colors py-2"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <a href={links.login} className="block text-zinc-300 hover:text-white transition-colors py-2">
                Sign in
              </a>
              <a
                href={links.repo}
                className="flex items-center gap-2 text-zinc-300 hover:text-white transition-colors py-2"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
