import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "Information Security Policy | Recruitment Direct UK",
  description: "Information security governance, access control, and ISO 27001/Cyber Essentials protocols at Recruitment Direct UK.",
  alternates: {
    canonical: "https://rd1.co.uk/information-security-policy",
  },
  openGraph: {
    images: [{ url: "https://rd1.co.uk/images/og-image.png", width: 1200, height: 630, alt: "Recruitment Direct UK" }],
    title: "Information Security Policy | Recruitment Direct UK",
    description: "Information security governance, access control, and ISO 27001/Cyber Essentials protocols at Recruitment Direct UK.",
    url: "https://rd1.co.uk/information-security-policy",
    type: "website",
    siteName: "Recruitment Direct UK Ltd",
  },
  twitter: {
    card: "summary_large_image",
    title: "Information Security Policy | Recruitment Direct UK",
    description: "Information security governance, access control, and ISO 27001/Cyber Essentials protocols at Recruitment Direct UK.",
  },
};

export default function Page() {
  return <PageClient />;
}
