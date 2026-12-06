import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "CIS Verification | RDUK",
  description: "Verify Construction Industry Scheme (CIS) details securely online.",
  alternates: {
    canonical: "https://rd1.co.uk/ai-verify-cis",
  },
};

export default function Page() {
  return <PageClient />;
}
