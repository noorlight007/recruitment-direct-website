import type { Metadata } from "next";
import HospitalityAgencyPage from "./page-client";

export const metadata: Metadata = {
  title: "Hospitality Recruitment Agency UK | Hire Staff | RD1",
  description: "Hire chefs, kitchen assistants, waiting staff and housekeepers for venues and events. Request seasonal, temporary or permanent hospitality staff.",
  alternates: { canonical: "https://rd1.co.uk/hospitality-recruitment-agency" },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    title: "Hospitality Recruitment Agency UK | Hire Staff | RD1",
    description: "Hire chefs, kitchen assistants, waiting staff and housekeepers for venues and events. Request seasonal, temporary or permanent hospitality staff.",
    url: "https://rd1.co.uk/hospitality-recruitment-agency",
    images: [
      {
        url: "https://rd1.co.uk/images/Hospitalitys.png",
        width: 1200,
        height: 630,
        alt: "Hospitality Recruitment Agency UK",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hospitality Recruitment Agency UK | Hire Staff | RD1",
    description: "Hire chefs, kitchen assistants, waiting staff and housekeepers for venues and events. Request seasonal, temporary or permanent hospitality staff.",
    images: ["https://rd1.co.uk/images/Hospitalitys.png"],
  },
};

export default function Page() {
  return <HospitalityAgencyPage />;
}
