import type { Metadata } from "next";
import AIRecruitmentPageClient from "./page-client";

export const metadata: Metadata = {
  title: "AI Recruitment & Automated Screening | RDUK",
  description: "See how RD1 uses automated screening calls and AI Steve to help consultants check Applicants for individual roles and high-volume hiring.",
  alternates: {
    canonical: "https://rd1.co.uk/ai-recruitment",
  },
};

export default function AIRecruitmentPage() {
  return <AIRecruitmentPageClient />;
}
