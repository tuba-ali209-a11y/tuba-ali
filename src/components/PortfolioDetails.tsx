import { useEffect, useRef, useState } from "react";

const tools = [
  { name: "Figma", note: "daily", mark: "Fi", tone: "text-spark" },
  { name: "Framer", note: "weekly", mark: "Fr", tone: "text-foreground" },
  { name: "Miro", note: "research", mark: "Mi", tone: "text-leaf" },
  { name: "Jitter", note: "motion", mark: "Ji", tone: "text-sky" },
  { name: "Model Viewer", note: "3D on web", mark: "3D", tone: "text-bloom" },
  { name: "A-Frame", note: "WebXR", mark: "A", tone: "text-spark" },
  { name: "WebAR", note: "prototyping", mark: "AR", tone: "text-leaf" },
  { name: "JEDA AI", note: "research", mark: "Je", tone: "text-sky" },
  { name: "Claude", note: "daily", mark: "Cl", tone: "text-bloom" },
];

const processSteps = [
  {
    title: "Research",
    notes: ["Qualitative interviews", "User observation", "Heuristic evaluation"],
  },
  {
    title: "Insight",
    notes: ["Personas", "Journey mapping", "Mixed methods"],
  },
  {
    title: "Structure",
    notes: ["Information architecture", "User flows", "Wireframing"],
  },
  {
    title: "Interaction logic",
    notes: ["Prototyping", "Responsive interfaces", "Product thinking"],
  },
  {
    title: "Visual design",
    notes: ["Visual communication", "Figma and Framer", "Adobe Creative Suite"],
  },
  {
    title: "Testing",
    notes: ["Usability testing", "SUS and UEQ+", "Experimental study design"],
  },
];

const focusAreas = [
  "Human-Computer Interaction",
  "Cognitive Psychology",
  "Human Factors",
  "Behavioural Design",
  "Human-AI Interaction",
  "Spatial Computing",
  "Inclusive Design",
  "Systems Thinking",
  "Social Innovation",
  "Sustainable Design",
  "Emotional Design",
];

const designThoughts = [
  {
    category: "Process",
    text: "Design isn’t a straight line. You can start at any stage, and good work keeps looping back.",
  },
  {
    category: "Research",
    text: "Users aren’t that hard to understand. Be humble enough to research before rushing to Figma.",
  },
  {
    category: "Collaboration",
    text: "Developers aren’t devils. They care about good design too, and they find more ways to make it possible than you’d expect.",
  },
  {
    category: "Trust",
    text: "Trust is the key. Never take it for granted.",
  },
  {
    category: "On AI",
    text: "Good design has always made complex things look deceptively simple. Now that AI can copy that simplicity, people assume it can copy the thinking behind it too.",
  },
  {
    category: "Designers",
    text: "Designers can be social and introverted at once. There are many ways to speak up.",
  },
  {
    category: "Listening",
    text: "I want to know what users expect, without judging them.",
  },
  {
    category: "Craft",
    text: "A good question is worth more than a fast mockup.",
  },
];

