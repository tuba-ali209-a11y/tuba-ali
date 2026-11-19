import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import resumeAsset from "@/assets/tuba-ali-resume.pdf.asset.json";
import { SiteNav, SiteFooter, EMAIL, LINKEDIN } from "@/components/SiteChrome";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Tuba Ali" },
      {
        name: "description",
        content:
          "Meet Tuba Ali, an interaction designer and UX researcher working across HCI, design research, prototyping, and emerging technologies.",
      },
      { property: "og:title", content: "About — Tuba Ali" },
      {
        property: "og:description",
        content:
          "Meet Tuba Ali, an interaction designer and UX researcher working across HCI, design research, prototyping, and emerging technologies.",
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
      <main className="mx-auto max-w-6xl px-6 pt-14 pb-8 md:pt-20">
        <section className="max-w-4xl pb-16 md:pb-24">
          <h1 className="font-display text-5xl leading-[1.08] md:text-7xl">
            Hi! I&apos;m <span className="hero-word text-spark">Tuba.</span>
          </h1>
          <p className="mt-8 font-display text-3xl leading-snug md:text-4xl">
            Interaction designer, UX researcher, and artist exploring how people
            make sense of the world around them.
          </p>
          <div className="mt-8 max-w-3xl space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>I like to look a little closer.</p>
            <p>
              At the things people overlook, the stories hidden in everyday
              experiences, and the small details that shape how we feel and
              behave. I&apos;m curious about people and the worlds they create
              around themselves.
            </p>
            <p>
              My practice moves between research, UX, visual design, and
              illustration. I enjoy finding connections between them and
              turning observations into work that feels thoughtful, clear, and
              human. Growing up in Lucknow, surrounded by its architecture,
              craft, and layered stories, has also shaped how I look at people,
              places, and everyday life.
            </p>
            <p>
              With an M.Des in Interaction Design, I bring user-centered design,
              HCI, and research methods together with prototyping and emerging
              technologies. For me, design is less about making things look
              right—and more about discovering what makes them meaningful.
            </p>
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 text-sm">
            <a href={`mailto:${EMAIL}`} className="link-underline text-muted-foreground hover:text-foreground">
              Email
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer"
              className="link-underline text-muted-foreground hover:text-foreground"
            >
              LinkedIn
            </a>
            <Button asChild variant="outline" className="rounded-none">
              <a href={resumeAsset.url} download="Tuba-Ali-Resume.pdf">
                Download resume
              </a>
            </Button>
          </div>
        </section>

        <section className="grid gap-6 border-t border-border py-10 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10">
          <h2 className="text-xs font-bold tracking-widest text-muted-foreground uppercase">
            Education
          </h2>
          <div className="space-y-7">
            <article className="flex flex-col justify-between gap-2 sm:flex-row sm:gap-8">
              <div>
                <h3 className="text-lg font-medium">M.Des — Interaction Design</h3>
                <p className="mt-1 text-muted-foreground">UPES, Dehradun</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  CGPA 8.89/10 · HCI, UX Research, Emerging Technologies, and
                  Immersive Experience Design
                </p>
              </div>
              <p className="shrink-0 text-sm text-muted-foreground">2024–2026</p>
            </article>
            <article className="flex flex-col justify-between gap-2 sm:flex-row sm:gap-8">
              <div>
                <h3 className="text-lg font-medium">Bachelor of Arts (General)</h3>
                <p className="mt-1 text-muted-foreground">IGNOU, Lucknow</p>
              </div>
              <p className="shrink-0 text-sm text-muted-foreground">2017–2020</p>
            </article>
          </div>
        </section>

        <section className="grid gap-6 border-t border-border py-10 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10">
          <h2 className="text-xs font-bold tracking-widest text-muted-foreground uppercase">
            Experience
          </h2>
          <div className="space-y-8">
            <article>
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:gap-8">
                <h3 className="text-lg font-medium">UX/UI Designer · Thor Solutions Pvt. Ltd.</h3>
                <p className="shrink-0 text-sm text-muted-foreground">3 months</p>
              </div>
              <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
                Designed responsive websites, applications, and dashboards.
                Restructured information architecture and sitemaps, then turned
                requirements into wireframes, interaction flows, and polished
                web and mobile prototypes.
              </p>
            </article>
            <article>
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:gap-8">
                <h3 className="text-lg font-medium">UI &amp; Graphic Designer · CSA Labs Pvt. Ltd.</h3>
                <p className="shrink-0 text-sm text-muted-foreground">1 year</p>
              </div>
              <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
                Designed dashboards, client websites, applications, and
                e-commerce interfaces, alongside social media graphics and brand
                identity assets.
              </p>
            </article>
            <article>
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:gap-8">
                <h3 className="text-lg font-medium">Graphic Designer · Summachar Pvt. Ltd.</h3>
                <p className="shrink-0 text-sm text-muted-foreground">6 months</p>
              </div>
              <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
                Created social posts and infographics that made daily news,
                facts, and current affairs clear and approachable.
              </p>
            </article>
          </div>
        </section>

        <section className="grid gap-6 border-t border-border py-10 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10">
          <h2 className="text-xs font-bold tracking-widest text-muted-foreground uppercase">
            Selected projects
          </h2>
          <div className="space-y-7">
            <article>
              <h3 className="text-lg font-medium">Wabi-Sabi · E-commerce concept</h3>
              <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
                Translated the Japanese philosophy of imperfection and
                simplicity into an online shopping experience centered on
                authenticity and individuality.
              </p>
            </article>
            <article>
              <h3 className="text-lg font-medium">Journey Box · Spatial journaling</h3>
              <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
                Explored a mixed-reality journaling companion combining smart
                glasses, a journal app, and haptic interaction, with attention to
                gesture and privacy.
              </p>
            </article>
            <article>
              <h3 className="text-lg font-medium">The Microwave Oven · HCI case study</h3>
              <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
                Studied a familiar physical interface through interviews, task
                analysis, heuristic evaluation, and human-factors principles.
              </p>
            </article>
            <article>
              <h3 className="text-lg font-medium">Kala Katha · Vehicle graphic</h3>
              <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
                Celebrated the craft and cultural heritage along the Lucknow–
                Varanasi route through contemporary visual communication.
              </p>
            </article>
          </div>
        </section>

        <section className="grid gap-6 border-t border-border py-10 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10">
          <h2 className="text-xs font-bold tracking-widest text-muted-foreground uppercase">
            Practice
          </h2>
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="font-medium">Research methods</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Qualitative interviews, user observation, usability testing,
                heuristic evaluation, personas, journey mapping, experimental
                study design, SUS, UEQ+, and mixed methods.
              </p>
            </div>
            <div>
              <h3 className="font-medium">Design expertise</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Human-centered design, HCI, UX strategy, information
                architecture, user flows, wireframing, prototyping, responsive
                interfaces, product thinking, and visual communication.
              </p>
            </div>
            <div>
              <h3 className="font-medium">Areas of interest</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Interaction design, human factors, generative AI, human–AI
                interaction, AR/VR/XR, spatial interaction, design research,
                critical practice, and studio-based learning.
              </p>
            </div>
            <div>
              <h3 className="font-medium">Tools</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Figma, FigJam, Framer, Miro, Adobe Creative Suite, Jitter, Model
                Viewer, A-Frame, Sketchfab, WebAR, Uizard, JEDA AI, and Maze.
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-6 border-t border-border py-10 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10">
          <h2 className="text-xs font-bold tracking-widest text-muted-foreground uppercase">
            Certifications
          </h2>
          <ul className="space-y-3 text-muted-foreground">
            <li>IBM — Artificial Intelligence Fundamentals</li>
            <li>Designwings UX/UI School — Spatial Design Workshop</li>
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
