import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "Contact Us | Recruitment Direct UK",
  description: "Contact Recruitment Direct UK to discuss temporary, contract or permanent staffing.",
  alternates: {
    canonical: "https://rd1.co.uk/contact",
  },
};

export default function Page() {
  return <PageClient />;
}
