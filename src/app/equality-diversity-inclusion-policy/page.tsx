import type { Metadata } from "next";
import PageClient from "../equality-diversity-policy/page-client";

export const metadata: Metadata = {
  title: "Equality, Diversity and Inclusion Policy | RDUK",
  description:
    "Equality, Diversity and Inclusion Policy promoting fair treatment, non-discrimination, and equal opportunity in recruitment.",
  alternates: {
    canonical: "https://rd1.co.uk/equality-diversity-inclusion-policy",
  },
  openGraph: {
    images: [{ url: "https://rd1.co.uk/images/og-image.png", width: 1200, height: 630, alt: "Recruitment Direct UK" }],
    title: "Equality, Diversity and Inclusion Policy | RDUK",
    description:
      "Equality, Diversity and Inclusion Policy promoting fair treatment, non-discrimination, and equal opportunity in recruitment.",
    url: "https://rd1.co.uk/equality-diversity-inclusion-policy",
    type: "website",
    siteName: "Recruitment Direct UK Ltd",
  },
  twitter: {
    card: "summary_large_image",
    title: "Equality, Diversity and Inclusion Policy | RDUK",
    description: "Equality, Diversity and Inclusion Policy promoting fair treatment, non-discrimination, and equal opportunity in recruitment.",
  },
};

export default function EqualityDiversityInclusionPolicyPage() {
  return <PageClient />;
}
