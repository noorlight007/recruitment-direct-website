import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "Recruitment Services: Temporary, Contract & Permanent | RD1",
  description: "Hire temporary staff, contract project teams or permanent employees across trades, engineering, facilities and specialist sectors.",
  alternates: {
    canonical: "https://rd1.co.uk/services",
  },
};

export default function Page() {
  return <PageClient />;
}
