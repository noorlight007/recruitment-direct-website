import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "Client Privacy Notice | Recruitment Direct UK",
  description: "How Recruitment Direct UK protects the data of clients and prospective commercial partners under UK GDPR.",
  alternates: {
    canonical: "https://rd1.co.uk/client-privacy-notice",
  },
  openGraph: {
    images: [{ url: "https://rd1.co.uk/images/og-image.png", width: 1200, height: 630, alt: "Recruitment Direct UK" }],
    title: "Client Privacy Notice | Recruitment Direct UK",
    description: "How Recruitment Direct UK protects the data of clients and prospective commercial partners under UK GDPR.",
    url: "https://rd1.co.uk/client-privacy-notice",
    type: "website",
    siteName: "Recruitment Direct UK Ltd",
  },
  twitter: {
    card: "summary_large_image",
    title: "Client Privacy Notice | Recruitment Direct UK",
    description: "How Recruitment Direct UK protects the data of clients and prospective commercial partners under UK GDPR.",
  },
};

export default function Page() {
  return <PageClient />;
}
