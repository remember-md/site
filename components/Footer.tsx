import Logo from "./Logo";
import { links } from "../lib/site";

const footerLinks = [
  { label: "Sign in", href: links.login },
  { label: "Pricing", href: "/#pricing" },
  { label: "GitHub", href: links.org, external: true },
  { label: "Changelog", href: links.changelog, external: true },
  { label: "Spec", href: "/spec" },
  { label: "Support", href: "/support" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <Logo size="sm" />
          <span className="text-xs px-2 py-0.5 rounded-full border border-white/10 text-zinc-400">
            Plugin MIT licensed
          </span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm" aria-label="Footer">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-zinc-400 hover:text-white transition-colors"
              {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="text-zinc-500 text-xs">
          Made by{" "}
          <a
            href={links.codezz}
            className="text-zinc-400 hover:text-zinc-200 transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            codezz
          </a>
        </p>
      </div>
    </footer>
  );
}
