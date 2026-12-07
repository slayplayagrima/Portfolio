"use client";

import { useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { ease } from "@/lib/motion";
import ProjectCard from "@/components/ProjectCard";
import { categories, projects } from "@/content/projects";

type Filter = (typeof categories)[number];

// Filter tabs plus the project grid.
export default function WorkGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));
  const count = (c: Filter) => (c === "All" ? projects.length : projects.filter((p) => p.categories.includes(c)).length);

  return (
    <MotionConfig reducedMotion="user">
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
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p, i) => (
            <motion.li
              key={p.slug}
              layout
              // Rise in every time a card scrolls into view and sink back out
              // as it leaves; the right column follows the left a beat later.
              initial={{ opacity: 0, y: 64 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24, transition: { duration: 0.3 } }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 1.1, ease, delay: (i % 2) * 0.15, layout: { duration: 0.7, ease } }}
            >
              <ProjectCard project={p} index={projects.indexOf(p)} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </MotionConfig>
  );
}
