"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingElements from "@/components/FloatingElements";

const H2 = "text-xl md:text-2xl font-bold font-heading text-black mb-4";
const BODY = "space-y-4 text-base md:text-lg text-gray-800 leading-relaxed";
const LINK = "text-zinc-900 underline hover:text-zinc-800";

function Bullets({ items, columns = false }: { items: React.ReactNode[]; columns?: boolean }) {
  return (
    <ul className={columns ? "grid grid-cols-1 md:grid-cols-2 gap-3 mt-2 pl-2" : "space-y-3 mt-2 pl-2"}>
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start gap-3 text-gray-800">
          <span className="w-1.5 h-1.5 bg-zinc-900 rounded-full flex-shrink-0 mt-2.5" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function CandidatePrivacyNoticePage() {
  return (
    <div className="min-h-screen bg-white text-black flex flex-col font-sans">
      <FloatingElements />
      <Navbar />

      <main className="flex-grow pt-[20px] md:pt-[40px] pb-20 px-6 max-w-4xl mx-auto w-full cpn-container">
        {/* Page Title */}
        <h1 className="text-3xl md:text-5xl font-bold font-heading text-black mb-6 tracking-tight">
          Candidate Privacy Notice
        </h1>

        {/* Company Address Block */}
        <div className="text-sm text-gray-600 mb-8 border-l-4 border-zinc-900 pl-4 py-1 leading-relaxed">
          <p className="font-semibold text-gray-900">Recruitment Direct UK Limited</p>
          <p>Herkimer House</p>
          <p>Mill Road Industrial Estate</p>
          <p>Linlithgow</p>
          <p>EH49 7SF</p>
          <p>Scotland</p>
          <p>United Kingdom</p>
        </div>

        {/* Document Info Card */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mb-12 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
          <div>
            <span className="font-semibold text-gray-900 block">Document Owner:</span>
            Recruitment Direct UK Ltd
          </div>
          <div>
            <span className="font-semibold text-gray-900 block">Version:</span>
            1.1
          </div>
          <div>
            <span className="font-semibold text-gray-900 block">Effective Date:</span>
            4 November 2026
          </div>
          <div>
            <span className="font-semibold text-gray-900 block">Review Date:</span>
            4 November 2027
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-12">
          {/* 1. Introduction */}
          <section className="cpn-section">
            <h2 className={H2}>1. Introduction</h2>
            <div className={BODY}>
              <p>
                Recruitment Direct UK Limited (&ldquo;RDUK&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is committed to protecting the privacy, security and confidentiality of your personal information. This notice explains what we collect, how we use it and your rights. RDUK is the data controller for your information.
              </p>
              <p>
                Recruitment Direct UK Limited, Herkimer House, Mill Road Industrial Estate, Linlithgow, EH49 7SF.
              </p>
            </div>
          </section>

          {/* 2. Who this notice applies to */}
          <section className="cpn-section">
            <h2 className={H2}>2. Who this notice applies to</h2>
            <div className={BODY}>
              <Bullets
                items={[
                  "job applicants",
                  "temporary and contract workers",
                  "permanent placement applicants",
                  "former applicants whose records are kept for legal or business reasons",
                ]}
              />
            </div>
          </section>

          {/* 3. Information we collect */}
          <section className="cpn-section">
            <h2 className={H2}>3. Information we collect</h2>
            <div className={BODY}>
              <Bullets
                columns
                items={[
                  "identity and contact details",
                  "CV, employment history, skills and qualifications",
                  "right to work and identification documents",
                  "National Insurance number, payroll and bank details (for workers we pay)",
                  "references and interview notes",
                  "answers given during automated screening calls",
                  "documents you send by WhatsApp, SMS upload link or email",
                  "correspondence with us",
                ]}
              />
            </div>
          </section>

          {/* 4. How we use your information */}
          <section className="cpn-section">
            <h2 className={H2}>4. How we use your information</h2>
            <div className={BODY}>
              <Bullets
                items={[
                  "assessing your suitability for vacancies",
                  "matching you to suitable roles",
                  "contacting you about vacancies and assignments",
                  "verifying your identity, right to work, qualifications and certificates",
                  "paying you and meeting tax and legal obligations",
                  "meeting our obligations to clients and regulators",
                ]}
              />
            </div>
          </section>

          {/* 5. technology-assisted recruitment */}
          <section className="cpn-section">
            <h2 className={H2}>5. technology-assisted recruitment</h2>
            <div className={BODY}>
              <p>
                <strong className="font-semibold text-gray-900">Automated telephone screening:</strong> after you apply, you may receive an automated screening call. The call asks yes/no questions taken from the job advert, starting with right to work. Calls are not recorded, and your answers are saved to your candidate record. If an answer shows a requirement of the role is not met, a consultant checks the outcome before your application is closed. If we cannot reach you after three attempts within 24 hours, your record is marked &ldquo;Screening Call &ndash; No Reply&rdquo; and you remain eligible for future vacancies.
              </p>
              <p>
                <strong className="font-semibold text-gray-900">Automated matching:</strong> our applicant tracking system (ATS) matches your skills, qualifications and availability to vacancies. A consultant reviews every candidate before anyone is submitted to a client.
              </p>
              <p>
                <strong className="font-semibold text-gray-900">Document requests:</strong> if you pre-qualify, we will ask you by WhatsApp to reply with photos or files of your ID and qualifications, or send you a secure SMS upload link. If you do not reply, we will email you the upload form. Documents are saved to your candidate record.
              </p>
              <p>
                <strong className="font-semibold text-gray-900">Automated screening provider:</strong> the automated screening call and messaging are provided by a specialist automated screening provider acting as our data processor. Your data is not used to train machine learning models.
              </p>
              <p>
                <strong className="font-semibold text-gray-900">Your choices:</strong> you can request a consultant call in place of automated screening or ask a person to review any screening outcome, by emailing{" "}
                <a href="mailto:accounts@rd1.co.uk" className={LINK}>
                  accounts@rd1.co.uk
                </a>{" "}
                or calling{" "}
                <a href="tel:+441324613198" className={LINK}>
                  01324 613198
                </a>
                .
              </p>
              <p>
                A Data Protection Impact Assessment has been completed for these tools. More detail is in our{" "}
                <Link href="/ai-automated-decision-making-policy" className={LINK}>
                  Automated Decision-Making Policy
                </Link>{" "}
                and{" "}
                <Link href="/ai-screening-call-statement" className={LINK}>
                  Automated Screening Call Statement
                </Link>
                .
              </p>
            </div>
          </section>

          {/* 6. Lawful basis */}
          <section className="cpn-section">
            <h2 className={H2}>6. Lawful basis</h2>
            <div className={BODY}>
              <Bullets
                items={[
                  <>
                    <strong className="font-semibold text-gray-900">Legitimate interests:</strong> screening, matching and contacting you about vacancies
                  </>,
                  <>
                    <strong className="font-semibold text-gray-900">Contract:</strong> placing you in assignments and paying you
                  </>,
                  <>
                    <strong className="font-semibold text-gray-900">Legal obligation:</strong> right to work checks, tax, payroll and regulatory records
                  </>,
                  <>
                    <strong className="font-semibold text-gray-900">Consent:</strong> where we ask for it, which you may withdraw at any time
                  </>,
                ]}
              />
            </div>
          </section>

          {/* 7. Sharing your information */}
          <section className="cpn-section">
            <h2 className={H2}>7. Sharing your information</h2>
            <div className={BODY}>
              <p>We share information only where necessary and lawful, with:</p>
              <Bullets
                items={[
                  "clients, when we put you forward for a role",
                  "our technology providers, including our ATS and Automated screening provider, acting as data processors",
                  "HMRC, regulators and law enforcement where required by law",
                  "professional advisers",
                ]}
              />
              <p className="mt-4">
                Where a provider processes data outside the UK, we put appropriate safeguards in place.
              </p>
            </div>
          </section>

          {/* 8. Data security */}
          <section className="cpn-section">
            <h2 className={H2}>8. Data security</h2>
            <div className={BODY}>
              <p>
                We use technical and organisational measures to protect your information from unauthorised access, loss or misuse. RDUK holds Cyber Essentials certification.
              </p>
            </div>
          </section>

          {/* 9. Data retention */}
          <section className="cpn-section">
            <h2 className={H2}>9. Data retention</h2>
            <div className={BODY}>
              <p>
                We keep your information only as long as needed for recruitment, legal and business purposes, in line with our{" "}
                <Link href="/data-retention-policy" className={LINK}>
                  Data Retention &amp; Deletion Policy
                </Link>
                . It is then securely deleted or anonymised.
              </p>
            </div>
          </section>

          {/* 10. Your rights */}
          <section className="cpn-section">
            <h2 className={H2}>10. Your rights</h2>
            <div className={BODY}>
              <p>
                You have the right to access, correct, delete or restrict your information, to object to processing (including automated processing), to data portability, and to withdraw consent.
              </p>
              <p>Requests:</p>
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 pl-8 text-sm text-gray-800 space-y-1">
                <p>
                  Email:{" "}
                  <a href="mailto:accounts@rd1.co.uk" className="text-zinc-900 hover:underline">
                    accounts@rd1.co.uk
                  </a>
                </p>
                <p>
                  Telephone:{" "}
                  <a href="tel:+441324613198" className="text-zinc-900 hover:underline">
                    01324 613198
                  </a>
                </p>
              </div>
            </div>
          </section>

          {/* 11. Complaints */}
          <section className="cpn-section">
            <h2 className={H2}>11. Complaints</h2>
            <div className={BODY}>
              <p>
                Please contact us first. You may also complain to the Information Commissioner&apos;s Office (
                <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className={LINK}>
                  ico.org.uk
                </a>
                ).
              </p>
            </div>
          </section>

          {/* 12. Acknowledgement */}
          <section className="cpn-section">
            <h2 className={H2}>12. Acknowledgement</h2>
            <div className={BODY}>
              <p>
                By registering, applying or submitting information to RDUK, you confirm you have been given access to this notice.
              </p>
            </div>
          </section>

          {/* Director Approval Box */}
          <section className="bg-gray-50 border border-gray-200 rounded-xl p-8 mt-12 space-y-4">
            <h3 className="text-lg font-bold text-gray-900 border-b border-gray-200 pb-2">
              Director Approval
            </h3>
            <p className="text-base text-gray-800 leading-relaxed italic">
              I confirm that this Candidate Privacy Notice has been reviewed and approved on behalf of Recruitment Direct UK Limited.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-800 pt-2">
              <div>
                <span className="font-semibold text-gray-900 block">Name:</span>
                Steven Peddie
              </div>
              <div>
                <span className="font-semibold text-gray-900 block">Position:</span>
                Director
              </div>
              <div>
                <span className="font-semibold text-gray-900 block">Date:</span>
                4 November 2026
              </div>
              <div>
                <span className="font-semibold text-gray-900 block mb-1">Signature:</span>
                <div className="relative inline-block mt-6">
                  <img
                    src="/images/signature.png"
                    alt="Steven Peddie Signature"
                    className="absolute bottom-2 left-24 h-14 w-auto object-contain pointer-events-none"
                  />
                  <span className="text-gray-400 select-none">__________________________________________</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />

      {/* Local Styled-JSX style sheet to override global dark theme backgrounds/text colors if needed */}
      <style jsx global>{`
        body {
          background-color: #ffffff !important;
          background-image: none !important;
          color: #000000 !important;
        }

        .cpn-container h1,
        .cpn-container h2,
        .cpn-container h3,
        .cpn-container p,
        .cpn-container li,
        .cpn-container span {
          color: #000000 !important;
        }

        .cpn-container h1 {
          line-height: 1.25 !important;
        }

        .cpn-container h2 {
          line-height: 1.35 !important;
        }

        .cpn-section {
          border-bottom: 1px solid #e8e8e8;
          padding-bottom: 2rem;
        }

        .cpn-section:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }
      `}</style>
    </div>
  );
}
