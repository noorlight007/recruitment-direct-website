import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "Data Protection & GDPR Policy | Recruitment Direct UK",
  description: "Comprehensive data protection policy establishing UK GDPR compliance, data subject rights, and security measures.",
  alternates: {
    canonical: "https://rd1.co.uk/data-protection-gdpr-policy",
  },
  openGraph: {
    images: [{ url: "https://rd1.co.uk/images/og-image.png", width: 1200, height: 630, alt: "Recruitment Direct UK" }],
    title: "Data Protection & GDPR Policy | Recruitment Direct UK",
    description: "Comprehensive data protection policy establishing UK GDPR compliance, data subject rights, and security measures.",
    url: "https://rd1.co.uk/data-protection-gdpr-policy",
    type: "website",
    siteName: "Recruitment Direct UK Ltd",
  },
  twitter: {
    card: "summary_large_image",
    title: "Data Protection & GDPR Policy | Recruitment Direct UK",
    description: "Comprehensive data protection policy establishing UK GDPR compliance, data subject rights, and security measures.",
  },
};

export default function Page() {
  return <PageClient />;
}
