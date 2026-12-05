import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "Permanent Recruitment Agency UK | Hire Staff | RD1",
  description: "Fill permanent vacancies in engineering, construction, facilities management and other UK sectors. Brief RD1 on the job, location and salary.",
  alternates: {
    canonical: "https://rd1.co.uk/permanent-staff",
  },
};

export default function Page() {
  return <PageClient />;
}
