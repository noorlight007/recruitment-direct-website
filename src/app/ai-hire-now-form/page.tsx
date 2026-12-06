import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "Request Staff | Hire Now | RDUK",
  description: "Send RD1 the role, location and start date. A consultant will discuss your staffing request.",
  robots: { index: false, follow: true },
  alternates: {
    canonical: "https://rd1.co.uk/ai-hire-now-form",
  },
};

export default function Page() {
  return <PageClient />;
}
