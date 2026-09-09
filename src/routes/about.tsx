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
          <p>I like to look a little closer.</p>
          <p>
            At the things people overlook, the stories hidden in everyday
            experiences, and the small details that shape how we feel and
            behave. I&apos;m Tuba Ali—a UX designer and illustrator, curious
            about people and the worlds they create around themselves.
          </p>
          <p>
            My practice moves between research, UX, visual design, and
            illustration. I enjoy finding connections between them and turning
            observations into work that feels thoughtful, clear, and human.
            Growing up in Lucknow, surrounded by its architecture, craft, and
            layered stories, has also shaped how I look at people, places, and
            everyday life.
          </p>
          <p>
            For me, design is less about making things look right—and more about
            discovering what makes them meaningful.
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
