import type { Metadata } from "next";
import ITTechSectorPageClient from "./page-client";

export const metadata: Metadata = {
  title: "IT & Technology Recruitment Agency UK | RD1",
  description: "Hire IT support engineers, developers, data analysts and infrastructure specialists. Discuss technology contractors and permanent UK appointments.",
  alternates: { canonical: "https://rd1.co.uk/it-technology-recruitment-agency" },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "IT & Technology Recruitment Agency UK | RD1",
    description: "Hire IT support engineers, developers, data analysts and infrastructure specialists. Discuss technology contractors and permanent UK appointments.",
    url: "https://rd1.co.uk/it-technology-recruitment-agency",
    siteName: "Recruitment Direct UK",
    type: "website",
    images: [
      {
        url: "https://rd1.co.uk/logo.png",
        width: 1200,
        height: 630,
        alt: "Recruitment Direct UK Logo",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "IT & Technology Recruitment Agency UK | RD1",
    description: "Hire IT support engineers, developers, data analysts and infrastructure specialists. Discuss technology contractors and permanent UK appointments.",
    images: ["https://rd1.co.uk/logo.png"],
  }
};

export default function ITTechSectorPage() {
  return <ITTechSectorPageClient />;
}
