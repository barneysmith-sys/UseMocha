import type { Metadata } from "next";
import { LegalDoc } from "@/components/legal/LegalDoc";
import { TermsBody } from "@/components/legal/TermsBody";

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
        <TermsBody />
      </LegalDoc>
    </>
  );
}
