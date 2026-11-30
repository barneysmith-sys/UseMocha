"use client";

import { useEffect, type MouseEvent } from "react";
import { useInterviewDraft } from "@/components/search/InterviewDraft";

export function SiteFooter() {
  const draft = useInterviewDraft();
  const startPractice = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    draft.focusSearch();
  };

  useEffect(() => {
    const root = document.querySelector("footer.mf") as { mfSeek?: (t: number) => void } | null;
    if (root && typeof root.mfSeek === "function") return;
    if (document.querySelector('script[data-mocha-footer]')) return;
    const script = document.createElement("script");
    script.src = "/mocha-footer/mocha-footer.js";
    script.dataset.mochaFooter = "true";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
      <footer className="mf" id="close" data-surface="cobalt" aria-label="Site footer">
        <div className="mf-top">
          <div className="mf-lead">
            <h2 className="mf-title">Every interview is progress.</h2>
            <a className="mf-cta" href="#practice" data-mf-cta onClick={startPractice}>
              Start practicing
            </a>
          </div>

          <div className="mf-side">
            <nav className="mf-nav" aria-label="Footer">
              <div className="mf-col">
                <h3>Explore</h3>
                <ul>
                  <li>
                    <a href="#how">How it works</a>
                  </li>
                  <li>
                    <a href="#preview">Preview</a>
                  </li>
                  <li>
                    <a href="#pathways">Pathways</a>
                  </li>
                </ul>
              </div>
              <div className="mf-col">
                <h3>Account</h3>
                <ul>
                  <li>
                    <a href="/signin.html">Sign in</a>
                  </li>
                  <li>
                    <a href="#practice" onClick={startPractice}>
                      New interview
                    </a>
                  </li>
                </ul>
              </div>
            </nav>
            <ul className="mf-attr">
              <li>
                <span className="mf-mark">
                  <img src="/mocha-footer/assets/brand/gemini-mark-placeholder.png" alt="" width={46} height={40} />
                </span>
                Uses the Gemini API
              </li>
              <li>
                <span className="mf-mark">
                  <img src="/mocha-footer/assets/brand/startup-grind-mark-placeholder.png" alt="" width={50} height={48} />
                </span>
                Part of Startup Grind DC
              </li>
            </ul>
          </div>
        </div>

        <div className="mf-art" aria-hidden="true">
          <div className="mf-stage">
            <div className="mf-layer" data-layer="far">
              <img className="mf-img" src="/mocha-footer/assets/terrain/far-mesas.png" alt="" width={1902} height={410} decoding="async" />
              <img className="mf-img" src="/mocha-footer/assets/terrain/crescent.png" alt="" width={1902} height={410} decoding="async" />
            </div>
            <div className="mf-layer" data-layer="valley">
              <img className="mf-img" src="/mocha-footer/assets/terrain/valley.png" alt="" width={1902} height={410} decoding="async" />
              <svg className="mf-trail" viewBox="0 322 1902 410" preserveAspectRatio="none">
                <defs>
                  <mask id="mf-trail-mask" maskUnits="userSpaceOnUse" x="0" y="322" width="1902" height="410">
                    <path
                      className="mf-trail-path"
                      d="M772 700 L812 683 L850 672 L910 655 L940 635 L935 620 L900 607 L850 597 L815 587 L830 577 L890 570 L950 567 L1010 562 L1060 555 L1085 550 L1070 542 L1030 535 L1005 532 L1020 529 L1058 526 L1090 524"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="44"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </mask>
                </defs>
                <image href="/mocha-footer/assets/terrain/trail.png" x="0" y="322" width="1902" height="410" mask="url(#mf-trail-mask)" />
              </svg>
              <div className="mf-trailwalkers">
                <i className="mf-walker" data-walker="trail-near" style={{ ["--x" as string]: 905, ["--y" as string]: 573, ["--h" as string]: 40, ["--f" as string]: 2 }} />
                <i className="mf-walker" data-walker="trail-far" style={{ ["--x" as string]: 1037, ["--y" as string]: 529, ["--h" as string]: 24, ["--f" as string]: 4 }} />
              </div>
            </div>
            <div className="mf-layer" data-layer="fore">
              <img className="mf-img" src="/mocha-footer/assets/terrain/foreground.png" alt="" width={1902} height={410} decoding="async" />
              <i className="mf-walker" data-walker="ledge" style={{ ["--x" as string]: 282, ["--y" as string]: 638, ["--h" as string]: 78, ["--f" as string]: 0 }} />
              <i className="mf-walker" data-walker="ridge" style={{ ["--x" as string]: 1578, ["--y" as string]: 490, ["--h" as string]: 44, ["--f" as string]: 0, ["--dir" as string]: -1 }} />
            </div>
          </div>
        </div>

        <div className="mf-bottom">
          <a className="mf-brand" href="/" aria-label="Mocha home">
            <img src="/mocha-footer/assets/brand/mocha-sphere-mark.svg" alt="" width={52} height={52} />
            <span>mocha</span>
          </a>
          <ul className="mf-legal">
            <li>
              <a href="/legal.html">Privacy</a>
            </li>
            <li>
              <a href="/legal.html">Terms</a>
            </li>
          </ul>
        </div>
      </footer>
  );
}
