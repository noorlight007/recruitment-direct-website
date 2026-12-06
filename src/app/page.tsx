import type { Metadata } from "next";
import Index from "./page-client";
import HomeSeoSection, { HOME_FAQS } from "@/components/HomeSeoSection";

export const metadata: Metadata = {
  title: "UK Staffing Agency | Temporary, Contract & Permanent | RD1",
  description: "Established in 2006, RD1 supplies temporary staff, skilled trades and permanent hires across the UK. Our consultants check each Applicant.",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://rd1.co.uk",
  },
  openGraph: {
    title: "UK Staffing Agency | Temporary, Contract & Permanent | RD1",
    description: "Established in 2006, RD1 supplies temporary staff, skilled trades and permanent hires across the UK. Our consultants check each Applicant.",
    url: "https://rd1.co.uk/",
    siteName: "Recruitment Direct UK",
    type: "website",
    images: [
      {
        url: "https://rd1.co.uk/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Recruitment Direct UK Ltd Logo",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "UK Staffing Agency | Temporary, Contract & Permanent | RD1",
    description: "Established in 2006, RD1 supplies temporary staff, skilled trades and permanent hires across the UK. Our consultants check each Applicant.",
    images: ["https://rd1.co.uk/images/og-image.png"],
  },
};

export default function Page() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Recruitment Direct UK Ltd",
    "alternateName": "RDUK",
    "url": "https://rd1.co.uk",
    "logo": "https://rd1.co.uk/logo.png",
    "sameAs": [
      "https://www.facebook.com/recruitmentdirect/",
      "https://www.linkedin.com/company/recruitment-direct/"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+44-1324-613198",
      "contactType": "customer service",
      "areaServed": "GB",
      "availableLanguage": "English"
    }
  };

  const agencySchema = {
    "@context": "https://schema.org",
    "@type": "EmploymentAgency",
    "name": "Recruitment Direct UK Ltd",
    "url": "https://rd1.co.uk",
    "telephone": "01324 613198",
    "logo": "https://rd1.co.uk/logo.png",
    "image": "https://rd1.co.uk/logo.png",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Herkimer House, Mill Road Industrial Estate",
      "addressLocality": "Linlithgow",
      "addressRegion": "West Lothian",
      "postalCode": "EH49 7SF",
      "addressCountry": "GB"
    },
    "priceRange": "££",
    "foundingDate": "2006",
    "areaServed": ["Scotland", "United Kingdom"],
    "sameAs": [
      "https://www.facebook.com/recruitmentdirect/",
      "https://www.linkedin.com/company/recruitment-direct/"
    ],
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "08:30",
      "closes": "17:30"
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": HOME_FAQS.map((f) => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": { "@type": "Answer", "text": f.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(agencySchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Index seoSection={<HomeSeoSection />} />
    </>
  );
}
