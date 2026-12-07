import type { Metadata } from 'next';
import Link from 'next/link';
import { permanentRedirect } from 'next/navigation';

import {
  getLocation,
  getAllLocations,
  findLocationBySlug,
  COUNTRY_LABEL,
} from '@/lib/locations';
import { localEmployerContent } from '@/lib/local-employer-content';
import {
  locationServiceSchema,
  faqSchema,
  locationBreadcrumbSchema,
} from '@/lib/schema';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingElements from '@/components/FloatingElements';
import { titleCase } from "@/lib/titleCase";

const SITE = 'https://rd1.co.uk';
const PHONE = '01324 613198';

interface Params {
  params: Promise<{ country: string; city: string }> | { country: string; city: string };
}

export function generateStaticParams() {
  return getAllLocations().map((l) => ({
    country: l.country,
    city: l.slug,
  }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const resolvedParams = await params;
  const loc = getLocation(resolvedParams.country, resolvedParams.city);
  if (!loc) return {};

  const url = `${SITE}/locations/${loc.country}/${loc.slug}`;
  const fullTitle = `Recruitment Agency in ${loc.name} | Hire Staff | RD1`;
  // Keep titles short enough to show in full in Google results.
  const title = fullTitle.length > 60 ? `Recruitment Agency in ${loc.name} | RD1` : fullTitle;
  const { description } = localEmployerContent(loc);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Recruitment Direct UK',
      type: 'website',
      locale: 'en_GB',
      images: [
        { url: '/images/og-image.png', width: 1200, height: 630, alt: 'Recruitment Direct UK Ltd' },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/images/og-image.png'],
    },
    robots: { index: true, follow: true },
  };
}

// ---------------------------------------------------------------------------
// PAGE
// ---------------------------------------------------------------------------

export default async function LocationPage({ params }: Params) {
  const resolvedParams = await params;
  const loc = getLocation(resolvedParams.country, resolvedParams.city);
  if (!loc) {
    const otherLoc = findLocationBySlug(resolvedParams.city);
    if (otherLoc) {
      permanentRedirect(`/locations/${otherLoc.country}/${otherLoc.slug}`);
    }
    const country = resolvedParams.country ? resolvedParams.country.toLowerCase() : '';
    permanentRedirect(country ? `/locations/${country}` : '/locations');
  }

  const { intro, questions, sectors } = localEmployerContent(loc);
  const countryLabel = COUNTRY_LABEL[loc.country];
  const hireHref = `/find-staff?location=${encodeURIComponent(loc.name)}`;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between">
      <Navbar />
      <FloatingElements />

      <div className="flex-grow pt-20 sm:pt-28 pb-12 sm:pb-20">
        <main className="location-page max-w-5xl mx-auto px-4">
          {/* ---------------- Breadcrumbs ---------------- */}
          <nav aria-label="Breadcrumb" className="breadcrumbs">
            <ol>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/locations">Locations</Link></li>
              <li><Link href={`/locations/${loc.country}`}>{countryLabel}</Link></li>
              <li aria-current="page">{loc.name}</li>
            </ol>
          </nav>

          {/* ---------------- H1 + local intro ----------------
              Unique content leads the page. Nothing templated above this. */}
          <header className="location-hero">
            <p className="eyebrow">Temporary | Contract | Permanent Recruitment</p>
            <h1>Hire Staff in {loc.name}</h1>

            <p className="local-context">{intro}</p>

            <div className="cta-row">
              <Link href={hireHref} data-employer-contact="web" className="btn-primary">
                Find Staff in {loc.name}
              </Link>
              <a href="tel:+441324613198" data-employer-contact="phone" className="btn-secondary">
                Call {PHONE}
              </a>
            </div>
          </header>

          {/* ---------------- Local employment market ---------------- */}
          {(loc.employmentSites?.length ||
            loc.transport?.length ||
            loc.districts?.length) && (
            <section aria-labelledby="market-heading">
              <h2 id="market-heading">The {loc.name} Employment Market</h2>

              {loc.employmentSites?.length ? (
                <>
                  <h3>Key Employment Sites</h3>
                  <ul>
                    {loc.employmentSites.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </>
              ) : null}

              {loc.transport?.length ? (
                <>
                  <h3>Transport and Access</h3>
                  <ul>
                    {loc.transport.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </>
              ) : null}

              {loc.districts?.length ? (
                <>
                  <h3>Areas We Cover Around {loc.name}</h3>
                  <ul className="district-chips">
                    {loc.districts.map((district) => <li key={district}>{district}</li>)}
                  </ul>
                  {loc.localitySource === 'geonames' && (
                    <small>
                      Nearby places selected and edited from{' '}
                      <a href="https://www.geonames.org/">GeoNames</a>{' '}
                      (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>).
                    </small>
                  )}
                </>
              ) : null}
            </section>
          )}

          <section aria-labelledby="sectors-heading">
            <h2 id="sectors-heading">Recruitment Services in {loc.name}</h2>
            <p>
              Discuss <Link href="/temporary-staff">temporary cover</Link>,{' '}
              <Link href="/contract-staff">project staffing</Link> or{' '}
              <Link href="/permanent-staff">permanent recruitment</Link> with our team.
            </p>
            <div className="sector-grid">
              {sectors.map((sector) => (
                <div key={sector.slug} className="sector-card">
                  <h3>{sector.name}</h3>
                  <p className="sector-roles">{sector.topRoles.join(' · ')}</p>
                  <Link href={sector.href}>{sector.name} Recruitment</Link>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="faq-heading">
            <h2 id="faq-heading">Booking Staff in {loc.name}</h2>
            {questions.map(({ question, answer }) => (
              <details key={question}>
                <summary><h3>{titleCase(question)}</h3></summary>
                <p>{answer}</p>
              </details>
            ))}
          </section>

          {/* ---------------- Nearby towns ----------------
              Uses real neighbours from location data. The previous version served
              every Scottish town the Glasgow hub's satellite list regardless of
              actual geography (Coatbridge listed Renfrewshire towns). */}
          {loc.neighbours?.length ? (
            <section aria-labelledby="nearby-heading">
              <h2 id="nearby-heading">Recruitment Near {loc.name}</h2>
              <ul className="nearby-list">
                {loc.neighbours.map((n) => (
                  <li key={n.slug}>
                    <Link href={`/locations/${n.country}/${n.slug}`}>
                      Recruitment agencies in {n.name}
                    </Link>
                    <span className="nearby-distance">{n.miles} miles</span>
                  </li>
                ))}
              </ul>
              <p>
                <Link href={`/locations/${loc.country}`}>
                  All {countryLabel} locations
                </Link>
              </p>
            </section>
          ) : null}

          {/* ---------------- Closing CTA ---------------- */}
          <section className="closing-cta">
            <h2>Need Staff in {loc.name}?</h2>
            <p>
              Share the role, site and start date. We’ll discuss availability and rates.
            </p>
            <div className="cta-row">
              <Link href={hireHref} data-employer-contact="web" className="btn-primary">Find Staff</Link>
              <a href="https://wa.me/447590882626" data-employer-contact="whatsapp" className="btn-secondary">
                WhatsApp the Recruitment Team
              </a>
            </div>
          </section>
        </main>
      </div>

      <Footer />

      {/* ---------------- Structured data ---------------- */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(locationServiceSchema(loc)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(questions)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(locationBreadcrumbSchema(loc)),
        }}
      />
    </div>
  );
}
