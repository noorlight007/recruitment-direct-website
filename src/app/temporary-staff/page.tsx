import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "Temporary Staffing Agency UK | Hire Temp Staff | RD1",
  description: "Need short-notice cover or extra staff for a project? Discuss temporary trades, maintenance, office and specialist staffing with Recruitment Direct UK.",
  alternates: {
    canonical: "https://rd1.co.uk/temporary-staff",
  },
};

export default function Page() {
  return <PageClient />;
}
