import Link from "next/link";

import { games } from "../data/games";
import { tools } from "../data/tools";

const cards = [
  {
    href: "/games",
    count: games.length,
    countLabel: "Games",
    title: "Play",
    description: "Side projects built for fun. Take on a challenge and see if you can beat it.",
    items: games.map((game) => game.name),
    cta: "Explore games",
    className: "is-games",
    icon: (
      <>
        <rect x="2" y="7" width="20" height="11" rx="5" />
        <path d="M7 10.5v4M5 12.5h4" />
        <circle cx="15.5" cy="11.5" r="1" fill="currentColor" />
        <circle cx="18" cy="13.5" r="1" fill="currentColor" />
      </>
    ),
  },
  {
    href: "/tools",
    count: tools.length,
    countLabel: "Tools",
    title: "Use",
    description: "Small, focused apps for everyday problems, from tracking money to averaging stocks.",
    items: tools.map((tool) => tool.name),
    cta: "Explore tools",
    className: "is-tools",
    icon: (
      <path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.5-.5-.5-2.5z" />
    ),
  },
];

export default function PlaygroundSection() {
  return (
    <section id="playground" className="playground">
      <div className="container">
        <h2>
          The <span className="break">Playground</span>
        </h2>

        <div className="playground-grid">
          {cards.map((card) => (
            <Link key={card.href} href={card.href} className={`playground-card ${card.className}`}>
              <div className="playground-card__top">
                <span className="playground-card__icon">
                  <svg
                    viewBox="0 0 24 24"
                    width="28"
                    height="28"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {card.icon}
                  </svg>
                </span>
                <span className="playground-card__count">
                  {String(card.count).padStart(2, "0")} {card.countLabel}
                </span>
              </div>

              <h3>{card.title}</h3>
              <p>{card.description}</p>

              <ul>
                {card.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <span className="playground-card__cta">
                {card.cta}
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
