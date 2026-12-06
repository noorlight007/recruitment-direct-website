import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "Supplier Verification Form | RDUK",
  description: "Submit subcontractor and supplier details so RD1 can verify compliance.",
  robots: { index: false, follow: true },
  alternates: {
    canonical: "https://rd1.co.uk/verify-supplier-form",
  },
};

export default function Page() {
  return <PageClient />;
}
