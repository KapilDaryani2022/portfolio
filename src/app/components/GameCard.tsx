"use client";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";

import type { Game, GameTheme } from "../data/games";

const icons: Record<GameTheme, JSX.Element> = {
  pitch: (
    <>
      <g transform="rotate(-35 30 30)">
        <rect x="25" y="4" width="10" height="36" rx="4" />
        <rect x="27.5" y="40" width="5" height="14" rx="2" />
      </g>
      <circle cx="47" cy="46" r="7" />
      <path d="M42.5 41.5c3 3 3 6 0 9M51.5 41.5c-3 3-3 6 0 9" />
    </>
  ),
  cinema: (
    <>
      <path d="M10 28h44v24a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2z" />
      <path d="M9 27 50 15l2.5 8.5L11.5 35.5z" />
      <path d="M20 24l5 7M31 21l5 7M42 18l5 7" />
      <path d="M10 38h44" />
    </>
  ),
  horror: (
    <>
      <path d="M16 56V30a16 16 0 0 1 32 0v26l-5.3-4.5-5.4 4.5-5.3-4.5-5.3 4.5-5.4-4.5z" />
      <circle cx="26" cy="30" r="3" fill="currentColor" />
      <circle cx="38" cy="30" r="3" fill="currentColor" />
      <path d="M28 40c2.5 2 5.5 2 8 0" />
    </>
  ),
  city: (
    <>
      <path d="M6 56h52" />
      <path d="M10 56V32h12v24M22 56V14h14v42M36 56V26h10v30M46 56V38h8v18" />
      <path d="M27 20h4M27 27h4M27 34h4M27 41h4M14 38h4M14 45h4M40 32h2M40 39h2M40 46h2" />
    </>
  ),
};

type GameCardProps = {
  game: Game;
  index: number;
};

export default function GameCard({ game, index }: GameCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = cardRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Small 3D tilt toward the cursor.
  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.setProperty("--ry", `${x * 6}deg`);
    event.currentTarget.style.setProperty("--rx", `${y * -6}deg`);
  };

  const handleMouseLeave = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--ry", "0deg");
    event.currentTarget.style.setProperty("--rx", "0deg");
  };

  return (
    <article
      ref={cardRef}
      id={game.slug}
      className={`game-card theme-${game.theme} ${isVisible ? "is-visible" : ""}`}
      style={{ transitionDelay: isVisible ? `${(index % 2) * 0.12}s` : undefined }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="game-cover">
        <span className="game-chip">{game.genre}</span>
        <span className="game-status">
          <i /> {game.status}
        </span>
        <svg
          className="game-icon"
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {icons[game.theme]}
        </svg>
      </div>

      <div className="game-body">
        <h2>{game.name}</h2>
        <p className="game-tagline">{game.tagline}</p>
        <p className="game-description">{game.description}</p>

        <blockquote className="game-motive">{game.motive}</blockquote>

        <div className="game-section">
          <p className="case-label">Why it&apos;s fun</p>
          <ul className="game-fun">
            {game.funPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="game-section">
          <p className="case-label">Try this</p>
          <ol className="game-quests">
            {game.tryThis.map((quest, i) => (
              <li key={quest}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {quest}
              </li>
            ))}
          </ol>
        </div>

        <div className="game-actions">
          {game.href && (
            <a href={game.href} target="_blank" rel="noreferrer" className="main-btn">
              Play now
            </a>
          )}
          {game.repo && (
            <a href={game.repo} target="_blank" rel="noreferrer" className="main-btn ghost">
              View code
            </a>
          )}
          {!game.href && !game.repo && <span className="coming-soon">Play link coming soon</span>}
        </div>
      </div>
    </article>
  );
}
