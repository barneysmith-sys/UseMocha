import type { Metadata } from "next";
import { LegalDoc } from "@/components/legal/LegalDoc";
import { PrivacyBody } from "@/components/legal/PrivacyBody";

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
        <PrivacyBody />
      </LegalDoc>
    </>
  );
}
