import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "Candidate Privacy Notice | Recruitment Direct UK",
  description: "Read how Recruitment Direct UK collects and processes Applicant data under UK GDPR.",
  alternates: {
    canonical: "https://rd1.co.uk/candidate-privacy-notice",
  },
  openGraph: {
    images: [{ url: "https://rd1.co.uk/images/og-image.png", width: 1200, height: 630, alt: "Recruitment Direct UK" }],
    title: "Candidate Privacy Notice | Recruitment Direct UK",
    description: "Read how Recruitment Direct UK collects and processes Applicant data under UK GDPR.",
    url: "https://rd1.co.uk/candidate-privacy-notice",
    type: "website",
    siteName: "Recruitment Direct UK Ltd",
  },
  twitter: {
    card: "summary_large_image",
    title: "Candidate Privacy Notice | Recruitment Direct UK",
    description: "Read how Recruitment Direct UK collects and processes Applicant data under UK GDPR.",
  },
};

export default function Page() {
  return <PageClient />;
}
