import type { Metadata } from "next";
import ClientsPageClient from "./page-client";

export const metadata: Metadata = {
  title: "Staffing Services for UK Employers | RD1",
  description: "Hire temporary, contract and permanent staff across the UK. Get help sourcing tradespeople, site managers, engineers and other specialists from Recruitment Direct UK.",
  alternates: {
    canonical: "https://rd1.co.uk/clients",
  },
  openGraph: {
    title: "Staffing Services for UK Employers | RD1",
    description: "Hire temporary, contract and permanent staff across the UK. Get help sourcing tradespeople, site managers, engineers and other specialists from Recruitment Direct UK.",
    url: "https://rd1.co.uk/clients",
    type: "website",
    images: [
      {
        url: "https://rd1.co.uk/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Client Staffing Services - Recruitment Direct UK Ltd",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Staffing Services for UK Employers | RD1",
    description: "Hire temporary, contract and permanent staff across the UK.",
  },
};

export default function ClientsPage() {
  return <ClientsPageClient />;
}
