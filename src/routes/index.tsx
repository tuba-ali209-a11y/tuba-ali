import { createFileRoute } from "@tanstack/react-router";
import { categories, projects } from "@/lib/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { SiteNav, SiteFooter } from "@/components/SiteChrome";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tuba Ali — UX/UI Designer & Artist" },
      {
        name: "description",
        content:
          "Tuba Ali is a UX designer combining research, strategy, and visual thinking to create thoughtful digital experiences.",
      },
      { property: "og:title", content: "Tuba Ali — UX/UI Designer & Artist" },
      {
        property: "og:description",
        content:
          "Tuba Ali is a UX designer combining research, strategy, and visual thinking to create thoughtful digital experiences.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen">
      <SiteNav />

      <main className="mx-auto max-w-6xl px-6">
        {/* Hero */}
        <section className="pt-16 pb-28 md:pt-24 md:pb-40">
          <h1 className="max-w-4xl font-display text-5xl leading-[1.08] md:text-7xl">
            <span className="italic">Tuba Ali</span> is a UX designer combining{" "}
            <span className="hero-word text-sky">research</span>,{" "}
            <span className="hero-word text-spark">strategy</span>, and visual
            thinking to create{" "}
            <span className="hero-word text-leaf">thoughtful</span> digital
            experiences.
          </h1>
          <a
            href="#work"
            className="link-underline mt-12 inline-block text-sm tracking-widest text-muted-foreground uppercase hover:text-foreground"
          >
            Explore projects ↓
          </a>
        </section>

        {/* Work, grouped by type */}
        <div id="work" className="scroll-mt-8 space-y-28 pb-8">
          {categories.map((cat) => (
            <section key={cat}>
              <h2 className="mb-10 text-sm font-bold tracking-widest text-muted-foreground uppercase">
                {cat}
              </h2>
              <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
                {projects
                  .filter((p) => p.category === cat)
                  .map((p) => (
                    <ProjectCard key={p.slug} project={p} />
                  ))}
              </div>
            </section>
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
