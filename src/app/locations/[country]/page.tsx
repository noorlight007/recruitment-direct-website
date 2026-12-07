import type { Metadata } from "next";
import Link from "next/link";
import { permanentRedirect } from "next/navigation";
import { cities } from "@/data/cities";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingElements from "@/components/FloatingElements";
import EmployerEnquiryLinks from "@/components/EmployerEnquiryLinks";
import { titleCase } from "@/lib/titleCase";

type CountryPageProps = {
  params: Promise<{
    country: string;
  }>;
};

// Valid countries list
const VALID_COUNTRIES = ["scotland", "england", "wales", "northern-ireland", "republic-of-ireland"];

const COUNTRY_CONTENT: Record<string, { description: string; paragraphs: string[] }> = {
  scotland: {
    description: "Hire trades, site managers, engineers and facilities staff across Scotland. Speak to our Linlithgow team about temporary, contract or permanent hires.",
    paragraphs: [
      "Based in Linlithgow, Recruitment Direct UK recruits skilled tradespeople, site managers, engineers and facilities staff for employers across Scotland. Our location pages cover the Central Belt, the north-east and the Highlands.",
      "For work spread across several sites, give us the postcode and start time for each site. For island assignments, include ferry or flight schedules and any accommodation you provide.",
    ],
  },
  england: {
    description: "Hire construction, maintenance, engineering and logistics staff across England. Book a single shift, build a project team or fill a permanent vacancy.",
    paragraphs: [
      "We recruit across England for site trades, technical teams, property maintenance and logistics. You can request short-term cover, a crew for a project or support with a permanent hire.",
      "Start with your closest town or city below. If the role moves between locations, give us the first reporting point, the shift pattern and any requirements for a vehicle or trade tickets.",
    ],
  },
  wales: {
    description: "Hire construction, engineering and building maintenance staff across Wales. Tell RD1 the site, shift dates and qualifications you need.",
    paragraphs: [
      "We support Welsh employers hiring for site work, technical maintenance and facilities teams. Browse Cardiff and nearby towns for help briefing a local assignment.",
      "Share the working location, whether it is at a city premises or part of a contract with sites in several towns. Mention any Welsh-language requirements or specialist qualifications in the role brief.",
    ],
  },
  "northern-ireland": {
    description: "Request temporary, contract or permanent staff in Belfast and across Northern Ireland. Speak to RD1 about trades, engineering and facilities recruitment.",
    paragraphs: [
      "Find trades, engineering and facilities staff across Northern Ireland. Book shift cover or build a project team. The local pages below cover Belfast and towns from the North Coast to the border.",
      "Give us the town, site access and qualifications. If the role involves work in the Republic of Ireland as well, include both work locations and the expected work pattern.",
    ],
  },
  "republic-of-ireland": {
    description: "Recruit temporary, contract or permanent staff in Dublin and neighbouring areas. Tell RD1 about the role, work location and project dates.",
    paragraphs: [
      "For employers in Dublin and neighbouring areas, we can discuss temporary staffing, contract assignments and permanent recruitment. Use the local pages to find the closest area to your premises.",
      "Include the Eircode, start date, hours and any qualifications required. For work across more than one site, specify where staff report first and how travel between premises is arranged.",
    ],
  },
};

export function generateStaticParams() {
  return VALID_COUNTRIES.map((slug) => ({ country: slug }));
}

