import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "Complaints Policy & Procedure | Recruitment Direct UK",
  description: "How Applicants and clients can raise a complaint with Recruitment Direct UK and what happens next.",
  alternates: {
    canonical: "https://rd1.co.uk/complaints-policy",
  },
  openGraph: {
    images: [{ url: "https://rd1.co.uk/images/og-image.png", width: 1200, height: 630, alt: "Recruitment Direct UK" }],
    title: "Complaints Policy & Procedure | Recruitment Direct UK",
    description: "How Applicants and clients can raise a complaint with Recruitment Direct UK and what happens next.",
    url: "https://rd1.co.uk/complaints-policy",
    type: "website",
    siteName: "Recruitment Direct UK Ltd",
  },
  twitter: {
    card: "summary_large_image",
    title: "Complaints Policy & Procedure | Recruitment Direct UK",
    description: "How Applicants and clients can raise a complaint with Recruitment Direct UK and what happens next.",
  },
};

export default function Page() {
  return <PageClient />;
}
