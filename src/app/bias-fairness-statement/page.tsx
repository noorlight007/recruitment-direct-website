import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "Screening Fairness & Bias Statement | Recruitment Direct UK",
  description: "Recruitment Direct UK's commitment to eliminating algorithmic bias and ensuring fair, inclusive technology-assisted hiring.",
  alternates: {
    canonical: "https://rd1.co.uk/bias-fairness-statement",
  },
  openGraph: {
    images: [{ url: "https://rd1.co.uk/images/og-image.png", width: 1200, height: 630, alt: "Recruitment Direct UK" }],
    title: "Screening Fairness & Bias Statement | Recruitment Direct UK",
    description: "Recruitment Direct UK's commitment to eliminating algorithmic bias and ensuring fair, inclusive technology-assisted hiring.",
    url: "https://rd1.co.uk/bias-fairness-statement",
    type: "website",
    siteName: "Recruitment Direct UK Ltd",
  },
  twitter: {
    card: "summary_large_image",
    title: "Screening Fairness & Bias Statement | Recruitment Direct UK",
    description: "Recruitment Direct UK's commitment to eliminating algorithmic bias and ensuring fair, inclusive technology-assisted hiring.",
  },
};

export default function Page() {
  return <PageClient />;
}
