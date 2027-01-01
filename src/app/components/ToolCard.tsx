import type { Tool } from "../data/tools";
import KhataPreview from "./KhataPreview";
import StockAverageCalculator from "./StockAverageCalculator";

const icons: Record<Tool["slug"], JSX.Element> = {
  khata: (
    <>
      <path d="M6 5h11a3 3 0 0 1 3 3v12H9a3 3 0 0 1-3-3z" />
      <path d="M6 17a3 3 0 0 1 3-3h11" />
      <path d="M10 8h6M10 11h4" />
    </>
  ),
  "stock-average": (
    <>
      <path d="M3 20h18" />
      <path d="m4 16 5-5 4 3 7-8" />
      <path d="M15 6h5v5" />
    </>
  ),
};

type ToolCardProps = {
  tool: Tool;
  index: number;
};

export default function ToolCard({ tool, index }: ToolCardProps) {
  return (
    <article id={tool.slug} className={`tool-card ${index % 2 !== 0 ? "is-reversed" : ""}`}>
      <div className="tool-info">
        <div className="tool-title">
          <span className="tool-icon">
            <svg
              viewBox="0 0 24 24"
              width="26"
              height="26"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {icons[tool.slug]}
            </svg>
          </span>
          <div>
            <span className="case-category">{tool.category}</span>
            <h2>{tool.name}</h2>
          </div>
        </div>

        <p className="case-title">{tool.tagline}</p>
        <p className="tool-description">{tool.description}</p>

        <div className="tool-grid">
          <div>
            <p className="case-label">What it does</p>
            <ul className="game-fun">
              {tool.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="case-label">How it works</p>
            <ol className="game-quests">
              {tool.howItWorks.map((step, i) => (
                <li key={step}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="tool-for">
          <p className="case-label">Who it&apos;s for</p>
          <p>{tool.forWho}</p>
        </div>

        <div className="game-actions">
          {tool.href ? (
            <a href={tool.href} target="_blank" rel="noreferrer" className="main-btn">
              Open {tool.name}
            </a>
          ) : (
            <span className="coming-soon">Link coming soon</span>
          )}
        </div>
      </div>

      <div className="tool-visual">
        {tool.slug === "stock-average" ? <StockAverageCalculator /> : <KhataPreview />}
      </div>
    </article>
  );
}
