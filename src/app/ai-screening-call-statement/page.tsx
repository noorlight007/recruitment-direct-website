import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "Applicant Screening Call Statement | RDUK",
  description: "Information statement explaining how technology-assisted applicant screening calls operate at Recruitment Direct UK.",
  alternates: {
    canonical: "https://rd1.co.uk/ai-screening-call-statement",
  },
  openGraph: {
    title: "Applicant Screening Call Statement | RDUK",
    description: "Information statement explaining how technology-assisted applicant screening calls operate at Recruitment Direct UK.",
    url: "https://rd1.co.uk/ai-screening-call-statement",
    type: "website",
    siteName: "Recruitment Direct UK Ltd",
  },
  twitter: {
    card: "summary_large_image",
    title: "Applicant Screening Call Statement | RDUK",
    description: "Information statement explaining how technology-assisted applicant screening calls operate at Recruitment Direct UK.",
  },
};

export default function Page() {
  return <PageClient />;
}
