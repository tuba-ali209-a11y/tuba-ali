import { Link } from "@tanstack/react-router";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link to="/work/$slug" params={{ slug: project.slug }} className="group block">
      <div className="card-zoom relative overflow-hidden rounded-2xl bg-card">
        <img
          src={project.cover}
          alt={project.title}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover"
        />

        <div className="pointer-events-none absolute inset-0 hidden flex-col justify-end bg-gradient-to-t from-background/95 via-background/70 to-transparent p-5 opacity-0 transition-opacity duration-500 sm:p-6 md:flex md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
          <div className="translate-y-3 transition-transform duration-500 md:group-hover:translate-y-0 md:group-focus-visible:translate-y-0">
            <p className="text-xs tracking-widest text-foreground/70 uppercase">
              {project.category} · {project.year}
            </p>
            <h3 className="mt-2 font-display text-3xl leading-tight text-foreground md:text-4xl">
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-foreground/80 md:hidden">{project.blurb}</p>
            <p className="mt-2 hidden text-sm text-foreground/80 md:block">
              {project.subtitle}
            </p>
            <span className="mt-4 inline-block text-xs tracking-widest text-foreground uppercase">
              View case study →
            </span>
          </div>
        </div>
      </div>
      <div className="mt-4 md:hidden">
        <p className="text-xs tracking-widest text-muted-foreground uppercase">
          {project.category} · {project.year}
        </p>
        <h3 className="mt-2 font-display text-3xl leading-tight text-foreground">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {project.blurb}
        </p>
        <span className="mt-3 inline-block text-xs tracking-widest text-foreground uppercase">
          View case study →
        </span>
      </div>
    </Link>
  );
}
