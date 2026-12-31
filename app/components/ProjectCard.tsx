import { ArrowUpRight, Github } from "lucide-react";
import type { PortfolioProject } from "../data/projects";

interface ProjectCardProps {
  project: PortfolioProject;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex min-h-[285px] flex-col rounded-2xl border border-border bg-background p-6 transition-colors hover:border-foreground sm:p-8">
      <div className="flex items-center justify-between border-b border-border pb-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{project.category || "Selected project"}</p>
        <ArrowUpRight size={18} className="text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
      </div>

      <div className="flex flex-1 flex-col py-6">
        <h2 className="mb-3 font-display text-2xl font-semibold leading-tight tracking-[-0.04em] text-foreground sm:text-3xl">
          {project.title}
        </h2>
        <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {project.description}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-border pt-5">
        {project.link && (
          <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2.5 text-xs font-medium text-background transition-colors hover:bg-neutral-700">
            {project.linkLabel || "Visit project"} <ArrowUpRight size={14} />
          </a>
        )}
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-foreground">
            <Github size={14} /> Source
          </a>
        )}
      </div>
    </article>
  );
}
