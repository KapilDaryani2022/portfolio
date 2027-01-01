import type { Metadata } from "next";
import Link from "next/link";

import Footer from "../components/Footer";
import GameCard from "../components/GameCard";
import { games } from "../data/games";

export const metadata: Metadata = {
  title: "Games | Kapil Daryani",
  description:
    "Browser games built by Kapil Daryani: a number-guessing cricket chase, a movie producer tycoon, a horror survival game and a relaxed city walk.",
  alternates: {
    canonical: "/games",
  },
};

export default function GamesPage() {
  return (
    <main className="listing-page">
      <section className="pp-hero">
        <div className="container">
          <p className="pp-eyebrow">{"< Player one, ready? />"}</p>
          <h1>
            Games I&apos;ve <span>built</span>
          </h1>
          <p className="pp-intro">
            Side projects where I get to have fun with code. Pick one, take on a challenge,
            and see if you can beat it.
          </p>
          <ul className="pp-stats">
            <li>
              <strong>{String(games.length).padStart(2, "0")}</strong>
              <span>Games</span>
            </li>
            <li>
              <strong>{games.reduce((sum, g) => sum + g.tryThis.length, 0)}</strong>
              <span>Challenges to try</span>
            </li>
            <li>
              <strong>∞</strong>
              <span>Replays</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="pp-list">
        <div className="container games-grid">
          {games.map((game, index) => (
            <GameCard key={game.slug} game={game} index={index} />
          ))}
        </div>
      </section>

      <section className="pp-cta">
        <div className="container">
          <h2>
            Beat a challenge? <span className="break">Tell me about it</span>
          </h2>
          <Link href="/contact" className="main-btn">
            Say hi
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