export async function generateMetadata({
  params,
}: CountryPageProps): Promise<Metadata> {
  const { country } = await params;
  const normalizedCountry = country.toLowerCase();

  if (normalizedCountry === "ireland") {
    permanentRedirect("/locations");
  }

  // If this is a redirect city, we don't want indexable metadata here
  if (!VALID_COUNTRIES.includes(normalizedCountry)) {
    return {
      robots: { index: false, follow: false }
    };
  }

  const countryName = getCountryName(normalizedCountry);
  if (!countryName) {
    return {};
  }

  const canonicalUrl = `https://rd1.co.uk/locations/${normalizedCountry}`;
  const fullTitle = `Recruitment Agency in ${countryName} | Temporary & Permanent Staff`;
  // Keep under ~60 characters so Google doesn't cut the title.
  const pageTitle = fullTitle.length <= 62 ? fullTitle : `Recruitment Agency in ${countryName} | RDUK`;
  const pageDescription = COUNTRY_CONTENT[normalizedCountry].description;

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: {
      canonical: canonicalUrl,
      languages: normalizedCountry === "republic-of-ireland" ? {
        "en-IE": canonicalUrl,
        "x-default": canonicalUrl,
      } : {
        "en-GB": canonicalUrl,
        "x-default": canonicalUrl,
      }
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: canonicalUrl,
      siteName: "Recruitment Direct UK",
      type: "website",
      images: [
        {
          url: "https://rd1.co.uk/images/og-image.png",
          width: 1200,
          height: 630,
          alt: `Recruitment Direct UK - ${countryName}`,
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: ["https://rd1.co.uk/images/og-image.png"],
    },
  };
}

function getCountryName(slug: string): string | null {
  if (slug === "wales") return "Wales";
  const match = cities.find((c) => c.countrySlug === slug);
  return match ? match.country : null;
}

export default async function CountryLocationsPage({
  params,
}: CountryPageProps) {
  const { country } = await params;
  const normalizedSlug = country.toLowerCase();

  // Redirect to lowercase URL if uppercase characters are detected
  if (country !== normalizedSlug) {
    permanentRedirect(`/locations/${normalizedSlug}`);
  }

  if (normalizedSlug === "ireland") {
    permanentRedirect("/locations");
  }

  // Check if it's a flat city route that needs redirecting
  if (!VALID_COUNTRIES.includes(normalizedSlug)) {
    const foundCity = cities.find(
      (c) => c.slug === normalizedSlug || c.city.toLowerCase() === normalizedSlug
    );
    if (foundCity) {
      permanentRedirect(foundCity.path);
    } else {
      permanentRedirect("/locations");
    }
  }

  const countryName = getCountryName(normalizedSlug);
  if (!countryName) {
    permanentRedirect("/locations");
  }

  const localContent = COUNTRY_CONTENT[normalizedSlug];
  const countryCities = cities.filter((c) => c.countrySlug === normalizedSlug);
  const hubs = countryCities.filter((c) => c.isHub);
  const spokes = countryCities.filter((c) => !c.isHub);

  const breadcrumbElements = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://rd1.co.uk",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Locations",
      item: "https://rd1.co.uk/locations",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: countryName,
      item: `https://rd1.co.uk/locations/${normalizedSlug}`,
    }
  ];

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbElements,
  };

  const hubNames = hubs.slice(0, 6).map((h) => h.city);
  const hubList = hubNames.length > 1
    ? `${hubNames.slice(0, -1).join(", ")} and ${hubNames[hubNames.length - 1]}`
    : hubNames[0] ?? countryName;

  const faqs = [
    {
      question: `Which areas of ${countryName} do you cover?`,
      answer: `We supply staff across ${countryName}, including ${hubList}, plus ${spokes.length} further towns and local areas listed on this page.`,
    },
    {
      question: "What types of staff can you supply?",
      answer: localContent.description,
    },
    {
      question: "How are your workers paid?",
      answer: "Ask our team to confirm the payment arrangements for your assignment and the country where the work will take place.",
    },
    {
      question: "How do I request staff?",
      answer: "Use the Find Staff form or call 01324 613198 with the role, the location and how many people you need.",
    },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Recruitment agency",
    name: `Recruitment agency in ${countryName}`,
    provider: {
      "@type": "EmploymentAgency",
      name: "Recruitment Direct UK Ltd",
      url: "https://rd1.co.uk",
      telephone: "01324 613198",
    },
    areaServed: { "@type": "Country", name: countryName },
    url: `https://rd1.co.uk/locations/${normalizedSlug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <div className="min-h-screen bg-background text-foreground flex flex-col justify-between">
        <Navbar />
        <FloatingElements />

        <div className="flex-grow pt-20 sm:pt-28 pb-12 sm:pb-20">
          <main className="max-w-5xl mx-auto px-4">
            <nav className="city-breadcrumbs" aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-white/60 mb-6 sm:mb-8">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">Home</Link>
                </li>
                <span className="separator text-white/40">/</span>
                <li>
                  <Link href="/locations" className="hover:text-white transition-colors">Locations</Link>
                </li>
                <span className="separator text-white/40">/</span>
                <li className="current text-[#c9ced6] font-semibold capitalize">{countryName}</li>
              </ol>
            </nav>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-4 sm:mb-6 leading-tight">
              Recruitment Agency in {countryName}
            </h1>
            <div className="space-y-4 text-base sm:text-lg text-white/80 leading-relaxed mb-8 sm:mb-12">
              {localContent.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <EmployerEnquiryLinks />
            </div>

            {hubs.length > 0 && (
              <div className="mb-8 sm:mb-12">
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">Major Recruitment Hubs</h2>
                <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 ${hubs.length % 3 === 0 ? "lg:grid-cols-3" : hubs.length % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-2"}`}>
                  {hubs.map((hub) => (
                    <Link
                      key={hub.slug}
                      href={hub.path}
                      className="p-4 sm:p-6 bg-white/5 border border-white/10 rounded-xl hover:border-[#0A7CFF]/50 hover:bg-white/10 transition-all flex flex-col justify-center h-full"
                    >
                      <h3 className="no-override text-base sm:text-lg font-bold text-white mb-1 sm:mb-2">{hub.city}</h3>
                      <p className="text-xs sm:text-sm text-white/60">Recruitment agency in {hub.city} &rarr;</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {spokes.length > 0 && (
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">Local Areas & Towns Covered</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3">
                  {spokes.map((spoke) => (
                    <Link
                      key={spoke.slug}
                      href={spoke.path}
                      className="p-2.5 sm:p-3 bg-white/5 border border-white/10 rounded-lg hover:text-[#0A7CFF] hover:border-[#0A7CFF]/30 transition-all text-xs sm:text-sm block text-center sm:text-left"
                    >
                      {spoke.city}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-12 sm:mt-16">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">Frequently Asked Questions</h2>
              <div className="space-y-5">
                {faqs.map((f) => (
                  <div key={f.question}>
                    <h3 className="text-base sm:text-lg font-semibold text-white">{titleCase(f.question)}</h3>
                    <p className="text-white/70 leading-relaxed mt-1">{f.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </main>
        </div>

        <Footer />
      </div>
    </>
  );
}
