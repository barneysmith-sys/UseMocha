import type { Metadata } from "next";
import { LegalDoc, LegalEndNav } from "@/components/legal/LegalDoc";

const title = "Terms of Use";
const description = "The terms that govern your use of Mocha’s interview practice product.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: "https://usemocha.app/terms",
    siteName: "Mocha",
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export default function TermsPage() {
  return (
    <>
      <link rel="canonical" href="https://usemocha.app/terms" />
      <link rel="stylesheet" href="/mocha-legal/mocha-legal.css" />
      <LegalDoc kind="terms">
        <p className="ml-kicker">Effective date: to be published</p>
        <h2>Document status</h2>
        <p className="ml-note">
          Finalized Terms of Use copy has not been supplied. This is the public page for that
          document. Shipping this URL without the approved text is a release blocker.
        </p>
        <h2>Contact</h2>
        <p>
          Until the terms are published, questions can be sent to{" "}
          <a href="https://barneyjsmith.com" rel="noopener noreferrer" target="_blank">
            Barney J. Smith
          </a>
          , founder of Mocha.
        </p>
        <LegalEndNav current="terms" />
      </LegalDoc>
    </>
  );
}
