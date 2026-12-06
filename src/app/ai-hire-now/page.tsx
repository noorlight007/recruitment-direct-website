import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "Hire Staff | Employer Recruitment Enquiries | RD1",
  description: "Request temporary, contract or permanent staff. Share the role, location and start date with RD1 and a consultant will discuss availability.",
  alternates: {
    canonical: "https://rd1.co.uk/ai-hire-now",
  },
};

export default function Page() {
  return <PageClient />;
}
