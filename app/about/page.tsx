import type { Metadata } from "next";
import Script from "next/script";
import { AboutMocha } from "@/components/about/AboutMocha";

const title = "About Mocha | Founded by Barney J. Smith";
const description =
  "I started building Mocha in the cafés of New York City over summer break. I wanted to help students practice for interviews and get specific feedback on their answers.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: "https://usemocha.app/about",
    siteName: "Mocha",
    type: "website",
    images: [
      {
        url: "/og/landing.png",
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og/landing.png"],
  },
};

export default function AboutPage() {
  return (
    <>
      <link rel="canonical" href="https://usemocha.app/about" />
      <link rel="stylesheet" href="/mocha-about/mocha-about.css?v=1" />
      <link rel="preload" href="/mocha-about/assets/hand-pixels.png" as="image" />
      <link rel="preload" href="/mocha-about/mocha-about.js?v=1" as="script" />
      <AboutMocha />
      <Script src="/mocha-about/mocha-about.js?v=1" strategy="afterInteractive" />
    </>
  );
}
