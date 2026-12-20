import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import resumeAsset from "@/assets/tuba-ali-ixd-resume.pdf.asset.json";
import { SiteNav, SiteFooter, EMAIL, LINKEDIN } from "@/components/SiteChrome";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Tuba Ali" },
      {
        name: "description",
        content:
          "Meet Tuba Ali, an interaction designer and UX researcher based in Lucknow, working across HCI, design research, and emerging technologies.",
      },
      { property: "og:title", content: "About — Tuba Ali" },
      {
        property: "og:description",
        content:
          "Meet Tuba Ali, an interaction designer and UX researcher based in Lucknow, working across HCI, design research, and emerging technologies.",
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
            Interaction designer and UX researcher bringing research, HCI, and
            emerging technologies into thoughtful digital and immersive
            experiences.
          </p>
          <div className="mt-8 max-w-3xl space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>
              Based in Lucknow, I work across user-centered design, HCI, design
              research, and emerging technologies. My practice brings research,
              usability evaluation, interaction design, and prototyping
              together to make complex experiences clearer and more human.
            </p>
            <p>
              Across 2.6 years of experience, I&apos;ve contributed to
              interdisciplinary research, client projects, digital products,
              and visual communication. I enjoy moving between research and
              making—turning what I learn into useful interfaces, prototypes,
              and systems.
            </p>
            <p>
              I&apos;m especially interested in research-led, studio-based, and
              interdisciplinary design education, and in how emerging
              technologies can support people, places, and the natural world.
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
              <a href={resumeAsset.url} download="Tuba-Ali-IxD-Resume.pdf">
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
                  CGPA 8.89/10 · Interaction Design, UX Research, HCI, Emerging
                  Technologies, and Immersive Experience Design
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
                <h3 className="text-lg font-medium">Summer Internship — Shodh Grant Project · UPES</h3>
                <p className="shrink-0 text-sm text-muted-foreground">6 months</p>
              </div>
              <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
                Contributed to interdisciplinary research on emerging
                technologies for Himalayan wildlife monitoring and
                biodiversity conservation. Collaborated on AI-based ecosystem
                monitoring solutions and designed a management dashboard for
                wildlife and poaching analysis.
              </p>
            </article>
            <article>
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:gap-8">
                <h3 className="text-lg font-medium">UX/UI Designer · Thor Solutions Pvt. Ltd.</h3>
                <p className="shrink-0 text-sm text-muted-foreground">6 months</p>
              </div>
              <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
                Designed responsive websites, applications, and dashboards for
                client projects, contributing to a reported 10% increase in
                overall engagement. Restructured information architecture and
                sitemaps, then translated requirements into wireframes,
                interaction flows, and high-fidelity web and mobile prototypes.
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
              <h3 className="text-lg font-medium">Aussie Divers Phuket · Website UI</h3>
              <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
                Designed a complete website flow for scuba diving trips and
                courses, bringing together destinations, trip options, boat
                information, and booking enquiries in an easy-to-navigate
                experience.
              </p>
            </article>
            <article>
              <h3 className="text-lg font-medium">JIF Electricals · Energy management dashboard</h3>
              <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
                Designed desktop and mobile interfaces for monitoring power
                consumption, grid usage, meters, places, reports, and account
                settings, with structured data visualisation and reusable UI
                components.
              </p>
            </article>
            <article>
              <h3 className="text-lg font-medium">The Microwave Oven · HCI case study</h3>
              <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
                Investigated a familiar physical interface through interviews,
                task analysis, heuristic evaluation, and human-factors
                principles; redesigned interaction cues and button labels, and
                explored an AI-assisted companion app.
              </p>
            </article>
            <article>
              <h3 className="text-lg font-medium">Wabi-Sabi Pottery Platform · E-commerce concept</h3>
              <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
                Shaped an e-commerce platform around the Japanese philosophy of
                imperfection and simplicity, translating its ideas into the
                platform&apos;s visual language and interactions.
              </p>
            </article>
            <article>
              <h3 className="text-lg font-medium">Parenting Companion — Tiny Guide · UX case study</h3>
              <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
                Researched what overwhelms new and first-time parents, then
                designed a calm companion app with small daily wins, gentle
                prompts, and managed screen time for children.
              </p>
            </article>
          </div>
        </section>

        <section className="grid gap-6 border-t border-border py-10 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10">
          <h2 className="text-xs font-bold tracking-widest text-muted-foreground uppercase">
            Practice
          </h2>
          <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
            <div>
              <h3 className="font-medium">UX &amp; HCI</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Human-centered design, HCI, UX strategy, usability and human
                factors, heuristic evaluation, UX audits, and design thinking.
              </p>
            </div>
            <div>
              <h3 className="font-medium">Interaction &amp; product</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Information architecture, user flows, wireframing, prototyping,
                interaction flows, responsive design, interface design, and
                product thinking.
              </p>
            </div>
            <div>
              <h3 className="font-medium">Research methods</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Qualitative interviews, user observation, usability testing,
                heuristic evaluation, persona development, journey mapping,
                experimental study design, SUS, UEQ+, and mixed methods.
              </p>
            </div>
            <div>
              <h3 className="font-medium">Emerging technologies</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Generative AI in design, human–AI interaction, AR/VR/XR, spatial
                interaction, and immersive experience design.
              </p>
            </div>
            <div>
              <h3 className="font-medium">Visual communication</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Visual design, brand identity, graphic design, design systems,
                and presentation and communication.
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
            Certifications &amp; awards
          </h2>
          <ul className="space-y-3 text-muted-foreground">
            <li>IBM — Artificial Intelligence Fundamentals</li>
            <li>Designwings UX/UI School — Spatial Design Workshop</li>
            <li>
              UPES, Shodh Grant-funded Research — Protecting Himalayan
              Biodiversity: An AI-Based Approach to Ecosystem Monitoring and
              Conservation
            </li>
            <li>Deans Award, UPES — For exemplary overall performance</li>
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
