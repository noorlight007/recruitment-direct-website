import type { Metadata } from "next";
import LogisticsSectorPageClient from "./page-client";

export const metadata: Metadata = {
  title: "Logistics Recruitment Agency England | Driver Hire | RD1",
  description: "Hire construction and HGV drivers in England. Request tipper, mixer and site driver cover with clear vehicle, licence and shift requirements.",
  alternates: { canonical: "https://rd1.co.uk/logistics-recruitment-agency" },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Logistics Recruitment Agency England | Driver Hire | RD1",
    description: "Hire construction and HGV drivers in England. Request tipper, mixer and site driver cover with clear vehicle, licence and shift requirements.",
    url: "https://rd1.co.uk/logistics-recruitment-agency",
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
    title: "Logistics Recruitment Agency England | Driver Hire | RD1",
    description: "Hire construction and HGV drivers in England. Request tipper, mixer and site driver cover with clear vehicle, licence and shift requirements.",
    images: ["https://rd1.co.uk/logo.png"],
  }
};

export default function LogisticsSectorPage() {
  return <LogisticsSectorPageClient />;
}
