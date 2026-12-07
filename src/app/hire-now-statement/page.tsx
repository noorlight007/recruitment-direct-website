import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "Hire Now Transparency Statement | Recruitment Direct UK",
  description: "Transparency statement on Recruitment Direct UK's Hire Now on-demand staffing platform and operational procedures.",
  alternates: {
    canonical: "https://rd1.co.uk/hire-now-statement",
  },
  openGraph: {
    images: [{ url: "https://rd1.co.uk/images/og-image.png", width: 1200, height: 630, alt: "Recruitment Direct UK" }],
    title: "Hire Now Transparency Statement | Recruitment Direct UK",
    description: "Transparency statement on Recruitment Direct UK's Hire Now on-demand staffing platform and operational procedures.",
    url: "https://rd1.co.uk/hire-now-statement",
    type: "website",
    siteName: "Recruitment Direct UK Ltd",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hire Now Transparency Statement | Recruitment Direct UK",
    description: "Transparency statement on Recruitment Direct UK's Hire Now on-demand staffing platform and operational procedures.",
  },
};

export default function Page() {
  return <PageClient />;
}
