import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "Verify a Supplier | RDUK",
  description: "Subcontractors and suppliers working with RD1 can verify their details online.",
  alternates: {
    canonical: "https://rd1.co.uk/verify-supplier",
  },
};

export default function Page() {
  return <PageClient />;
}
