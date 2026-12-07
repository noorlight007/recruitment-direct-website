import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "Screening Transparency Statement | Recruitment Direct UK",
  description: "Our policy and commitment to responsible use of automated tools, human oversight, and algorithmic transparency in recruitment operations.",
  alternates: {
    canonical: "https://rd1.co.uk/screening-transparency-statement",
  },
  openGraph: {
    images: [{ url: "https://rd1.co.uk/images/og-image.png", width: 1200, height: 630, alt: "Recruitment Direct UK" }],
    title: "Screening Transparency Statement | Recruitment Direct UK",
    description: "Our policy and commitment to responsible use of automated tools, human oversight, and algorithmic transparency in recruitment operations.",
    url: "https://rd1.co.uk/screening-transparency-statement",
    type: "website",
    siteName: "Recruitment Direct UK Ltd",
  },
  twitter: {
    card: "summary_large_image",
    title: "Screening Transparency Statement | Recruitment Direct UK",
    description: "Our policy and commitment to responsible use of automated tools, human oversight, and algorithmic transparency in recruitment operations.",
  },
};

export default function Page() {
  return <PageClient />;
}
