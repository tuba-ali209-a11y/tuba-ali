import { createFileRoute } from "@tanstack/react-router";
import { SiteNav, SiteFooter, EMAIL, LINKEDIN } from "@/components/SiteChrome";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Tuba Ali" },
      {
        name: "description",
        content:
          "Tuba Ali is a designer and artist passionate about research, problem-solving, art, and end-to-end digital products.",
      },
      { property: "og:title", content: "About — Tuba Ali" },
      {
        property: "og:description",
        content:
          "Tuba Ali is a designer and artist passionate about research, problem-solving, art, and end-to-end digital products.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="min-h-screen">
      <SiteNav />
      <main className="mx-auto max-w-3xl px-6 pt-16 pb-8 md:pt-24">
        <h1 className="font-display text-5xl leading-[1.08] md:text-6xl">
          Hi! I&apos;m <span className="hero-word text-spark">Tuba.</span>
        </h1>
        <div className="mt-10 space-y-6 text-lg leading-relaxed text-muted-foreground">
          <p>
            I&apos;m a designer and artist passionate about research,
            problem-solving, art, and end-to-end digital products.
          </p>
          <p>
            My work spans UX/UI design, research, and graphic design — from
            career-literacy apps and parenting companions to culture-inspired
            vehicle graphics. I love taking a fuzzy problem, digging into how
            people actually behave, and shaping it into something clear,
            useful, and a little bit delightful.
          </p>
          <p>
            When I&apos;m not designing screens, I&apos;m studying how
            generative AI is reshaping the craft — and making art.
          </p>
        </div>
        <div className="mt-14 flex flex-wrap gap-x-10 gap-y-4 text-sm">
          <a href={`mailto:${EMAIL}`} className="link-underline text-muted-foreground hover:text-foreground">
            {EMAIL}
          </a>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noreferrer"
            className="link-underline text-muted-foreground hover:text-foreground"
          >
            LinkedIn
          </a>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
