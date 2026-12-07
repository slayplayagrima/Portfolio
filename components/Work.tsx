import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/content/projects";

// Selected Work: a filterable grid of project cards.
export default function Work() {
  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="container">
        <SectionHeading
          label="Selected work"
          ghost="Work"
          aside={<p className="t-body section-note">{String(projects.length).padStart(2, "0")} projects across web, AI, data and quant.</p>}
        >
          <span id="work-title">
            Selected <em className="t-italic">work</em>
          </span>
        </SectionHeading>
        <ul className="work-grid">
          {projects.map((p, i) => (
            <li key={p.slug}>
              <ProjectCard project={p} index={i} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
