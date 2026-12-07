"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingElements from "@/components/FloatingElements";
import Link from "next/link";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Fragment } from "react";
import stevenImg from "../../public/images/steven.webp";
import nicolaImg from "../../public/images/nicola.webp";
import oliaImg from "../../public/images/olia.webp";
import { getSectorHref } from "@/lib/sectors";
import LazyMount from "@/components/LazyMount";
import StatsBand from "@/components/StatsBand";

const HERO_WORDS = ["UK", "Staffing", "You", "Can", "Rely", "On"];

const UKCoverageMap = dynamic(() => import("@/components/UKCoverageMap"), {
  ssr: false,
});


// Previous sections from component folder
import HeroSection from "@/components/HeroSection";
import TrustTechSection from "@/components/TrustTechSection";
import HowWeDeliverSection from "@/components/HowWeDeliverSection";
import AIFlowSection from "@/components/AIFlowSection";
import AIProductsSection from "@/components/AIProductsSection";
import EliteAISection from "@/components/EliteAISection";
import HowItWorksSection from "@/components/HowItWorksSection";
import GeneralSection from "@/components/GeneralSection";
import SectorsSection from "@/components/SectorsSection";
import TrustedBySection from "@/components/TrustedBySection";
import SearchJobsSection from "@/components/SearchJobsSection";
import ContactSection from "@/components/ContactSection";

