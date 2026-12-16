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
  const { video } = project;
  const otherProjects = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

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

        <header className="pt-10 md:pt-16">
          <h1 className="font-display text-5xl leading-[1.05] md:text-7xl">
            {project.title}
          </h1>
          <p className="mt-4 font-display text-2xl text-muted-foreground md:text-3xl">
            {project.client}
          </p>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            {project.subtitle}
          </p>
        </header>

        <section className="grid gap-12 border-t border-border pt-14 pb-20 md:grid-cols-[1fr_auto] md:gap-20 md:pb-28">
          <div>
            <p className="text-xs tracking-widest text-muted-foreground uppercase">
              About
            </p>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed">{project.about}</p>
          </div>
          <dl className="space-y-8 md:w-56">
            {[
              ["My Role", project.role],
              ["Timeline", project.timeline],
              ["Tools", project.tools],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs tracking-widest text-muted-foreground uppercase">
                  {label}
                </dt>
                <dd className="mt-2">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="pb-24">
          {project.gallery.map((src, i) => (
            <div key={src}>
              <img
                src={src}
                alt={`${project.title} — case study image ${i + 1}`}
                loading="lazy"
                className="block w-full bg-card"
              />
              {video && video.afterGalleryImage === i + 1 && (
                <div className="aspect-video w-full">
                  <iframe
                    src={video.embedUrl}
                    title={video.title}
                    loading="lazy"
                    allowFullScreen
                    className="block size-full border-0"
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        <section className="border-t border-border pt-16 pb-8">
          <h2 className="mb-8 font-display text-3xl sm:text-4xl">More projects</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((otherProject) => (
              <ProjectCard key={otherProject.slug} project={otherProject} />
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
