"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { filters, projects, type Project } from "@/content/projects";
import { ease } from "@/lib/motion";
import Chip from "@/components/ui/Chip";
import ProjectCard from "@/components/ProjectCard";

type Filter = (typeof filters)[number];

// Deck geometry, in vh: each cover slot is SLOT tall with GAP below it,
// plus END of extra scroll after the last one.
const SLOT = 56;
const GAP = 30;
const END = 24;
// Scroll progress (0..1) at which cover i of n settles at the top.
const at = (i: number, n: number) =>
  Math.max(0, Math.min(1, (i * (SLOT + GAP)) / (n * (SLOT + GAP) + END - 100)));

// One tilted cover in the stack. It swings in, settles flat, then tips the
// other way and darkens as the next cover lands on top of it.
function StackCover({ p, i, n, progress }: { p: Project; i: number; n: number; progress: MotionValue<number> }) {
  const before = at(i - 1, n);
  const settled = at(i, n);
  const after = at(i + 1, n);
  const tilt = i % 2 ? 4 : -4;
  const rotate = useTransform(progress, [before, settled, after], [i === 0 ? 0 : tilt * 2.5, 0, -tilt]);
  const scale = useTransform(progress, [settled, after], [1, 0.9]);
  const brightness = useTransform(progress, [settled, after], [1, 0.35]);
  const filter = useTransform(brightness, (v) => `brightness(${v})`);
  const style = { "--tint-a": p.tint[0], "--tint-b": p.tint[1] } as CSSProperties;

  return (
    <div className="deck-slot" style={{ height: `${SLOT}vh`, marginBottom: `${GAP}vh` }}>
      <motion.div className="deck-print" style={{ rotate, scale, filter }}>
        <Link className="card-cover deck-cover" style={style} href={`/work/${p.slug}`} aria-label={`${p.title} case study`}>
          <span className="card-cover-bg" aria-hidden="true" />
          <span className="card-cover-word" aria-hidden="true">
            {p.title}
          </span>
        </Link>
      </motion.div>
    </div>
  );
}

// The project text pinned on the left. Each line swaps in with a soft blur.
const line = {
  hide: { y: 28, opacity: 0, filter: "blur(8px)" },
  show: { y: 0, opacity: 1, filter: "blur(0px)", transition: { duration: 0.6, ease } },
  out: { y: -20, opacity: 0, filter: "blur(6px)", transition: { duration: 0.3 } },
};

function StoryText({ p, k }: { p: Project; k: number }) {
  const lines: ReactNode[] = [
    <span key="n" className="deck-num">{String(k + 1).padStart(2, "0")}</span>,
    <h3 key="t" className="deck-title">{p.title}</h3>,
    <p key="c" className="t-label deck-cats">
      {p.categories.join(" · ")}
      {p.year && ` — ${p.year}`}
    </p>,
    <p key="s" className="deck-summary">{p.summary}</p>,
    <ul key="k" className="card-stack" aria-label="Built with">
      {p.stack.map((s) => (
        <li key={s}>
          <Chip>{s}</Chip>
        </li>
      ))}
    </ul>,
  ];
  lines.push(
    <div key="l" className="deck-links">
      <Link className="deck-link" href={`/work/${p.slug}`}>
        View case study <span aria-hidden="true">→</span>
      </Link>
      {p.live && (
        <a className="deck-link deck-link-soft" href={p.live} target="_blank" rel="noreferrer">
          Live site <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>,
  );
  return (
    <motion.div
      key={p.slug}
      initial="hide"
      animate="show"
      exit="out"
      variants={{ show: { transition: { staggerChildren: 0.06 } }, out: { transition: { staggerChildren: 0.03 } } }}
    >
      {lines.map((el, j) => (
        <motion.div key={j} variants={line}>
          {el}
        </motion.div>
      ))}
    </motion.div>
  );
}

// Desktop: text pinned on the left, a stack of tilted covers on the right.
function SplitDeck({ list }: { list: Project[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = list.length;
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    let k = 0;
    for (let i = 0; i < n; i++) if (v >= at(i, n) - 0.04) k = i;
    setActive(k);
  });
  const k = Math.min(active, n - 1);

  return (
    <div ref={ref} className="deck" style={{ paddingBottom: `${END}vh` }}>
      <div className="deck-left">
        <div className="deck-sticky">
          <AnimatePresence mode="wait" initial={false}>
            <StoryText key={list[k].slug} p={list[k]} k={k} />
          </AnimatePresence>
          <div className="deck-dots" aria-hidden="true">
            {list.map((q, j) => (
              <span key={q.slug} className={j === k ? "is-on" : ""} />
            ))}
          </div>
        </div>
      </div>
      <div className="deck-right">
        {list.map((q, i) => (
          <StackCover key={q.slug} p={q} i={i} n={n} progress={scrollYProgress} />
        ))}
      </div>
    </div>
  );
}

// Filters first, then the deck for the chosen group. Phones get a simple
// list of cards instead, since the split layout needs a wide screen.
export default function WorkDeck() {
  const [filter, setFilter] = useState<Filter>("All");
  const list = filter === "All" ? projects : projects.filter((p) => p.group === filter);
  const count = (f: Filter) => (f === "All" ? projects.length : projects.filter((p) => p.group === f).length);

  return (
    <MotionConfig reducedMotion="user">
      <div className="work-filters" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button key={f} type="button" className="work-filter" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f}
            <span className="work-filter-count">{String(count(f)).padStart(2, "0")}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease }}
        >
          <div className="deck-desktop">
            <SplitDeck list={list} />
          </div>
          <ul className="work-list deck-phone">
            {list.map((p) => (
              <motion.li
                key={p.slug}
                initial={{ opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.9, ease }}
              >
                <ProjectCard project={p} index={projects.indexOf(p)} />
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}
