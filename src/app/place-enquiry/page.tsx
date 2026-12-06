import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "Submit Staff Enquiry | RDUK",
  description: "Tell RD1 which roles your company needs to fill.",
  alternates: {
    canonical: "https://rd1.co.uk/place-enquiry",
  },
};

export default function Page() {
  return <PageClient />;
}
