import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import Chip from "@/components/ui/Chip";

// One project card, linking to its case study page: a cover (real screenshot, or a generated stippled cover in the
// project's colours), then its number, title, summary and stack.
export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { title, summary, categories, stack, year, image, tint } = project;
  const coverStyle = { "--tint-a": tint[0], "--tint-b": tint[1] } as CSSProperties;

  const body = (
    <>
      <div className="card-cover" style={coverStyle}>
        <span className="card-cover-bg" aria-hidden="true" />
        {image ? (
          <Image src={image} alt={`${title} screenshot`} fill sizes="(max-width: 820px) 100vw, 50vw" className="card-image" />
        ) : (
          <span className="card-cover-word" aria-hidden="true">
            {title}
          </span>
        )}
        <span className="card-arrow" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
      <div className="card-meta">
        <span className="card-index t-label">{String(index + 1).padStart(2, "0")}</span>
        <span className="card-cats t-label">
          {categories.join(" · ")}
          {year && ` — ${year}`}
        </span>
      </div>
      <h3 className="card-title">{title}</h3>
      <p className="card-summary t-body">{summary}</p>
      <ul className="card-stack" aria-label="Built with">
        {stack.map((s) => (
          <li key={s}>
            <Chip>{s}</Chip>
          </li>
        ))}
      </ul>
    </>
  );

  return (
    <Link className="card" href={`/work/${project.slug}`} aria-label={`${title} case study`}>
      {body}
    </Link>
  );
}
