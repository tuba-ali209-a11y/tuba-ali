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

        {/* Details stay visible on touch screens and reveal on larger screens. */}
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-background/95 via-background/70 to-transparent p-5 opacity-100 transition-opacity duration-500 sm:p-6 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
          <div className="translate-y-0 transition-transform duration-500 md:translate-y-3 md:group-hover:translate-y-0 md:group-focus-visible:translate-y-0">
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
    </Link>
  );
}
