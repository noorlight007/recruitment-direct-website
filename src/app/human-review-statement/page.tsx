import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "Human Review & Oversight Statement | Recruitment Direct UK",
  description: "Statement on mandatory human review and consultant oversight in all technology-assisted recruitment screening and placement decisions.",
  alternates: {
    canonical: "https://rd1.co.uk/human-review-statement",
  },
  openGraph: {
    images: [{ url: "https://rd1.co.uk/images/og-image.png", width: 1200, height: 630, alt: "Recruitment Direct UK" }],
    title: "Human Review & Oversight Statement | Recruitment Direct UK",
    description: "Statement on mandatory human review and consultant oversight in all technology-assisted recruitment screening and placement decisions.",
    url: "https://rd1.co.uk/human-review-statement",
    type: "website",
    siteName: "Recruitment Direct UK Ltd",
  },
  twitter: {
    card: "summary_large_image",
    title: "Human Review & Oversight Statement | Recruitment Direct UK",
    description: "Statement on mandatory human review and consultant oversight in all technology-assisted recruitment screening and placement decisions.",
  },
};

export default function Page() {
  return <PageClient />;
}
