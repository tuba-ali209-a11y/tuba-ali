import { createFileRoute } from "@tanstack/react-router";
import { categories, projects } from "@/lib/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { SiteNav, SiteFooter } from "@/components/SiteChrome";
import { PortfolioDetails } from "@/components/PortfolioDetails";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tuba Ali — UX/UI Designer & Artist" },
      {
        name: "description",
        content:
          "I'm Tuba Ali. I design experiences grounded in research and brought to life through interaction.",
      },
      { property: "og:title", content: "Tuba Ali — UX/UI Designer & Artist" },
      {
        property: "og:description",
        content:
          "I'm Tuba Ali. I design experiences grounded in research and brought to life through interaction.",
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
        <section className="pt-20 pb-32 sm:pt-24 sm:pb-40 lg:pt-28 lg:pb-48">
          <h1 className="mx-auto max-w-5xl text-center font-display text-4xl leading-[1.12] text-balance sm:text-5xl md:text-6xl lg:text-7xl">
            I'm <span className="italic">Tuba Ali</span>. I design{" "}
            <span className="hero-word text-sky">
              experiences
            </span>{" "}
            <span className="hero-word text-spark">grounded</span>{" "}
            <span className="hero-word text-leaf">in research</span>{" "}
            and brought to life through interaction.
          </h1>
          <a
            href="#work"
            className="link-underline mx-auto mt-10 block w-fit text-center text-sm tracking-widest text-muted-foreground uppercase hover:text-foreground sm:mt-12"
          >
            Explore projects ↓
          </a>
        </section>

        {/* Work, grouped by type */}
        <div id="work" className="mx-auto max-w-5xl scroll-mt-8 space-y-28 pb-8">
          {categories.map((cat) => (
            <section key={cat}>
              <h2 className="mb-10 text-sm font-bold tracking-widest text-muted-foreground uppercase">
                {cat}
              </h2>
              <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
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

      <PortfolioDetails />
      <SiteFooter />
    </div>
  );
}
