"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/content/projects";
import { ease } from "@/lib/motion";
import Button from "@/components/ui/Button";
import Chip from "@/components/ui/Chip";

const rise = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease } },
};

// Top of a case study: back link, number, big serif title, summary,
// category tags and links to the live site and code.
export default function CaseHeader({ project, index }: { project: Project; index: number }) {
  const { title, summary, categories, year, live, github } = project;
  return (
    <motion.header
      className="case-head"
      initial="hidden"
      animate="show"
      transition={{ staggerChildren: 0.08, delayChildren: 0.35 }}
    >
      <motion.div variants={rise}>
        <Link href="/#work" className="case-back">
          <span aria-hidden="true">←</span> All work
        </Link>
      </motion.div>
      <motion.p variants={rise} className="t-label case-kicker">
        Case study — {String(index + 1).padStart(2, "0")}
        {year && ` · ${year}`}
      </motion.p>
      <h1 className="case-title" aria-label={title}>
        {title.split("").map((ch, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            style={{ display: "inline-block", whiteSpace: "pre" }}
            variants={{
              hidden: { opacity: 0, y: "0.4em", filter: "blur(10px)" },
              show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, ease, delay: 0.4 + i * 0.045 } },
            }}
          >
            {ch}
          </motion.span>
        ))}
      </h1>
      <motion.p variants={rise} className="case-summary">
        {summary}
      </motion.p>
      <motion.div variants={rise} className="case-head-row">
        <ul className="card-stack case-tags" aria-label="Categories">
          {categories.map((c) => (
            <li key={c}>
              <Chip>{c}</Chip>
            </li>
          ))}
        </ul>
        <div className="case-links">
          {live && (
            <Button href={live} external>
              Live site
            </Button>
          )}
          {github && (
            <Button href={github} external variant="ghost">
              GitHub
            </Button>
          )}
        </div>
      </motion.div>
    </motion.header>
  );
}
