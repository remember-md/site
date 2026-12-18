import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import Features from "../components/Features";
import Pricing from "../components/Pricing";
import OpenSource from "../components/OpenSource";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />

      {/* Structured definition for SEO and AI search extraction */}
      <article className="max-w-6xl mx-auto px-4 sm:px-8 py-8">
        <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed max-w-3xl mx-auto text-center">
          <strong className="text-zinc-300">Remember</strong> is a shared memory for AI tools.{" "}
          <strong className="text-zinc-300">Remember Pro</strong> hosts brains of Markdown notes that
          Claude Code, the Claude apps, VS Code, n8n and any other MCP client read and write, with teams,
          roles, a full change history and undo. The free, open source{" "}
          <strong className="text-zinc-300">Remember plugin</strong> keeps a brain on your own machine
          for Claude Code and OpenClaw, as an Obsidian-compatible folder.
        </p>
      </article>

      <HowItWorks />
      <Features />
      <Pricing />
      <OpenSource />
      <FAQ />
      <Footer />
    </main>
  );
}
