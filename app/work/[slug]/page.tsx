import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import CaseHeader from "@/components/case/CaseHeader";
import CaseMeta from "@/components/case/CaseMeta";
import CaseGallery from "@/components/case/CaseGallery";
import MoreWork from "@/components/case/MoreWork";
import CaseBody from "@/components/case/CaseBody";
import { projects } from "@/content/projects";

type Params = { params: Promise<{ slug: string }> };

// One page per project, built ahead of time.
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: `${p.title} — Agrima Gusain`, description: p.summary } : {};
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];

  return (
    <>
      <Nav />
      <main className="case">
        <div className="container">
          <CaseHeader project={project} index={index} />
          <CaseMeta project={project} />
          <CaseGallery project={project} />
          <CaseBody project={project} />
          <MoreWork index={index} />
        </div>
      </main>
    </>
  );
}
