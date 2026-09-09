import { Link } from "@tanstack/react-router";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      to="/work/$slug"
      params={{ slug: project.slug }}
      className="group block"
    >
      <div className="card-zoom overflow-hidden rounded-2xl bg-card">
        <img
          src={project.cover}
          alt={project.title}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover"
        />
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-2xl leading-tight md:text-3xl">
          {project.title}
        </h3>
        <span className="shrink-0 text-sm text-muted-foreground">
          {project.year}
        </span>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{project.subtitle}</p>
    </Link>
  );
}
