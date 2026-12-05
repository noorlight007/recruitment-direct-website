import type { Metadata } from "next";
import EducationAgencyPage from "./page-client";

export const metadata: Metadata = {
  title: "Education Recruitment Agency UK | Supply Staff | RD1",
  description: "Recruit supply teachers, classroom assistants and learning-support staff. Discuss short-term cover and permanent appointments for your education setting.",
  alternates: { canonical: "https://rd1.co.uk/education-recruitment-agency" },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    title: "Education Recruitment Agency UK | Supply Staff | RD1",
    description: "Recruit supply teachers, classroom assistants and learning-support staff. Discuss short-term cover and permanent appointments for your education setting.",
    url: "https://rd1.co.uk/education-recruitment-agency",
    images: [
      {
        url: "https://rd1.co.uk/images/Educations.png",
        width: 1200,
        height: 630,
        alt: "Education Recruitment Agency UK",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Education Recruitment Agency UK | Supply Staff | RD1",
    description: "Recruit supply teachers, classroom assistants and learning-support staff. Discuss short-term cover and permanent appointments for your education setting.",
    images: ["https://rd1.co.uk/images/Educations.png"],
  },
};

export default function Page() {
  return <EducationAgencyPage />;
}
