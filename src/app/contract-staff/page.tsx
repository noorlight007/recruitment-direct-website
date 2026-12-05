import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "Contract Recruitment Agency UK | Hire Contractors | RD1",
  description: "Hire contract trades, engineers and facilities specialists for projects, shutdowns and fixed-term assignments across the UK. Discuss rates and availability.",
  alternates: {
    canonical: "https://rd1.co.uk/contract-staff",
  },
};

export default function Page() {
  return <PageClient />;
}
