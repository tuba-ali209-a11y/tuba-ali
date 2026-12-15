import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import logoAsset from "@/assets/logo.png.asset.json";

export const EMAIL = "Thisisali209@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/tuba-ali-002/";

export function SiteNav() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-8">
      <Link to="/" className="flex items-center gap-4 leading-tight">
        <img
          src={logoAsset.url}
          alt="Tuba Ali monogram"
          className="h-11 w-auto brightness-0 invert"
        />
        <span className="hidden sm:block">
          <span className="block font-display text-xl">Tuba Ali</span>
          <span className="block text-xs tracking-widest text-muted-foreground uppercase">
            Designer &amp; Artist
          </span>
        </span>
      </Link>
      <nav className="flex items-center gap-8 text-sm">
        <Link to="/about" className="link-underline text-muted-foreground hover:text-foreground">
          About
        </Link>
        <a href={`mailto:${EMAIL}`} className="link-underline text-muted-foreground hover:text-foreground">
          Email
        </a>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <>
      <footer className="mx-auto max-w-6xl px-6 pt-32 pb-16">
        <p className="font-display text-5xl leading-[1.05] md:text-7xl">
          Let&apos;s make something{" "}
          <span className="hero-word text-bloom">meaningful.</span>
        </p>
        <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-4 text-sm text-muted-foreground">
          <a href={`mailto:${EMAIL}`} className="link-underline hover:text-foreground">
            Email
          </a>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noreferrer"
            className="link-underline hover:text-foreground"
          >
            LinkedIn
          </a>
          <span className="ml-auto">made with care, {new Date().getFullYear()}</span>
        </div>
      </footer>
      <GoToTopButton />
    </>
  );
}

function GoToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setIsVisible(window.scrollY > 420);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  if (!isVisible) return null;

  return (
    <button
      type="button"
      onClick={() => {
        const prefersReducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "instant" : "smooth" });
      }}
      className="fixed right-4 bottom-4 z-50 inline-flex items-center gap-2 rounded-full border border-border bg-background/90 px-4 py-3 text-xs tracking-widest text-foreground shadow-lg backdrop-blur transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:right-6 sm:bottom-6"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-4">
        <path
          d="M12 19V5m0 0-7 7m7-7 7 7"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      Go to Top
    </button>
  );
}
