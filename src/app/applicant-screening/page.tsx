import type { Metadata } from "next";
import AIRecruitmentPageClient from "./page-client";

export const metadata: Metadata = {
  title: "Screening Technology & Automated Screening | RDUK",
  description: "See how automated screening calls support the consultant checks RD1 uses when filling individual roles and running larger hiring campaigns.",
  alternates: {
    canonical: "https://rd1.co.uk/applicant-screening",
  },
};

export default function AIRecruitmentPage() {
  return <AIRecruitmentPageClient />;
}
