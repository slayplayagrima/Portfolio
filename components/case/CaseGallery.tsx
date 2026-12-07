"use client";

import { useRef, type CSSProperties } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import type { Project } from "@/content/projects";
import { ease } from "@/lib/motion";

// A large cover that opens out of a rounded window and drifts slowly as
// you scroll, then any screenshots in a two-column grid.
export default function CaseGallery({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const shots = project.caseStudy?.shots ?? [];
  const style = { "--tint-a": project.tint[0], "--tint-b": project.tint[1] } as CSSProperties;

  return (
    <div className="case-gallery">
      <motion.div
        ref={ref}
        className="card-cover case-hero"
        style={style}
        initial={{ clipPath: "inset(12% 10% 12% 10% round 120px)" }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0% round 28px)" }}
        viewport={{ once: false, amount: 0.25 }}
        transition={{ duration: 1.3, ease }}
      >
        <motion.div className="case-hero-inner" style={{ y }}>
          {project.image ? (
            <Image src={project.image} alt={`${project.title} screenshot`} fill sizes="100vw" className="card-image" />
          ) : (
            <span className="card-cover-bg" aria-hidden="true" />
          )}
        </motion.div>
        {!project.image && (
          <span className="card-cover-word case-hero-word" aria-hidden="true">
            {project.title}
          </span>
        )}
      </motion.div>

      {shots.length > 0 && (
        <ul className="case-shots">
          {shots.map((src, i) => (
            <motion.li
              key={src}
              initial={{ opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 1, ease, delay: (i % 2) * 0.12 }}
            >
              <div className="case-shot">
                <Image src={src} alt={`${project.title} screenshot ${i + 1}`} fill sizes="(max-width: 820px) 100vw, 50vw" />
              </div>
            </motion.li>
          ))}
        </ul>
      )}
    </div>
  );
}
