import type { ReactNode } from "react";

type LegalKind = "privacy" | "terms";

const COPY: Record<
  LegalKind,
  {
    art: string;
    heading: string;
  }
> = {
  privacy: {
    art: "/mocha-legal/assets/privacy-header.jpg",
    heading: "Privacy Policy",
  },
  terms: {
    art: "/mocha-legal/assets/terms-header.jpg",
    heading: "Terms of Use",
  },
};

export function LegalDoc({ kind, children }: { kind: LegalKind; children: ReactNode }) {
  const copy = COPY[kind];

  return (
    <article className="ml" id="legal">
      <header className="ml-hero" data-surface="cobalt">
        <img className="ml-art" src={copy.art} alt="" width={1923} height={400} decoding="async" />
        <div className="ml-hero-fade" aria-hidden="true" />
        <div className="ml-hero-inner">
          <h1 className="ml-title">{copy.heading}</h1>
        </div>
      </header>

      <div className="ml-body">
        <div className="ml-prose">{children}</div>
      </div>
    </article>
  );
}

export function LegalEndNav({ current }: { current: LegalKind }) {
  return (
    <nav className="ml-end" aria-label="Legal">
      <a href="/">Mocha</a>
      {current === "privacy" ? <span>Privacy Policy</span> : <a href="/privacy">Privacy Policy</a>}
      {current === "terms" ? <span>Terms of Use</span> : <a href="/terms">Terms of Use</a>}
    </nav>
  );
}
