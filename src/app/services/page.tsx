import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "Recruitment Services for UK Employers | RD1",
  description: "Hire temporary staff, contract project teams or permanent employees. Explore UK recruitment for trades, engineering, facilities and specialist roles.",
  alternates: {
    canonical: "https://rd1.co.uk/services",
  },
};

export default function Page() {
  return <PageClient />;
}
