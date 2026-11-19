import { Link } from "@tanstack/react-router";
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
  );
}
