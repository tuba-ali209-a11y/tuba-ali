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

        {/* Details reveal on hover */}
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/40 to-transparent p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
          <div className="translate-y-3 transition-transform duration-500 group-hover:translate-y-0 group-focus-visible:translate-y-0">
            <p className="text-xs tracking-widest text-white/60 uppercase">
              {project.category} · {project.year}
            </p>
            <h3 className="mt-2 font-display text-3xl leading-tight text-white md:text-4xl">
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-white/70">{project.subtitle}</p>
            <span className="mt-4 inline-block text-xs tracking-widest text-white uppercase">
              View case study →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
