import type { Metadata } from "next";
import Link from "next/link";

import Footer from "../components/Footer";
import ToolCard from "../components/ToolCard";
import { tools } from "../data/tools";

export const metadata: Metadata = {
  title: "Tools | Kapil Daryani",
  description:
    "Free everyday tools built by Kapil Daryani: Khata, a simple money manager and ledger, and Stock Average, a calculator for your average stock buy price.",
  alternates: {
    canonical: "/tools",
  },
};

export default function ToolsPage() {
  return (
    <main className="listing-page">
      <section className="pp-hero">
        <div className="container">
          <p className="pp-eyebrow">{"< Built to be useful />"}</p>
          <h1>
            Everyday <span>tools</span>
          </h1>
          <p className="pp-intro">
            Small, focused apps for everyday problems: keeping track of your money and
            working out what your stocks really cost you.
          </p>
        </div>
      </section>

      <section className="pp-list">
        <div className="container">
          {tools.map((tool, index) => (
            <ToolCard key={tool.slug} tool={tool} index={index} />
          ))}
        </div>
      </section>

      <section className="pp-cta">
        <div className="container">
          <h2>
            Need a tool <span className="break">built for you?</span>
          </h2>
          <Link href="/contact" className="main-btn">
            Let&apos;s talk
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
