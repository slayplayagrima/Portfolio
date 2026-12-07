"use client";

import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import { categories, projects } from "@/content/projects";

type Filter = (typeof categories)[number];

// Filter tabs plus the project grid.
export default function WorkGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));
  const count = (c: Filter) => (c === "All" ? projects.length : projects.filter((p) => p.categories.includes(c)).length);

  return (
    <>
      <div className="work-filters" role="group" aria-label="Filter projects">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            className="work-filter"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
          >
            {c}
            <span className="work-filter-count">{String(count(c)).padStart(2, "0")}</span>
          </button>
        ))}
      </div>
      <ul className="work-grid">
        {shown.map((p) => (
          <li key={p.slug}>
            <ProjectCard project={p} index={projects.indexOf(p)} />
          </li>
        ))}
      </ul>
    </>
  );
}
