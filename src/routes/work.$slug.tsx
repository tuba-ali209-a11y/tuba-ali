import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getProject, projects } from "@/lib/projects";
import { SiteNav, SiteFooter } from "@/components/SiteChrome";
import { ProjectCard } from "@/components/ProjectCard";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Project"} — Tuba Ali` },
      { name: "description", content: loaderData?.blurb ?? "" },
      { property: "og:title", content: `${loaderData?.title ?? "Project"} — Tuba Ali` },
      { property: "og:description", content: loaderData?.blurb ?? "" },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectPage,
});

function ProjectPage() {
  const project = Route.useLoaderData();
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length]!;

  return (
    <div className="min-h-screen">
      <SiteNav />

      <main className="mx-auto max-w-5xl px-6">
        <Link
          to="/"
          className="link-underline text-sm text-muted-foreground hover:text-foreground"
        >
          ← All work
        </Link>

        <header className="pt-10 pb-16 md:pt-16 md:pb-24">
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <h1 className="font-display text-4xl leading-tight md:text-6xl">
              {project.title}
            </h1>
            <span className="text-sm text-muted-foreground">{project.year}</span>
          </div>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            {project.blurb}
          </p>
          <p className="mt-6 text-xs tracking-widest text-muted-foreground uppercase">
            {project.category}
          </p>
        </header>

        <div className="space-y-6 pb-24">
          {project.gallery.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={`${project.title} — case study image ${i + 1}`}
              loading="lazy"
              className="w-full rounded-2xl bg-card"
            />
          ))}
        </div>

        <section className="border-t border-border pt-16 pb-8">
          <p className="mb-8 text-sm tracking-widest text-muted-foreground uppercase">
            Next project
          </p>
          <div className="max-w-xl">
            <ProjectCard project={next} />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
