import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "Modern Slavery & Human Trafficking Policy | RDUK",
  description: "Modern Slavery and Human Trafficking Statement under Section 54 of the Modern Slavery Act 2015.",
  alternates: {
    canonical: "https://rd1.co.uk/modern-slavery-policy",
  },
  openGraph: {
    images: [{ url: "https://rd1.co.uk/images/og-image.png", width: 1200, height: 630, alt: "Recruitment Direct UK" }],
    title: "Modern Slavery & Human Trafficking Policy | RDUK",
    description: "Modern Slavery and Human Trafficking Statement under Section 54 of the Modern Slavery Act 2015.",
    url: "https://rd1.co.uk/modern-slavery-policy",
    type: "website",
    siteName: "Recruitment Direct UK Ltd",
  },
  twitter: {
    card: "summary_large_image",
    title: "Modern Slavery & Human Trafficking Policy | RDUK",
    description: "Modern Slavery and Human Trafficking Statement under Section 54 of the Modern Slavery Act 2015.",
  },
};

export default function Page() {
  return <PageClient />;
}
