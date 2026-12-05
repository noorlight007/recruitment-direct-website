import type { Metadata } from "next";
import ConstructionAgencyPage from "./page-client";

export const metadata: Metadata = {
  title: "Construction Recruitment Agency UK | Site Trades | RD1",
  description: "Hire CSCS labourers, joiners, electricians, groundworkers or site managers. Temporary labour hire, project teams and permanent construction recruitment.",
  alternates: { canonical: "https://rd1.co.uk/construction-recruitment-agency" },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    title: "Construction Recruitment Agency UK | Site Trades | RD1",
    description: "Hire CSCS labourers, joiners, electricians, groundworkers or site managers. Temporary labour hire, project teams and permanent construction recruitment.",
    url: "https://rd1.co.uk/construction-recruitment-agency",
    images: [
      {
        url: "https://rd1.co.uk/images/construction-recruitment-agency.webp",
        width: 1200,
        height: 630,
        alt: "Construction Recruitment Agency UK",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Construction Recruitment Agency UK | Site Trades | RD1",
    description: "Hire CSCS labourers, joiners, electricians, groundworkers or site managers. Temporary labour hire, project teams and permanent construction recruitment.",
    images: ["https://rd1.co.uk/images/construction-recruitment-agency.webp"],
  },
};

export default function Page() {
  return <ConstructionAgencyPage />;
}
