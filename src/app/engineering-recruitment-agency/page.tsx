import type { Metadata } from "next";
import EngineeringAgencyPage from "./page-client";

export const metadata: Metadata = {
  title: "Engineering Recruitment Agency UK | RD1",
  description: "Recruit maintenance technicians, engineers and site specialists. Discuss shutdown cover, fixed-term projects and permanent hires.",
  alternates: { canonical: "https://rd1.co.uk/engineering-recruitment-agency" },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    title: "Engineering Recruitment Agency UK | RD1",
    description: "Recruit maintenance technicians, engineers and site specialists. Discuss shutdown cover, fixed-term projects and permanent hires.",
    url: "https://rd1.co.uk/engineering-recruitment-agency",
    images: [
      {
        url: "https://rd1.co.uk/images/engineering-recruitment-agency.webp",
        width: 1200,
        height: 630,
        alt: "Engineering Recruitment Agency UK",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Engineering Recruitment Agency UK | RD1",
    description: "Recruit maintenance technicians, engineers and site specialists. Discuss shutdown cover, fixed-term projects and permanent hires.",
    images: ["https://rd1.co.uk/images/engineering-recruitment-agency.webp"],
  },
};

export default function Page() {
  return <EngineeringAgencyPage />;
}
