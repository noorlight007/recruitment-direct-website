import type { Metadata } from "next";
import PageClient from "./page-client";

export const metadata: Metadata = {
  title: "Screening Fairness and Bias Statement | Recruitment Direct UK",
  description: "Recruitment Direct UK's commitment to eliminating algorithmic bias and ensuring fair, inclusive technology-assisted hiring.",
  alternates: {
    canonical: "https://rd1.co.uk/bias-fairness-statement",
  },
  openGraph: {
    title: "Screening Fairness and Bias Statement | Recruitment Direct UK",
    description: "Recruitment Direct UK's commitment to eliminating algorithmic bias and ensuring fair, inclusive technology-assisted hiring.",
    url: "https://rd1.co.uk/bias-fairness-statement",
    type: "website",
    siteName: "Recruitment Direct UK Ltd",
  },
  twitter: {
    card: "summary_large_image",
    title: "Screening Fairness and Bias Statement | Recruitment Direct UK",
    description: "Recruitment Direct UK's commitment to eliminating algorithmic bias and ensuring fair, inclusive technology-assisted hiring.",
  },
};

export default function Page() {
  return <PageClient />;
}