export function PortfolioDetails() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [focusAnimationKey, setFocusAnimationKey] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const sections = root.querySelectorAll<HTMLElement>("[data-portfolio-reveal]");
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      sections.forEach((section) => section.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className="portfolio-sections mx-auto max-w-6xl px-6">
      <section
        aria-labelledby="portfolio-tools-title"
        className="portfolio-section portfolio-reveal"
        data-portfolio-reveal
      >
        <p className="portfolio-kicker">Tools</p>
        <div>
          <h2 id="portfolio-tools-title" className="portfolio-title">
            The tools I <span className="hero-word text-sky">design</span> with.
          </h2>
          <p className="portfolio-lede">
            A few tools I return to for research, prototyping, motion, and immersive work.
          </p>
          <ul className="tools-track" aria-label="Design tools">
            {tools.map((tool, index) => (
              <li
                key={tool.name}
                className="tool-item"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <span className="tool-hanger" aria-hidden="true" />
                <div className="tool-tag">
                  <span className={`tool-tile ${tool.tone}`} aria-hidden="true">
                    {tool.mark}
                  </span>
                  <span className="tool-name">{tool.name}</span>
                  <span className="tool-note">{tool.note}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="portfolio-process-title"
        className="portfolio-section portfolio-reveal portfolio-process"
        data-portfolio-reveal
      >
        <p className="portfolio-kicker">Process</p>
        <div>
          <h2 id="portfolio-process-title" className="portfolio-title">
            <span className="hero-word text-leaf">Users</span> first, then the interface.
          </h2>
          <p className="portfolio-lede">
            Every project starts by studying people. Interaction design comes after, with real
            logic behind each decision.
          </p>
          <div className="process-board">
            <svg
              className="process-line"
              viewBox="0 0 1000 36"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                pathLength="1"
                d="M0 20 C 60 4,110 34,170 18 S 280 6,340 20 S 450 34,510 18 S 620 6,680 20 S 790 34,850 18 S 940 8,1000 18"
              />
            </svg>
            <ol className="process-steps">
              {processSteps.map((step, index) => (
                <li className="process-step" key={step.title}>
                  <h3>
                    <span>{index + 1}</span>
                    {step.title}
                  </h3>
                  {step.notes.map((note, noteIndex) => (
                    <span
                      className="process-note"
                      data-tone={["spark", "leaf", "sky", "bloom"][
                        (index + noteIndex) % 4
                      ]}
                      key={note}
                    >
                      {note}
                    </span>
                  ))}
                </li>
              ))}
            </ol>
            <p className="process-promise">
              Then back to research, with what testing taught.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="portfolio-focus-title"
        className="portfolio-section portfolio-reveal portfolio-focus"
        data-portfolio-reveal
      >
        <p className="portfolio-kicker">Focus</p>
        <div>
          <div className="portfolio-focus-heading">
            <div>
              <h2 id="portfolio-focus-title" className="portfolio-title">
                What I keep <span className="hero-word text-spark">exploring.</span>
              </h2>
              <p className="portfolio-lede">
                The questions that shape my research and my practice.
              </p>
            </div>
            <button
              type="button"
              className="portfolio-replay"
              aria-label="Replay focus animation"
              onClick={() => setFocusAnimationKey((key) => key + 1)}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Replay
            </button>
          </div>
          <ul className="focus-cloud" key={focusAnimationKey}>
            {focusAreas.map((area, index) => (
              <li
                key={area}
                className={`focus-chip${index % 4 === 0 ? " focus-chip-large" : ""}`}
                style={{ animationDelay: `${index * 65}ms` }}
              >
                {area}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="portfolio-thoughts-title"
        className="portfolio-section portfolio-reveal portfolio-thoughts"
        data-portfolio-reveal
      >
        <p className="portfolio-kicker">Design notes</p>
        <div>
          <h2 id="portfolio-thoughts-title" className="portfolio-title">
            A few things I keep in mind.
          </h2>
          <p className="portfolio-lede">
            Small reminders about the people, questions, and collaboration behind good work.
          </p>
          <div className="thought-rail" role="region" aria-label="Design thoughts" tabIndex={0}>
            <div className="thought-track">
              <div className="thought-set">
                {designThoughts.map((thought, index) => (
                  <article
                    className={`thought-card${index === 1 ? " thought-card-light" : ""}`}
                    key={thought.category}
                  >
                    <span className="thought-quote" aria-hidden="true">
                      “
                    </span>
                    <p>{thought.text}</p>
                    <span className="thought-category">{thought.category}</span>
                  </article>
                ))}
              </div>
              <div className="thought-set" aria-hidden="true">
                {designThoughts.map((thought, index) => (
                  <article
                    className={`thought-card${index === 1 ? " thought-card-light" : ""}`}
                    key={thought.category}
                  >
                    <span className="thought-quote">“</span>
                    <p>{thought.text}</p>
                    <span className="thought-category">{thought.category}</span>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}