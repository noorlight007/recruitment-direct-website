import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "Data Breach Notification Policy | Recruitment Direct UK",
  description: "How RD1 detects, investigates and reports personal data breaches under ICO guidance and UK GDPR.",
  alternates: {
    canonical: "https://rd1.co.uk/data-breach-policy",
  },
  openGraph: {
    images: [{ url: "https://rd1.co.uk/images/og-image.png", width: 1200, height: 630, alt: "Recruitment Direct UK" }],
    title: "Data Breach Notification Policy | Recruitment Direct UK",
    description: "How RD1 detects, investigates and reports personal data breaches under ICO guidance and UK GDPR.",
    url: "https://rd1.co.uk/data-breach-policy",
    type: "website",
    siteName: "Recruitment Direct UK Ltd",
  },
  twitter: {
    card: "summary_large_image",
    title: "Data Breach Notification Policy | Recruitment Direct UK",
    description: "How RD1 detects, investigates and reports personal data breaches under ICO guidance and UK GDPR.",
  },
};

export default function Page() {
  return <PageClient />;
}
