import type { Metadata } from "next";
import Link from "next/link";

import Footer from "../components/Footer";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

export const metadata: Metadata = {
  title: "Projects | Kapil Daryani",
  description:
    "Selected projects by Kapil Daryani: AI chatbot platforms, a cross-platform AI fashion app, and fast, SEO-friendly websites built with React.js, Next.js, React Native and Gatsby.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <main className="listing-page">
      <section className="pp-hero">
        <div className="container">
          <p className="pp-eyebrow">{"< Selected work />"}</p>
          <h1>
            Things I&apos;ve <span>launched</span>
          </h1>
          <p className="pp-intro">
            A closer look at the products I&apos;ve built: what each one is, the part I
            played, and why it matters to the people using it.
          </p>
          <ul className="pp-stats">
            <li>
              <strong>{String(projects.length).padStart(2, "0")}</strong>
              <span>Featured projects</span>
            </li>
            <li>
              <strong>15+</strong>
              <span>Projects delivered</span>
            </li>
            <li>
              <strong>4.5+</strong>
              <span>Years shipping</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="pp-list">
        <div className="container">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              total={projects.length}
            />
          ))}
        </div>
      </section>

      <section className="pp-cta">
        <div className="container">
          <h2>
            Got an idea <span className="break">ready for launch?</span>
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
