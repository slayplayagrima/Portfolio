import SectionHeading from "@/components/ui/SectionHeading";
import WorkGrid from "@/components/WorkGrid";
import Reveal from "@/components/ui/Reveal";
import { projects } from "@/content/projects";

// Selected Work: a filterable grid of project cards.
export default function Work() {
  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="container">
        <Reveal>
        <SectionHeading
          label="Selected work"
          ghost="Work"
          aside={<p className="t-body section-note">{String(projects.length).padStart(2, "0")} projects across AI/ML and full-stack development.</p>}
        >
          <span id="work-title">
            Selected <em className="t-italic">work</em>
          </span>
        </SectionHeading>
        </Reveal>
        <WorkGrid />
      </div>
    </section>
  );
}
