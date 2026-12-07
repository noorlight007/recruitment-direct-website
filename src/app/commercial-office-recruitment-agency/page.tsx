import type { Metadata } from "next";
import SectorPage from "@/components/SectorPage";
import { commercialOffice } from "@/data/sectorPages";

const DESCRIPTION =
  "Temporary, contract and permanent office administrators, receptionists, customer service, accounts and payroll staff across the UK from Recruitment Direct UK.";

export const metadata: Metadata = {
  title: "Commercial & Office Recruitment Agency | RDUK",
  description: DESCRIPTION,
  alternates: { canonical: "https://rd1.co.uk/commercial-office-recruitment-agency" },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Commercial & Office Recruitment Agency | RDUK",
    description: DESCRIPTION,
    url: "https://rd1.co.uk/commercial-office-recruitment-agency",
    siteName: "Recruitment Direct UK",
    type: "website",
    images: [
      {
        url: "https://rd1.co.uk/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Recruitment Direct UK Logo",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Commercial & Office Recruitment Agency | RDUK",
    description: DESCRIPTION,
    images: ["https://rd1.co.uk/images/og-image.png"],
  }
};

export default function CommercialSectorPage() {
  return <SectorPage data={commercialOffice} />;
}
