import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Remember: one brain for every AI tool";
const description =
  "Remember is a shared memory for your AI tools. Remember Pro hosts brains your agents read and write over MCP, from Claude Code, the Claude apps, VS Code, n8n or any MCP client, with teams, history and undo. Free plan, no card. Or run the free, open source plugin locally.";

export const metadata: Metadata = {
  metadataBase: new URL("https://remember.md"),
  title,
  description,
  keywords: ["AI memory", "shared memory for AI agents", "MCP memory server", "MCP brain", "Claude Code memory", "Claude connector", "team knowledge base for AI", "AI second brain", "Claude Code plugin", "OpenClaw plugin", "Obsidian knowledge base", "markdown knowledge base"],
  robots: "index, follow",
  category: "developer tools",
  alternates: {
    canonical: "https://remember.md",
  },
  openGraph: {
    title,
    description,
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1280, height: 720, alt: "Remember: one brain for every AI tool" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@gabifratica",
    creator: "@gabifratica",
    title,
    description,
    images: ["/og-image.jpg"],
  },
};

const author = { "@type": "Person", name: "Gabriel Fratica", url: "https://twitter.com/gabifratica" };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Remember Pro",
      alternateName: "Remember",
      description:
        "Hosted shared memory for AI tools. Brains of Markdown notes that any MCP client reads and writes, with teams, roles per brain, a full change history with undo, and export at any time.",
      url: "https://remember.md",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      offers: {
        "@type": "Offer",
        name: "Free plan",
        description: "1 member, 3 brains, 25 MB, 5,000 AI calls a month. No card needed.",
        price: "0",
        priceCurrency: "USD",
        url: "https://app.remember.md/register",
      },
      author,
    },
    {
      "@type": "SoftwareApplication",
      name: "Remember plugin",
      description:
        "Free, open source plugin for Claude Code and OpenClaw that keeps a second brain of Markdown notes on your own machine, Obsidian compatible.",
      url: "https://github.com/remember-md/remember",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "macOS, Linux, Windows",
      softwareRequirements: "Claude Code or OpenClaw",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      license: "https://opensource.org/licenses/MIT",
      isAccessibleForFree: true,
      author,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#09090b] text-white`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
