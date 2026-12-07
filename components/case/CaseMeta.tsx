import type { Project } from "@/content/projects";
import Reveal from "@/components/ui/Reveal";

// A row of facts under the header: role, timeline, team and stack.
// Only the facts that are filled in are shown.
export default function CaseMeta({ project }: { project: Project }) {
  const cs = project.caseStudy ?? {};
  const items: { label: string; value: React.ReactNode }[] = [];
  if (cs.role) items.push({ label: "Role", value: cs.role });
  if (cs.timeline || project.year) items.push({ label: "Timeline", value: cs.timeline ?? project.year });
  if (cs.team) items.push({ label: "Team", value: cs.team });
  items.push({
    label: "Stack",
    value: (
      <ul className="case-meta-stack">
        {project.stack.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    ),
  });

  return (
    <dl className="case-meta">
      {items.map((it, i) => (
        <Reveal key={it.label} delay={i * 0.08} className="case-meta-item">
          <dt className="t-label">{it.label}</dt>
          <dd>{it.value}</dd>
        </Reveal>
      ))}
    </dl>
  );
}
