import Link from "next/link";
import type { CSSProperties } from "react";
import { projects } from "@/content/projects";
import Reveal from "@/components/ui/Reveal";

// End of a case study: a giant link to the next project, then the others.
export default function MoreWork({ index }: { index: number }) {
  const next = projects[(index + 1) % projects.length];
  const others = projects.filter((_, i) => i !== index && i !== (index + 1) % projects.length).slice(0, 3);
  const style = { "--tint-a": next.tint[0], "--tint-b": next.tint[1] } as CSSProperties;

  return (
    <section className="more" aria-labelledby="more-title">
      <Reveal>
        <p className="t-label more-label" id="more-title">
          Next project
        </p>
        <Link href={`/work/${next.slug}`} className="more-next" style={style}>
          <span className="more-next-glow" aria-hidden="true" />
          <span className="more-next-title">{next.title}</span>
          <span className="more-next-arrow" aria-hidden="true">
            →
          </span>
        </Link>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="more-others">
          <span className="t-label">More work</span>
          <ul>
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}`} className="more-other">
                  {p.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/#work" className="more-other more-all">
                All work
              </Link>
            </li>
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
