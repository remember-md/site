import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Footer from "./Footer";
import { LEGAL_UPDATED, operator } from "../lib/legal";

export function legalMetadata(path: string, title: string, description: string): Metadata {
  return {
    title: `${title} | Remember`,
    description,
    alternates: { canonical: `https://remember.md${path}` },
    openGraph: { title: `${title} | Remember`, description, type: "article" },
  };
}

const updated = new Date(`${LEGAL_UPDATED}T00:00:00Z`).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** The frame of the privacy, terms and support pages. */
export default function LegalPage({ title, dated = true, children }: { title: string; dated?: boolean; children: ReactNode }) {
  return (
    <>
      <main className="min-h-screen px-6 sm:px-8 py-12 sm:py-16">
        <article className="max-w-3xl mx-auto text-zinc-300 leading-relaxed space-y-4">
          <p className="text-sm">
            <Link href="/" className="text-zinc-500 hover:text-zinc-300">← Back to Remember</Link>
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">{title}</h1>
          {dated && <p className="text-zinc-400">Last updated: {updated}</p>}
          {children}
        </article>
      </main>
      <Footer />
    </>
  );
}

export function H2({ id, children }: { id?: string; children: ReactNode }) {
  return <h2 id={id} className="text-xl font-semibold text-white pt-6 scroll-mt-8">{children}</h2>;
}

export function H3({ children }: { children: ReactNode }) {
  return <h3 className="font-semibold text-zinc-100 pt-2">{children}</h3>;
}

export function List({ children }: { children: ReactNode }) {
  return <ul className="list-disc pl-6 space-y-2">{children}</ul>;
}

/** A link in the text: inside the site, or to another one. */
export function A({ href, children }: { href: string; children: ReactNode }) {
  const className = "text-violet-300 underline underline-offset-2 hover:text-violet-200";
  return href.startsWith("/") ? <Link href={href} className={className}>{children}</Link> : <a href={href} className={className}>{children}</a>;
}

function Blank({ what }: { what: string }) {
  return <mark className="bg-amber-300 text-black px-1 rounded">[to fill in: {what}]</mark>;
}

export function ContactEmail() {
  return operator.email ? <A href={`mailto:${operator.email}`}>{operator.email}</A> : <Blank what="contact email" />;
}

/** Who runs Remember, as the privacy policy and the terms must say. */
export function OperatorDetails() {
  return (
    <List>
      <li>Operator: {operator.name}, an individual based in {operator.country}</li>
      <li>Website: <A href={operator.site.href}>{operator.site.label}</A></li>
      <li>Postal address: {operator.address || <Blank what="postal address" />}</li>
      <li>Email: <ContactEmail /></li>
    </List>
  );
}
