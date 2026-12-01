import type { Metadata } from "next";
import { LegalDoc, LegalEndNav } from "@/components/legal/LegalDoc";

const title = "Privacy Policy";
const description = "How Mocha collects, uses, and protects information when you practice interviews.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: "https://usemocha.app/privacy",
    siteName: "Mocha",
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export default function PrivacyPage() {
  return (
    <>
      <link rel="canonical" href="https://usemocha.app/privacy" />
      <link rel="stylesheet" href="/mocha-legal/mocha-legal.css" />
      <LegalDoc kind="privacy">
        <p className="ml-kicker">Effective date: to be published</p>
        <h2>Document status</h2>
        <p className="ml-note">
          Finalized Privacy Policy copy has not been supplied. This is the public page for that
          document. Shipping this URL without the approved text is a release blocker.
        </p>
        <h2>Contact</h2>
        <p>
          Until the policy is published, questions can be sent to{" "}
          <a href="https://barneyjsmith.com" rel="noopener noreferrer" target="_blank">
            Barney J. Smith
          </a>
          , founder of Mocha.
        </p>
        <LegalEndNav current="privacy" />
      </LegalDoc>
    </>
  );
}
