import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "Temporary Staffing Agency UK | Hire Temp Staff | RD1",
  description: "Need short-notice cover or a larger project team? Discuss temporary trades, maintenance, office and specialist staff with RD1.",
  alternates: {
    canonical: "https://rd1.co.uk/temporary-staff",
  },
};

export default function Page() {
  return <PageClient />;
}
