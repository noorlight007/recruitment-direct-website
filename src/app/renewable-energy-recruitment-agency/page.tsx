import type { Metadata } from "next";
import RenewableEnergyAgencyPage from "./page-client";

export const metadata: Metadata = {
  title: "Renewable Energy Recruitment Agency UK | RD1",
  description: "Hire wind, solar and battery storage technicians, engineers and project managers. Discuss temporary, contract and permanent renewable energy staffing.",
  alternates: { canonical: "https://rd1.co.uk/renewable-energy-recruitment-agency" },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    title: "Renewable Energy Recruitment Agency UK | RD1",
    description: "Hire wind, solar and battery storage technicians, engineers and project managers. Discuss temporary, contract and permanent renewable energy staffing.",
    url: "https://rd1.co.uk/renewable-energy-recruitment-agency",
    images: [
      {
        url: "https://rd1.co.uk/images/renewable-energy-recruitment-agency.webp",
        width: 1200,
        height: 630,
        alt: "Renewable Energy Recruitment Agency UK",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Renewable Energy Recruitment Agency UK | RD1",
    description: "Hire wind, solar and battery storage technicians, engineers and project managers. Discuss temporary, contract and permanent renewable energy staffing.",
    images: ["https://rd1.co.uk/images/renewable-energy-recruitment-agency.webp"],
  },
};

export default function Page() {
  return <RenewableEnergyAgencyPage />;
}
