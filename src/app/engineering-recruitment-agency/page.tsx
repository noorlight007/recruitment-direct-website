import type { Metadata } from "next";
import EngineeringAgencyPage from "./page-client";

export const metadata: Metadata = {
  title: "Engineering Recruitment Agency UK | RD1",
  description: "Recruit maintenance technicians, mechanical and electrical engineers and site specialists. Hire for shutdowns, fixed-term projects and permanent roles.",
  alternates: { canonical: "https://rd1.co.uk/engineering-recruitment-agency" },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    title: "Engineering Recruitment Agency UK | RD1",
    description: "Recruit maintenance technicians, mechanical and electrical engineers and site specialists. Hire for shutdowns, fixed-term projects and permanent roles.",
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
    description: "Recruit maintenance technicians, mechanical and electrical engineers and site specialists. Hire for shutdowns, fixed-term projects and permanent roles.",
    images: ["https://rd1.co.uk/images/engineering-recruitment-agency.webp"],
  },
};

export default function Page() {
  return <EngineeringAgencyPage />;
}
