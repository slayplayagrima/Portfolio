import type { Project } from "@/content/projects";
import Reveal from "@/components/ui/Reveal";

// The written part of a case study: an overview, numbered highlights and
// an outcome. Sections only appear when they have content.
export default function CaseBody({ project }: { project: Project }) {
  const cs = project.caseStudy;
  if (!cs?.overview && !cs?.highlights?.length && !cs?.outcome) return null;

  return (
    <div className="case-body">
      {cs.overview && (
        <section className="case-block">
          <Reveal className="case-block-head">
            <p className="t-label">/Overview</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="case-lead">{cs.overview}</p>
          </Reveal>
        </section>
      )}

      {cs.highlights && cs.highlights.length > 0 && (
        <section className="case-block">
          <Reveal className="case-block-head">
            <p className="t-label">/What I built</p>
          </Reveal>
          <ol className="case-highlights">
            {cs.highlights.map((h, i) => (
              <li key={h.title}>
                <Reveal delay={(i % 2) * 0.1}>
                  <span className="case-hl-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="case-hl-title">{h.title}</h3>
                  <p className="t-body case-hl-body">{h.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>
      )}

      {cs.outcome && (
        <section className="case-block">
          <Reveal className="case-block-head">
            <p className="t-label">/Outcome</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="case-lead">{cs.outcome}</p>
          </Reveal>
        </section>
      )}
    </div>
  );
}
