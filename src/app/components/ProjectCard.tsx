"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";

import type { Project } from "../data/projects";

type Tab = "about" | "work" | "impact";

const tabs: { id: Tab; label: string }[] = [
  { id: "about", label: "About" },
  { id: "work", label: "What I did" },
  { id: "impact", label: "Usefulness" },
];

type ProjectCardProps = {
  project: Project;
  index: number;
  total: number;
};

export default function ProjectCard({ project, index, total }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>("about");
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

  // Moves the glow under the cursor.
  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  const domain = project.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  const number = String(index + 1).padStart(2, "0");
  const totalNumber = String(total).padStart(2, "0");

  return (
    <article
      ref={cardRef}
      id={project.slug}
      className={`case-card ${index % 2 !== 0 ? "is-reversed" : ""} ${isVisible ? "is-visible" : ""}`}
      onMouseMove={handleMouseMove}
    >
      <a
        href={project.href}
        target="_blank"
        rel="noreferrer"
        className="case-media"
        aria-label={`Open ${project.name} live site`}
      >
        <div className="case-media__bar">
          <span />
          <span />
          <span />
          <p>{domain}</p>
        </div>
        <div className="case-media__image">
          <Image
            src={project.image}
            alt={`${project.name}: ${project.title}`}
            sizes="(max-width: 1100px) 100vw, 55vw"
            placeholder="blur"
          />
        </div>
      </a>

      <div className="case-content">
        <div className="case-meta">
          <span className="case-index">
            {number} <em>/ {totalNumber}</em>
          </span>
          <span className="case-category">{project.category}</span>
        </div>

        <h2>{project.name}</h2>
        <p className="case-title">{project.title}</p>

        <div className="case-tabs" role="tablist" aria-label={`${project.name} details`}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`${project.slug}-tab-${tab.id}`}
              aria-selected={activeTab === tab.id}
              aria-controls={`${project.slug}-panel-${tab.id}`}
              className={activeTab === tab.id ? "active" : ""}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="case-panels">
          <div
            role="tabpanel"
            id={`${project.slug}-panel-about`}
            aria-labelledby={`${project.slug}-tab-about`}
            hidden={activeTab !== "about"}
          >
            <p>{project.about}</p>
          </div>
          <div
            role="tabpanel"
            id={`${project.slug}-panel-work`}
            aria-labelledby={`${project.slug}-tab-work`}
            hidden={activeTab !== "work"}
          >
            <ul>
              {project.whatIDid.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div
            role="tabpanel"
            id={`${project.slug}-panel-impact`}
            aria-labelledby={`${project.slug}-tab-impact`}
            hidden={activeTab !== "impact"}
          >
            <p>{project.usefulness}</p>
          </div>
        </div>

        <div className="case-stack">
          <p className="case-label">Stack</p>
          <ul>
            {project.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <a href={project.href} target="_blank" rel="noreferrer" className="main-btn case-link">
          Visit live site
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </a>
      </div>
    </article>
  );
}
