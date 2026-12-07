import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "Environmental & Carbon Policy | Recruitment Direct UK",
  description: "Our environmental management policy, ISO 14001 alignment, and carbon reduction measures across UK recruitment operations.",
  alternates: {
    canonical: "https://rd1.co.uk/environmental-carbon-policy",
  },
  openGraph: {
    images: [{ url: "https://rd1.co.uk/images/og-image.png", width: 1200, height: 630, alt: "Recruitment Direct UK" }],
    title: "Environmental & Carbon Policy | Recruitment Direct UK",
    description: "Our environmental management policy, ISO 14001 alignment, and carbon reduction measures across UK recruitment operations.",
    url: "https://rd1.co.uk/environmental-carbon-policy",
    type: "website",
    siteName: "Recruitment Direct UK Ltd",
  },
  twitter: {
    card: "summary_large_image",
    title: "Environmental & Carbon Policy | Recruitment Direct UK",
    description: "Our environmental management policy, ISO 14001 alignment, and carbon reduction measures across UK recruitment operations.",
  },
};

export default function Page() {
  return <PageClient />;
}
