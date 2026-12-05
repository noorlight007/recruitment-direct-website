import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "Hire Staff | Employer Recruitment Enquiries | RD1",
  description: "Request temporary, contract or permanent staff for your business. Tell Recruitment Direct UK your staffing requirements and connect with our recruitment team.",
  alternates: {
    canonical: "https://rd1.co.uk/ai-hire-now",
  },
};

export default function Page() {
  return <PageClient />;
}