const Index = ({ seoSection }: { seoSection?: React.ReactNode }) => {
  return (
    <>
      <div className="min-h-screen bg-background">
        <Navbar />

        {/* Brand New Inline Landing Section */}
        <main className="rd-landing">
          <style dangerouslySetInnerHTML={{
            __html: `
          .rd-landing {
            background-color: #ffffff;
          }
          .rd-hero {
            background: #ffffff !important;
            align-items: center !important;
            padding-top: 100px !important;
            padding-bottom: 100px !important;
            min-height: 650px !important;
          }
          .rd-overlay {
            display: none !important;
          }
          .rd-hero h1 {
            color: #121212 !important;
            font-size: clamp(34.68px, 5.06vw, 63.58px) !important;
            white-space: normal !important;
          }
          .rd-hero h2 {
            color: #121212 !important;
          }
          .rd-hero p {
            color: #444444 !important;
          }
          .rd-trust {
            background: #ffffff !important;
          }
          .rd-trust-grid div {
            color: #121212 !important;
          }
          .rd-sectors {
            background: #ffffff !important;
            margin-bottom: 0 !important;
          }
          .rd-sectors h2 {
            color: #121212 !important;
          }
          @media (min-width: 1024px) {
            .rd-hero .rd-button-grid {
              justify-content: flex-start !important;
              margin: 40px 0 0 !important;
            }
          }
          .rd-button-grid {
            display: flex !important;
            flex-direction: row !important;
            justify-content: center !important;
            align-items: flex-start !important;
            gap: 24px !important;
            width: 100% !important;
            max-width: 1200px !important;
            margin: 40px auto 0 !important;
          }
          .rd-hero-btn-col {
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            flex: 1 !important;
            max-width: 260px !important;
            text-align: center !important;
          }
          .rd-hero .rd-btn {
            font-weight: 800 !important;
            font-size: 18px !important;
            height: 64px !important;
            line-height: 64px !important;
            padding: 0 !important;
            width: 100% !important;
            text-align: center !important;
            justify-content: center !important;
            border-radius: 999px !important;
            text-transform: uppercase !important;
            display: flex !important;
            align-items: center !important;
          }
          .rd-hero .rd-btn-outline {
            color: #121212 !important;
            border: 2px solid #0A0A0A !important;
            background: transparent !important;
          }
          .rd-hero .rd-btn-outline:hover {
            background: transparent !important;
            border-color: #5EEBB4 !important;
            color: #121212 !important;
          }
          .rd-sector-card {
            aspect-ratio: 3 / 2 !important;
            min-height: auto !important;
            background-size: cover !important;
            background-position: center !important;
            position: relative !important;
            display: flex !important;
            align-items: flex-end !important;
            padding: 20px !important;
            border-radius: 12px !important;
            overflow: hidden !important;
            transition: transform 0.3s ease, box-shadow 0.3s ease !important;
          }
          .rd-sector-card::after {
            content: "" !important;
            position: absolute !important;
            inset: 0 !important;
            background: linear-gradient(to top, rgba(0, 0, 0, 0.75) 0%, rgba(0, 0, 0, 0.15) 60%, rgba(0, 0, 0, 0) 100%) !important;
            z-index: 1 !important;
          }
          .rd-sector-card:hover {
            transform: translateY(-4px) !important;
            box-shadow: 0 12px 24px rgba(0,0,0,0.15) !important;
          }
          .rd-sector-title {
            color: #ffffff !important;
            font-size: clamp(16px, 2vw, 22px) !important;
            font-weight: 700 !important;
            z-index: 2 !important;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5) !important;
            letter-spacing: -0.2px !important;
          }
          @media (max-width: 900px) {
            .rd-hero {
              padding-top: 40px !important;
              padding-bottom: 40px !important;
              min-height: auto !important;
            }
            .rd-hero-inner {
              display: flex !important;
              flex-direction: column !important;
              gap: 24px !important;
              padding: 10px 16px !important;
            }
            .rd-hero-text-col {
              order: 1 !important;
              padding-top: 0 !important;
              margin-top: 0 !important;
            }
          }

          @media (max-width: 768px) {
            .rd-hero {
              padding-top: 40px !important;
              padding-bottom: 32px !important;
              min-height: auto !important;
            }
            .rd-button-grid {
              flex-direction: column !important;
              align-items: center !important;
              gap: 20px !important;
              margin-top: 24px !important;
            }
            .rd-hero-btn-col {
              width: 100% !important;
              max-width: 280px !important;
            }
            .rd-hero .rd-btn {
              height: 52px !important;
              line-height: 52px !important;
              font-size: 15px !important;
            }
            .rd-sector-grid {
              grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)) !important;
              gap: 16px !important;
            }
            .rd-team-card img {
              width: 240px !important;
              height: 240px !important;
            }
          }

          .rd-hero-inner {
            display: grid;
            grid-template-columns: 1fr 1fr;
            align-items: center;
            gap: 48px;
            max-width: 1280px;
            margin: 0 auto;
            width: 100%;
          }

          @media (max-width: 640px) {
            .rd-hero {
              padding-top: 40px !important;
              padding-bottom: 24px !important;
            }
            .rd-hero-inner {
              gap: 18px !important;
              padding: 4px 12px !important;
            }
            .rd-hero h1 {
              font-size: clamp(26px, 7vw, 36px) !important;
              line-height: 1.15 !important;
              margin-top: 0 !important;
              margin-bottom: 8px !important;
            }
            .rd-hero p {
              margin-top: 0 !important;
              margin-bottom: 8px !important;
              font-size: 14.5px !important;
            }
          }
        ` }} />

          {/* HERO */}
          <section className="rd-hero">
            <div className="rd-overlay"></div>
            <svg className="rd-hero-art" viewBox="0 0 1440 650" preserveAspectRatio="none" aria-hidden="true">
              <path className="rd-art-line rd-art-blue" pathLength={100} d="M-40 520 C 240 420, 420 600, 720 470 S 1180 300, 1480 380" />
              <path className="rd-art-line rd-art-mint" pathLength={100} d="M-40 560 C 280 470, 460 640, 760 510 S 1200 350, 1480 430" />
              <path className="rd-art-line rd-art-red" pathLength={100} d="M-40 600 C 320 520, 500 680, 800 550 S 1220 400, 1480 480" />
            </svg>
            <div className="rd-container relative z-10 w-full">
              <div className="rd-hero-inner">
                <div className="rd-hero-text-col flex flex-col text-center items-center lg:text-left lg:items-start">
                  <h1 className="standard-h1 rd-kinetic text-center lg:text-left w-full !text-[#121212]">
                    {HERO_WORDS.map((w, i) => (
                      <Fragment key={w + i}>
                        <span className="rd-word">
                          <span style={{ animationDelay: `${0.05 + i * 0.05}s` }}>{w}</span>
                        </span>
                        {i < HERO_WORDS.length - 1 ? " " : null}
                      </Fragment>
                    ))}
                  </h1>
                  <p className="rd-hero-sub">Temporary, Contract and Permanent Staff Across the UK</p>
                  <p className="standard-body-p text-center lg:text-left !text-[#686868] mt-2">
                    Established in 2006, Recruitment Direct UK supplies temporary, contract and permanent staff to employers across the UK. From skilled trades and site managers to engineering and facilities teams, our consultants check every applicant’s experience and qualifications before putting them forward.
                  </p>

                  <div className="rd-button-grid">
                    <div className="rd-hero-btn-col">
                      <Link href="/find-staff" className="rd-btn rd-btn-gold standard-cta-btn">Request Staff</Link>
                    </div>
                    <div className="rd-hero-btn-col">
                      <Link href="/job-search" className="rd-btn rd-btn-outline standard-cta-btn">
                        Search Jobs
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="rd-hero-visual mx-auto w-full max-w-md">
                <figure className="rd-hero-photo mx-auto w-full max-w-md">
                    <Image
                      src={stevenImg}
                      alt="Steven Peddie, Director of Recruitment Direct UK"
                      placeholder="blur"
                      sizes="(max-width: 480px) 100vw, 448px"
                      preload
                      className="h-auto w-full rounded-xl object-cover"
                    />
                    <figcaption className="mt-3 text-center text-sm text-neutral-700">
                      <strong className="text-neutral-900">Steven Peddie</strong> · Director
                    </figcaption>
                  </figure>
                  <div className="rd-hero-chip rd-chip-1" aria-hidden="true"><strong>Since 2006</strong><span>Supplying UK Employers</span></div>
                  <div className="rd-hero-chip rd-chip-2" aria-hidden="true"><strong>REC Member</strong><span>ISO 9001 Certified</span></div>
                  <div className="rd-hero-chip rd-chip-3" aria-hidden="true"><strong>24/7</strong><span>Online Staff Ordering</span></div>
                </div>
              </div>
            </div>
          </section>

          {/* FIGURES + ACCREDITATIONS */}
          <StatsBand />

          {/* NATIONWIDE COVERAGE MAP (mounted only when scrolled near, so Mapbox JS stays off the initial load) */}
          <div className="rd-map-slot">
            <LazyMount minHeight={0}>
            <UKCoverageMap />
          </LazyMount>
          </div>

          {/* SECTORS */}
          <section className="rd-sectors standard-section" id="sectors">
            <div className="rd-container">
              <h2 className="standard-h1">Sectors We Support</h2>

              <div className="rd-sector-grid">
                <Link href={getSectorHref("construction")!} aria-label="Construction Recruitment" className="rd-sector-link">
                  <div className="rd-sector-card standard-card" role="img" aria-label="Construction Recruitment">
                    <Image src="/images/Cons.png" alt="Construction Recruitment" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" className="object-cover" />
                    {/* <span className="rd-sector-title">Construction</span> */}
                  </div>
                </Link>
                {/* <Link href={getSectorHref("civil-engineering")!} aria-label="Civil Engineering Recruitment" className="rd-sector-link">
                  <div className="rd-sector-card standard-card" role="img" aria-label="Civil Engineering Recruitment">
                    <Image src="/images/Cons.png" alt="Civil Engineering Recruitment" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" className="object-cover" />
                    <span className="rd-sector-title">Civil Engineering</span>
                  </div>
                </Link> */}
                <Link href={getSectorHref("renewable-energy")!} aria-label="Renewables Recruitment" className="rd-sector-link">
                  <div className="rd-sector-card standard-card" role="img" aria-label="Renewables Recruitment">
                    <Image src="/images/Renewabless.png" alt="Renewables Recruitment" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" className="object-cover" />
                    {/* <span className="rd-sector-title">Renewables</span> */}
                  </div>
                </Link>
                <Link href={getSectorHref("engineering")!} aria-label="Engineering Recruitment" className="rd-sector-link">
                  <div className="rd-sector-card standard-card" role="img" aria-label="Engineering Recruitment">
                    <Image src="/images/Engineerings.png" alt="Engineering Recruitment" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" className="object-cover" />
                    {/* <span className="rd-sector-title">Engineering</span> */}
                  </div>
                </Link>
                <Link href={getSectorHref("facilities-management")!} aria-label="Facilities Management Recruitment" className="rd-sector-link">
                  <div className="rd-sector-card standard-card" role="img" aria-label="Facilities Management Recruitment">
                    <Image src="/images/Facilitiess.png" alt="Facilities Management Recruitment" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" className="object-cover" />
                    {/* <span className="rd-sector-title">Facilities Management</span> */}
                  </div>
                </Link>
                <Link href={getSectorHref("logistics")!} aria-label="Logistics Recruitment" className="rd-sector-link">
                  <div className="rd-sector-card standard-card" role="img" aria-label="Logistics Recruitment">
                    <Image src="/images/Logisticss.png" alt="Logistics Recruitment" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" className="object-cover" />
                    {/* <span className="rd-sector-title">Logistics</span> */}
                  </div>
                </Link>
                <Link href={getSectorHref("healthcare")!} aria-label="Healthcare Recruitment" className="rd-sector-link">
                  <div className="rd-sector-card standard-card" role="img" aria-label="Healthcare Recruitment">
                    <Image src="/images/Healthcares.png" alt="Healthcare Recruitment" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" className="object-cover" />
                    {/* <span className="rd-sector-title">Healthcare</span> */}
                  </div>
                </Link>
                <Link href={getSectorHref("education")!} aria-label="Education Recruitment" className="rd-sector-link">
                  <div className="rd-sector-card standard-card" role="img" aria-label="Education Recruitment">
                    <Image src="/images/Educations.png" alt="Education Recruitment" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" className="object-cover" />
                    {/* <span className="rd-sector-title">Education</span> */}
                  </div>
                </Link>
                <Link href={getSectorHref("hospitality")!} aria-label="Hospitality Recruitment" className="rd-sector-link">
                  <div className="rd-sector-card standard-card" role="img" aria-label="Hospitality Recruitment">
                    <Image src="/images/Hospitalitys.png" alt="Hospitality Recruitment" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" className="object-cover" />
                    {/* <span className="rd-sector-title">Hospitality</span> */}
                  </div>
                </Link>
                <Link href={getSectorHref("it-technology")!} aria-label="IT & Technology Recruitment" className="rd-sector-link">
                  <div className="rd-sector-card standard-card" role="img" aria-label="IT & Technology Recruitment">
                    <Image src="/images/Businesssss.png" alt="IT & Technology Recruitment" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" className="object-cover" />
                    {/* <span className="rd-sector-title">IT &amp; Technology</span> */}
                  </div>
                </Link>
                <Link href={getSectorHref("commercial-office")!} aria-label="Commercial & Office Recruitment" className="rd-sector-link">
                  <div className="rd-sector-card standard-card" role="img" aria-label="Commercial & Office Recruitment">
                    <Image src="/images/comercial.png" alt="Commercial & Office Recruitment" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" className="object-cover" />
                  </div>
                </Link>
              </div>
            </div>
          </section>

          {/* TEAM PAGE */}
          <section className="rd-team-page">
            <section className="process standard-section">
              <h2 className="standard-h1">Our Recruitment Process</h2>

              <div className="process-flow">
                <div>Hiring Brief<br />Agreed</div>
                <span>→</span>
                <div>Applicants<br />Sourced</div>
                <span>→</span>
                <div>Consultant<br />Screening</div>
                <span>→</span>
                <div>Qualifications<br />Verified</div>
                <span>→</span>
                <div>Compliance<br />Checked</div>
                <span>→</span>
                <div>Shortlist<br />Shared</div>
              </div>
            </section>

            <section className="benefits standard-section">
              <h2 className="standard-h1">Why Clients Choose Recruitment Direct</h2>

              <div className="benefit-grid">
                <div className="benefit-card standard-card">
                  <h3>Flexible Staffing</h3>
                  <p className="standard-body-p">Shift cover, project teams and permanent hires, arranged through one point of contact.</p>
                </div>

                <div className="benefit-card standard-card">
                  <h3>Checked Applicants</h3>
                  <p className="standard-body-p">Every applicant’s experience, tickets and qualifications are checked against your role.</p>
                </div>

                <div className="benefit-card standard-card">
                  <h3>Digital Timesheets</h3>
                  <p className="standard-body-p">Approve hours online, with less paperwork and fewer invoice queries.</p>
                </div>

                <div className="benefit-card standard-card">
                  <h3>Trusted Since 2006</h3>
                  <p className="standard-body-p">Twenty years of supplying staff to employers across Scotland and the UK.</p>
                </div>
              </div>
            </section>

            <section className="team standard-section">
              <div className="team-intro">
                <h2 className="standard-h1">Your Recruitment Team</h2>
                <p className="standard-body-p">The people looking after our clients and applicants every day.</p>
              </div>

              <div className="team-card standard-card">
                <Image
                  src={nicolaImg}
                  alt="Nicola"
                  placeholder="blur"
                  className="w-full h-full object-cover"
                />
                <div>
                  <h3>Nicola</h3>
                  <span>Manager</span>
                  <p className="standard-body-p">Recruitment delivery, compliance and client service.</p>
                </div>
              </div>

              <div className="team-card standard-card">
                <Image
                  src={oliaImg}
                  alt="Olia"
                  placeholder="blur"
                  className="w-full h-full object-cover"
                />
                <div>
                  <h3>Olia</h3>
                  <span>Consultant</span>
                  <p className="standard-body-p">Applicant support and filling client vacancies.</p>
                </div>
              </div>
            </section>

            <section className="contact-strip">
              <div>
                <span>Call Us</span>
                <a href="tel:+441324613198" data-employer-contact="phone" style={{ textDecoration: 'none', color: 'inherit' }}>
                  <strong>01324 613198</strong>
                </a>
              </div>
              <div>
                <span>WhatsApp</span>
                <a href="https://wa.me/447590882626" data-employer-contact="whatsapp" style={{ textDecoration: 'none', color: 'inherit' }}>
                  <strong>Start Conversation</strong>
                </a>
              </div>
              <div>
                <span>Email Us</span>
                <a href="mailto:sales@rd1.co.uk" style={{ textDecoration: 'none', color: 'inherit' }}>
                  <strong>sales@rd1.co.uk</strong>
                </a>
              </div>
            </section>
          </section>

          <style dangerouslySetInnerHTML={{
            __html: `
        :root {
          --rd-black: #070707;
          --rd-dark: #111111;
          --rd-white: #ffffff;
          --rd-offwhite: #f8f6f1;
          --rd-gold: #5EEBB4;
          --rd-gold-light: #5EEBB4;
          --rd-gold-dark: #0B63CE;
          --rd-border: #5EEBB4;
          --rd-text: #171717;
          --rd-muted: #555555;
        }

        .rd-team-page {
          font-family: "Inter", "Arial", sans-serif;
          color: var(--rd-text);
          background: var(--rd-white);
          margin-top: 0 !important;
          padding-top: 0 !important;
          overflow-x: hidden !important;
          width: 100% !important;
        }

        .rd-team-page * {
          box-sizing: border-box !important;
        }

        .rd-team-page p {
          color: var(--rd-text) !important;
        }

        .rd-team-page .process,
        .rd-team-page .benefits {
          padding: 55px 50px;
          text-align: center;
          border-bottom: 1px solid var(--rd-border) !important;
        }

        .rd-team-page .process h2,
        .rd-team-page .benefits h2 {
          font-size: 34px !important;
          margin: 0 0 35px !important;
          font-weight: 900 !important;
          color: var(--rd-black) !important;
        }

        .rd-team-page .process-flow {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 18px;
          align-items: center;
          max-width: 1180px;
          margin: 0 auto 32px;
          position: relative;
        }

        .rd-team-page .process-flow div {
          min-height: 86px;
          padding: 18px 12px;
          border: 1px solid var(--rd-border);
          border-radius: 10px;
          background: #ffffff;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 20px rgba(0,0,0,0.06);
        }

        .rd-team-page .process-flow span {
          display: none;
        }

        .rd-team-page .process-flow div:not(:last-child)::after {
          content: "→";
          position: absolute;
          transform: translateX(75px);
          font-size: 42px;
          color: var(--rd-gold);
          font-weight: 900;
        }

        .rd-team-page .process-btn {
            width: 100% !important;
            min-width: 0 !important;
            max-width: 260px !important;
            margin: 0 auto !important;
            height: 64px !important;
            line-height: 64px !important;
            font-size: 16px !important;
        }

        .rd-team-page .benefits {
          background: linear-gradient(180deg, #ffffff 0%, var(--rd-offwhite) 100%) !important;
        }

        .rd-team-page .benefit-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 26px;
          max-width: 1180px;
          margin: 0 auto;
        }

        .rd-team-page .benefit-card {
          background: #ffffff;
          border: 1px solid var(--rd-border);
          border-radius: 10px;
          padding: 32px 24px;
          min-height: 190px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.05);
        }

        .rd-team-page .benefit-card h3 {
          margin: 0 0 20px !important;
          font-size: 24px !important;
          line-height: 1.2 !important;
          color: var(--rd-gold) !important;
          font-weight: 900 !important;
        }

        .rd-team-page .benefit-card p {
          margin: 0 !important;
          font-size: 17px !important;
          line-height: 1.5 !important;
        }

        .rd-team-page .team {
          padding: 65px 50px;
          display: grid;
          grid-template-columns: 1.1fr 1fr 1fr;
          gap: 36px;
          align-items: center;
        }

        .rd-team-page .team-intro h2 {
          font-size: 32px !important;
          font-weight: 900 !important;
          margin: 0 0 24px !important;
        }

        .rd-team-page .team-intro h2::after {
          content: "";
          display: block;
          width: 90px;
          height: 4px;
          background: linear-gradient(90deg, var(--rd-gold-light), var(--rd-gold-dark));
          margin-top: 18px;
        }

        .rd-team-page .team-intro p {
          font-size: 20px !important;
          line-height: 1.5 !important;
          max-width: 360px;
        }

        .rd-team-page .team-card {
          display: grid;
          grid-template-columns: 48% 52%;
          background: #ffffff;
          border: 1px solid var(--rd-border) !important;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 10px 28px rgba(0,0,0,0.08);
        }

        .rd-team-page .team-card img {
          width: 100% !important;
          height: 300px !important;
          object-fit: cover !important;
        }

        .rd-team-page .team-card div {
          padding: 28px 24px;
        }

        .rd-team-page .team-card h3 {
          margin: 0 0 8px !important;
          font-size: 30px !important;
          font-weight: 900 !important;
        }

        .rd-team-page .team-card span {
          display: block;
          color: var(--rd-gold);
          font-size: 18px;
          font-weight: 800;
          margin-bottom: 22px;
        }

        .rd-team-page .team-card span::after {
          content: "";
          display: block;
          width: 55px;
          height: 3px;
          background: var(--rd-gold);
          margin-top: 14px;
        }

        .rd-team-page .team-card p {
          margin: 0 !important;
          font-size: 16px !important;
          line-height: 1.45 !important;
        }

        .rd-team-page .contact-strip {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          background: linear-gradient(135deg, #0c0c0c 0%, #181818 100%) !important;
          color: #ffffff !important;
          text-align: center;
          padding: 38px 40px;
        }

        .rd-team-page .contact-strip div {
          border-right: 1px solid var(--rd-gold) !important;
        }

        .rd-team-page .contact-strip div:last-child {
          border-right: none !important;
        }

        .rd-team-page .contact-strip span {
          display: block;
          color: var(--rd-gold-light) !important;
          font-size: 18px !important;
          font-weight: 900 !important;
          margin-bottom: 12px !important;
        }

        .rd-team-page .contact-strip strong {
          font-size: 28px !important;
          font-weight: 900 !important;
          color: #ffffff !important;
        }

        .rd-team-page .contact-strip a {
          color: inherit !important;
          text-decoration: none !important;
        }

        @media (max-width: 1100px) {
          .rd-team-page .process.standard-section {
            padding-top: 30px !important;
            padding-bottom: 30px !important;
          }

          .rd-team-page .benefits,
          .rd-team-page .team {
            padding: 40px 24px !important;
          }

          .rd-team-page .process h2,
          .rd-team-page .benefits h2,
          .rd-team-page .team-intro h2 {
            font-size: 26px !important;
            margin-bottom: 24px !important;
          }

          .rd-team-page .process-flow {
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            gap: 0px !important;
            max-width: 320px !important;
            margin: 0 auto 24px !important;
          }

          .rd-team-page .process-flow div {
            min-height: 48px !important;
            padding: 9px 12px !important;
            width: 100% !important;
            margin: 0 !important;
            box-sizing: border-box !important;
          }

          .rd-team-page .benefit-grid,
          .rd-team-page .team,
          .rd-team-page .contact-strip {
            grid-template-columns: 1fr !important;
          }

          .rd-team-page .process-flow div:not(:last-child)::after {
            display: none !important;
          }

          .rd-team-page .process-flow span {
            display: block !important;
            font-size: 20px !important;
            color: var(--rd-gold) !important;
            margin: 12px 0 !important;
            text-align: center !important;
            line-height: 1 !important;
          }

          .rd-team-page .process-btn {
            width: 100% !important;
            min-width: 0 !important;
            max-width: 280px !important;
            margin: 0 auto !important;
            height: 52px !important;
            line-height: 52px !important;
            font-size: 15px !important;
          }

          .rd-team-page .benefit-grid {
            gap: 16px !important;
          }

          .rd-team-page .benefit-card {
            padding: 24px !important;
            min-height: auto !important;
          }

          .rd-team-page .benefit-card h3 {
            margin-bottom: 12px !important;
            font-size: 20px !important;
          }

          .rd-team-page .team {
            gap: 24px !important;
          }

          .rd-team-page .team-intro {
            text-align: center !important;
            margin-bottom: 16px !important;
          }

          .rd-team-page .team-intro h2::after {
            margin: 12px auto 0 !important;
          }

          .rd-team-page .team-intro p {
            margin: 12px auto 0 !important;
            font-size: 17px !important;
          }

          .rd-team-page .team-card {
            grid-template-columns: 1fr !important;
          }

          .rd-team-page .team-card img {
            height: 530px !important;
          }

          .rd-team-page .team-card div {
            padding: 24px !important;
          }

          .rd-team-page .team-card h3 {
            font-size: 24px !important;
          }

          .rd-team-page .team-card span {
            margin-bottom: 16px !important;
          }

          .rd-team-page .team-card span::after {
            margin-top: 10px !important;
          }

          .rd-team-page .contact-strip div {
            border-right: none !important;
            border-bottom: 1px solid var(--rd-gold) !important;
            padding: 20px 0 !important;
          }

          .rd-team-page .contact-strip div:last-child {
            border-bottom: none !important;
          }

          .rd-team-page .contact-strip strong {
            font-size: 22px !important;
          }
        }
        ` }} />

          {/* TESTIMONIALS */}
          <section className="rd-testimonials-section standard-section">
            <div className="rd-testimonials-container">
              <h2 className="standard-h1">What Our Clients Say</h2>
              <div className="rd-heading-line"></div>
              <p className="rd-testimonials-intro standard-h2">
                Trusted by businesses across the UK.
              </p>

              <div className="rd-testimonial-grid">
              <div className="rd-testimonial-card standard-card">
                <div className="rd-quote-mark" aria-hidden="true">“</div>
                <p className="standard-body-p">
                  Professional, responsive and reliable. Recruitment Direct consistently delivers quality personnel when we need them.
                </p>
                <div className="rd-card-line"></div>
                <p className="rd-testimonial-name">John Henderson</p>
                <p className="rd-testimonial-role">Project Director, Civil Engineering</p>
              </div>

              <div className="rd-testimonial-card standard-card">
                <div className="rd-quote-mark" aria-hidden="true">“</div>
                <p className="standard-body-p">
                  A trusted recruitment partner that understands our industry and always provides an excellent service.
                </p>
                <div className="rd-card-line"></div>
                <p className="rd-testimonial-name">Adam Kowalski</p>
                <p className="rd-testimonial-role">Operations Manager, Manufacturing</p>
              </div>

              <div className="rd-testimonial-card standard-card">
                <div className="rd-quote-mark" aria-hidden="true">“</div>
                <p className="standard-body-p">
                  Easy to work with, highly responsive and committed to delivering results.
                </p>
                <div className="rd-card-line"></div>
                <p className="rd-testimonial-name">Marcus Carter</p>
                <p className="rd-testimonial-role">Logistics &amp; Fleet Director</p>
              </div>
              </div>
            </div>
          </section>

          <style dangerouslySetInnerHTML={{
            __html: `
        :root {
          --rd-black: #111111;
          --rd-grey: #646464;
          --rd-brass: #5EEBB4;
          --rd-border: #e8e8e8;
          --rd-white: #ffffff;
        }

        .rd-testimonials-section {
          background: var(--rd-white);
          padding: 67.5px 18px;
          color: var(--rd-black);
          font-family: inherit;
        }

        .rd-testimonials-section .rd-testimonials-container {
          max-width: 720px;
          margin: 0 auto;
          text-align: center;
        }

        .rd-testimonials-section .rd-testimonials-container h2 {
          margin: 0 !important;
          color: var(--rd-black) !important;
          font-size: clamp(28.5px, 4.5vw, 48px) !important;
          line-height: 1.05 !important;
          font-weight: 900 !important;
          text-transform: uppercase !important;
          letter-spacing: normal !important;
        }

        .rd-testimonials-section .rd-heading-line {
          width: 97.5px;
          height: 2px;
          background: var(--rd-brass);
          margin: 21px auto 19.5px;
        }

        .rd-testimonials-section .rd-testimonials-intro {
          margin: 0 0 36px !important;
          color: var(--rd-black) !important;
          font-size: 18px !important;
          line-height: 1.5 !important;
        }

        .rd-testimonials-section .rd-testimonial-card {
          background: var(--rd-white) !important;
          border: 1px solid var(--rd-border) !important;
          border-radius: 12px !important;
          box-shadow: 0 10px 30px rgba(0,0,0,0.04) !important;
          padding: 34.5px 40.5px !important;
          margin-bottom: 25.5px !important;
          text-align: left !important;
          transform: none !important;
        }

        .rd-testimonials-section .rd-quote-mark {
          color: var(--rd-brass) !important;
          font-size: 67.5px !important;
          line-height: 0.7 !important;
          font-weight: 900 !important;
          margin-bottom: 7.5px !important;
        }

        .rd-testimonials-section .rd-testimonial-card p {
          margin: 0 !important;
          color: var(--rd-black) !important;
          font-size: clamp(18px, 3vw, 28.5px) !important;
          line-height: 1.45 !important;
          font-weight: 400 !important;
        }

        .rd-testimonials-section .rd-card-line {
          width: 60px;
          height: 2px;
          background: var(--rd-brass);
          margin: 25.5px 0 16.5px;
        }

        .rd-testimonials-section .rd-testimonial-card h3 {
          margin: 0 !important;
          color: var(--rd-brass) !important;
          font-size: clamp(15px, 2.25vw, 22.5px) !important;
          line-height: 1.2 !important;
          font-weight: 900 !important;
          letter-spacing: 0.06em !important;
          text-transform: uppercase !important;
        }

        @media (max-width: 768px) {
          .rd-testimonials-section {
            padding: 52.5px 16.5px 15px !important;
          }

          .rd-contact-section {
            padding-top: 40px !important;
          }

          .rd-testimonials-section .rd-testimonial-card {
            padding: 25.5px 21px !important;
            margin-bottom: 21px !important;
          }

          .rd-testimonials-section .rd-testimonials-intro {
            font-size: 15px !important;
            margin-bottom: 27px !important;
          }

          .rd-testimonials-section .rd-quote-mark {
            font-size: 54px !important;
          }
        }
        ` }} />

          {/* CONTACT */}
          {/* <section className="rd-contact">
          <div className="rd-container rd-contact-box">
            <div>
              <h2>Contact Us</h2>
              <h3>Need Staff?</h3>
              <p>Whether you need temporary, contract or permanent personnel, our team is here to help.</p>
            </div>

            <div className="rd-contact-details">
              <a href="tel:01324613198">01324 613198</a>
              <a href="https://wa.me/447590882626">WhatsApp: 07590 882626</a>
              <a href="mailto:sales@rd1.co.uk">sales@rd1.co.uk</a>
            </div>

            <div className="rd-contact-buttons">
              <a href="/hire-now" className="rd-btn rd-btn-gold">Hire Now</a>
              <a href="/place-enquiry" className="rd-btn rd-btn-gold">PLACE ENQUIRY</a>
            </div>
          </div>
        </section> */}

          <style dangerouslySetInnerHTML={{
            __html: `
        /* Layout tidy-up: consistent headings, equal boxes, symmetrical rows */
        @media (min-width: 1024px) {
          .rd-hero h1.standard-h1, .rd-hero .standard-body-p { text-align: left !important; }
        }
        .rd-team-page .process h2,
        .rd-team-page .benefits h2,
        .rd-team-page .team-intro h2,
        .rd-testimonials-section .rd-testimonials-container h2 {
          font-size: clamp(28px, 3.4vw, 42px) !important;
          line-height: 1.2 !important;
          font-weight: 800 !important;
          text-transform: none !important;
          letter-spacing: -0.02em !important;
        }
        .rd-team-page .benefit-card {
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          justify-content: flex-start !important;
          text-align: center !important;
          height: 100% !important;
          min-height: 0 !important;
          padding: 32px 24px !important;
        }
        .rd-team-page .benefit-card h3 {
          font-size: 20px !important;
          line-height: 1.25 !important;
          font-weight: 800 !important;
          white-space: nowrap;
          margin: 0 0 14px !important;
          min-height: 0 !important;
        }
        .rd-team-page .benefit-card p { font-size: 16px !important; line-height: 1.6 !important; }
        .rd-team-page .process-flow div { font-size: 16px !important; line-height: 1.35 !important; }
        @media (min-width: 1101px) {
          .rd-team-page .team {
            max-width: 1180px;
            margin: 0 auto;
            padding: 65px 0 !important;
            align-items: stretch !important;
          }
          .rd-team-page .team-intro { align-self: center; }
        }
        .rd-team-page .team-card { height: 100% !important; align-items: stretch !important; }
        .rd-team-page .team-card img { height: 100% !important; min-height: 300px !important; }
        .rd-team-page .team-card > div { display: flex; flex-direction: column; justify-content: flex-start; }
        @media (min-width: 1101px) { .rd-team-page .team-intro { text-align: left; } }
        .rd-team-page .team-card h3 { font-size: 26px !important; line-height: 1.2 !important; }
        .rd-team-page .team-card span { font-size: 16px !important; }
        .rd-testimonials-section .rd-testimonials-container { max-width: 1180px !important; }
        .rd-testimonial-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
          align-items: stretch;
        }
        .rd-testimonials-section .rd-testimonial-card {
          display: flex !important;
          flex-direction: column !important;
          height: 100% !important;
          margin: 0 !important;
          padding: 32px 28px !important;
        }
        .rd-testimonials-section .rd-testimonial-card p.standard-body-p {
          font-size: 17px !important;
          line-height: 1.6 !important;
          font-style: italic;
          flex: 1 1 auto;
        }
        .rd-testimonials-section .rd-testimonial-card p.rd-testimonial-name {
          font-size: 17px !important;
          font-weight: 700 !important;
          font-style: normal;
          color: #111111 !important;
          margin: 0 !important;
          line-height: 1.4 !important;
        }
        .rd-testimonials-section .rd-testimonial-card p.rd-testimonial-role {
          font-size: 15px !important;
          font-style: normal !important;
          color: #646464 !important;
          margin: 2px 0 0 !important;
          line-height: 1.4 !important;
        }
        @media (max-width: 900px) {
          .rd-testimonial-grid { grid-template-columns: 1fr; }
        }
        ` }} />
        </main>

        {/* Previous all sections from components folder */}
        {/* <HeroSection /> */}
        {/* <TrustTechSection /> */}
        {/* <HowWeDeliverSection /> */}
        {/* <AIFlowSection /> */}
        {/* <AIProductsSection /> */}
        {/* <EliteAISection /> */}
        {/* <HowItWorksSection /> */}
        {/* <GeneralSection /> */}
        {/* <SectorsSection /> */}
        {/* <TrustedBySection /> */}
        <ContactSection />

        {seoSection}
        <Footer />
        <FloatingElements />

      </div>
      <style dangerouslySetInnerHTML={{
        __html: `

      .ai-speed-section{
          background:#ffffff;
          padding:90px 50px;
          font-family:Arial,sans-serif;
          color:#1b1b1b;
      }

      .hero-grid{
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:70px;
          align-items:center;
      }

      .hero-content h1{
          font-size:82px;
          line-height:0.95;
          margin-bottom:35px;
          font-weight:800;
      }

      .navy{
          color:#1b1b1b;
      }

      .gold{
          color:#0A7CFF;
      }

      .hero-points{
          list-style:none;
          padding:0;
          margin-bottom:30px;
      }

      .hero-points li{
          font-size:26px;
          margin-bottom:18px;
          font-weight:600;
      }

      .hero-points li::before{
          content:"✓";
          color:#0A7CFF;
          margin-right:12px;
      }

      .hero-text{
          font-size:23px;
          line-height:1.7;
          max-width:700px;
          margin-bottom:40px;
      }

      .hero-buttons{
          display:flex;
          gap:20px;
          flex-wrap:wrap;
      }

      .btn-gold{
          background:#0A7CFF;
          color:#ffffff;
          padding:20px 42px;
          border-radius:10px;
          text-decoration:none;
          font-size:18px;
          font-weight:700;
      }

      .btn-outline{
          border:2px solid #0A7CFF;
          color:#1b1b1b;
          padding:20px 42px;
          border-radius:10px;
          text-decoration:none;
          font-size:18px;
          font-weight:700;
      }

      .hero-image{
          position:relative;
          overflow:hidden;
          border-radius:28px;
      }

      .hero-image img{
          width:100%;
          height:100%;
          // min-height:720px;
          object-fit:cover;
          display:block;
      }

      // .hero-image::after{
      //     content:"";
      //     position:absolute;
      //     inset:0;
      //     background:linear-gradient(
      //         90deg,
      //         rgba(255,255,255,0.75) 0%,
      //         rgba(27, 27, 27,0.05) 35%,
      //         rgba(0,0,0,0.55) 100%
      //     );
      // }

      .hero-overlay{
          position:absolute;
          bottom:45px;
          left:45px;
          z-index:2;
          color:#ffffff;
          border-left:3px solid #0A7CFF;
          padding-left:16px;
      }

      .hero-overlay h3{
          font-size:38px;
          margin:0 0 8px;
      }

      .hero-overlay span{
          color:#0A7CFF;
          font-size:20px;
          font-weight:700;
      }

      .trust-bar{
          margin-top:70px;
          display:grid;
          grid-template-columns:repeat(4,1fr);
          gap:20px;
      }

      .trust-item{
          background:#ffffff;
          border:1px solid #ececec;
          border-radius:16px;
          padding:28px;
          text-align:center;
          font-size:18px;
          font-weight:700;
          box-shadow:0 8px 30px rgba(0,0,0,0.04);
      }

      .flow-section{
          margin-top:100px;
      }

      .flow-section h2,
      .sector-section h2{
          text-align:center;
          font-size:54px;
          margin-bottom:55px;
          color:#1b1b1b;
      }

      .flow-grid{
          display:grid;
          grid-template-columns:repeat(5,1fr);
          gap:25px;
      }

      .flow-card{
          background:#ffffff;
          border:1px solid #ececec;
          border-radius:20px;
          padding:45px 30px;
          text-align:center;
          box-shadow:0 8px 30px rgba(0,0,0,0.04);
      }

      .flow-card span{
          color:#0A7CFF;
          font-size:44px;
          font-weight:800;
      }

      .flow-card h3{
          font-size:24px;
          margin:22px 0 18px;
          line-height:1.3;
      }

      .flow-card p{
          font-size:18px;
          line-height:1.7;
      }

      .consultant-section{
          margin-top:110px;
          background:#fafafa;
          border-radius:28px;
          padding:50px;
          display:grid;
          grid-template-columns:1fr 1fr 1fr;
          gap:30px;
          align-items:stretch;
      }

      .consultant-left{
          display:flex;
          flex-direction:column;
          justify-content:center;
      }

      .consultant-left h2{
          font-size:62px;
          line-height:1.05;
          margin-bottom:30px;
      }

      .consultant-left p{
          font-size:24px;
          line-height:1.7;
      }

      .consultant-card{
          background:#ffffff;
          border-radius:20px;
          overflow:hidden;
          box-shadow:0 10px 35px rgba(0,0,0,0.06);
          display:flex;
          flex-direction:column;
          height:100%;
      }

      .consultant-card img{
          width:100%;
          height:420px;
          object-fit:fixed;
      }

      .consultant-info{
          padding:30px;
          display:flex;
          flex-direction:column;
          flex-grow:1;
      }

      .consultant-info h3{
          font-size:34px;
          margin-bottom:8px;
      }

      .consultant-info span{
          color:#0A7CFF;
          font-size:22px;
          font-weight:700;
      }

      .consultant-info p{
          margin-top:20px;
          font-size:18px;
          line-height:1.7;
          flex-grow:1;
      }

      .sector-section{
          margin-top:110px;
      }

      .sector-grid{
          display:grid;
          grid-template-columns:repeat(4,1fr);
          gap:22px;
      }

      .sector-card{
          position:relative;
          overflow:hidden;
          border-radius:18px;
      }

      .sector-card img{
          width:100%;
          height:230px;
          object-fit:cover;
          display:block;
      }

      .sector-card::after{
          content:"";
          position:absolute;
          inset:0;
          background:linear-gradient(
              180deg,
              rgba(27, 27, 27,0.05) 0%,
              rgba(0,0,0,0.78) 100%
          );
      }

      .sector-card span{
          position:absolute;
          bottom:20px;
          left:20px;
          z-index:2;
          color:#ffffff;
          font-size:28px;
          font-weight:700;
      }

      @media(max-width:1200px){

          .flow-grid{
              grid-template-columns:repeat(2,1fr);
          }

          .sector-grid{
              grid-template-columns:repeat(2,1fr);
          }

          .consultant-section{
              grid-template-columns:1fr;
          }

      }

      @media(max-width:900px){

          .hero-grid{
              grid-template-columns:1fr;
          }

          .trust-bar{
              grid-template-columns:1fr;
          }

          .flow-grid{
              grid-template-columns:1fr;
          }

          .sector-grid{
              grid-template-columns:1fr;
          }

          .hero-content h1{
              font-size:54px;
          }

          .flow-section h2,
          .sector-section h2{
              font-size:38px;
          }

          .consultant-left h2{
              font-size:42px;
          }

      }

      ` }} />
    </>

  );
};

export default Index;
