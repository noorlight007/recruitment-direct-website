import type { Metadata } from "next";
import type { ReactNode } from "react";
import PolicyDocument from "@/components/PolicyDocument";
import Link from "next/link";

// DPIA approval date shown in section 6.
const DPIA_APPROVAL_DATE = "4 November 2026";

export const metadata: Metadata = {
  title: "Automated Decision-Making Policy | RDUK",
  description:
    "How Recruitment Direct UK uses screening tools responsibly, with hiring decisions made by people, in line with UK GDPR and ICO guidance.",
  alternates: {
    canonical: "https://rd1.co.uk/automated-decision-making-policy",
  },
  openGraph: {
    images: [{ url: "https://rd1.co.uk/images/og-image.png", width: 1200, height: 630, alt: "Recruitment Direct UK" }],
    title: "Automated Decision-Making Policy | RDUK",
    description:
      "How Recruitment Direct UK uses screening tools responsibly, with hiring decisions made by people, in line with UK GDPR and ICO guidance.",
    url: "https://rd1.co.uk/automated-decision-making-policy",
    type: "website",
    siteName: "Recruitment Direct UK Ltd",
  },
  twitter: {
    card: "summary_large_image",
    title: "Automated Decision-Making Policy | RDUK",
    description: "How Recruitment Direct UK uses screening tools responsibly, with hiring decisions made by people, in line with UK GDPR and ICO guidance.",
  },
};

const H2 = "text-xl md:text-2xl font-bold font-heading text-black mb-4";
const BODY = "space-y-4 text-base md:text-lg text-gray-800 leading-relaxed";
const LINK = "text-zinc-900 underline hover:text-zinc-800";

function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-3 mt-2 pl-2">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start gap-3 text-gray-800">
          <span className="w-1.5 h-1.5 bg-zinc-900 rounded-full flex-shrink-0 mt-2.5" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function AIAutomatedDecisionMakingPolicyPage() {
  return (
    <PolicyDocument
      title="Automated Decision-Making Policy"
      version="1.1"
      effectiveDate="4 November 2026"
      reviewDate="November 2027"
    >
      {/* 1. Purpose */}
      <section className="policy-section">
        <h2 className={H2}>1. Purpose</h2>
        <div className={BODY}>
          <p>
            This policy explains how Recruitment Direct UK Limited (&ldquo;RDUK&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) uses automated decision-support technology and automated tools in recruitment, and the safeguards in place for candidates. It is written in line with UK GDPR, the Data Protection Act 2018, the Equality Act 2010 and ICO guidance.
          </p>
        </div>
      </section>

      {/* 2. How we use automated tools */}
      <section className="policy-section">
        <h2 className={H2}>2. How We Use Automated Tools</h2>
        <div className={BODY}>
          <p>
            We use technology-assisted tools to support early-stage recruitment alongside our consultants&apos; judgement. These tools are used for:
          </p>
          <Bullets
            items={[
              "Automated telephone screening calls with applicants",
              "automated matching of candidates to vacancies in our applicant tracking system (ATS)",
              "WhatsApp, SMS and email messages requesting documents from pre-qualified applicants",
              "updating candidate records in our ATS",
            ]}
          />
          <p className="mt-4">
            Automated output informs, but does not replace, a consultant&apos;s judgement.
          </p>
        </div>
      </section>

      {/* 3. Automated telephone screening call */}
      <section className="policy-section">
        <h2 className={H2}>3. Automated Telephone Screening Call</h2>
        <div className={BODY}>
          <p>
            After applying, an applicant may receive an automated screening call. The call asks yes/no questions taken from the job advert, starting with right to work. Calls are not recorded and answers are saved to the candidate&apos;s ATS record.
          </p>
          <p>
            If an applicant answers &ldquo;no&rdquo; to a requirement of the role, the call ends and the outcome is marked Unsuccessful. A consultant checks every Unsuccessful outcome before the application is closed.
          </p>
          <p>
            Applicants who do not answer after three call attempts within 24 hours are marked &ldquo;Screening Call &ndash; No Reply&rdquo;. This records that the applicant was not contacted, not that they were unsuccessful, and they remain eligible for future vacancies.
          </p>
        </div>
      </section>

      {/* 4. Automated matching and document requests */}
      <section className="policy-section">
        <h2 className={H2}>4. Automated Matching and Document Requests</h2>
        <div className={BODY}>
          <p>
            Our ATS matches candidates&apos; skills, qualifications and availability to vacancies. A consultant reviews every candidate before anyone is submitted to a client.
          </p>
          <p>
            Pre-qualified applicants are asked by WhatsApp to reply with photos or files of their ID and qualifications, or are sent a secure SMS upload link. Applicants who do not reply are emailed the upload form. Documents are saved to the candidate&apos;s ATS record and checked by a consultant.
          </p>
        </div>
      </section>

      {/* 5. No solely automated decisions */}
      <section className="policy-section">
        <h2 className={H2}>5. No Solely Automated Decisions</h2>
        <div className={BODY}>
          <p>
            No candidate is rejected from, or offered, a role on the basis of Automated output alone. Every Unsuccessful screening outcome is checked by a consultant, and every candidate is reviewed by a consultant before submission to a client. Decisions with legal or similarly significant effects are made by a person.
          </p>
        </div>
      </section>

      {/* 6. Data Protection Impact Assessment */}
      <section className="policy-section">
        <h2 className={H2}>6. Data Protection Impact Assessment</h2>
        <div className={BODY}>
          <p>
            RDUK has completed a Data Protection Impact Assessment (DPIA) covering the Automated telephone screening call, automated matching in our ATS and WhatsApp/SMS document requests. It records the personal data processed, the lawful basis, the risks to candidates and the controls applied. It was approved by the Directors on {DPIA_APPROVAL_DATE} and is reviewed annually and before any change to these tools. A copy is available to clients and public sector buyers on request.
          </p>
        </div>
      </section>

      {/* 7. Automated screening provider and data */}
      <section className="policy-section">
        <h2 className={H2}>7. Automated Screening Provider and Data</h2>
        <div className={BODY}>
          <p>
            The Automated telephone screening call and messaging automation are provided by a specialist automated screening provider, acting as RDUK&apos;s data processor under a Data Processing Agreement. RDUK remains the data controller.
          </p>
          <Bullets
            items={[
              <>
                <strong className="font-semibold text-gray-900">Candidate information:</strong> accessed from our ATS only to carry out the screening. It is not copied, enriched or resold. Results are written back to the candidate&apos;s ATS record.
              </>,
              <>
                <strong className="font-semibold text-gray-900">Telephone responses:</strong> calls are processed in real time and are not recorded. No audio is stored. Transcripts are off by default and, where enabled, are deleted automatically within five days.
              </>,
              <>
                <strong className="font-semibold text-gray-900">Uploaded documents:</strong> documents sent by WhatsApp, SMS upload link or email form are saved directly to the candidate&apos;s ATS record.
              </>,
              <>
                <strong className="font-semibold text-gray-900">Protection:</strong> data is encrypted in transit and at rest, with role-based access, restricted administrative privileges, monitoring and audit logs. Any breach is notified to RDUK without undue delay.
              </>,
              <>
                <strong className="font-semibold text-gray-900">Model training:</strong> candidate information, call responses and uploaded documents are not used to train or fine-tune machine learning models.
              </>,
            ]}
          />
          <p className="mt-4">
            Personal data processed through automated tools is governed by RDUK&apos;s{" "}
            <Link href="/privacy-policy" className={LINK}>
              Privacy Policy
            </Link>
            ,{" "}
            <Link href="/candidate-privacy-notice" className={LINK}>
              Candidate Privacy Notice
            </Link>{" "}
            and{" "}
            <Link href="/data-retention-policy" className={LINK}>
              Data Retention &amp; Deletion Policy
            </Link>
            .
          </p>
        </div>
      </section>

      {/* 8. Fairness */}
      <section className="policy-section">
        <h2 className={H2}>8. Fairness</h2>
        <div className={BODY}>
          <p>
            Automated tools apply the same questions and criteria to every candidate for a role. We monitor outcomes for bias against protected characteristics under the Equality Act 2010, and will adjust or stop using any tool found to produce discriminatory outcomes.
          </p>
        </div>
      </section>

      {/* 9. Transparency and candidate rights */}
      <section className="policy-section">
        <h2 className={H2}>9. Transparency and Candidate Rights</h2>
        <div className={BODY}>
          <p>
            Applicants are told when automated tools are used in screening, how they are used and how to request a review. Applicants may:
          </p>
          <Bullets
            items={[
              "request a consultant call in place of automated screening",
              "ask for a human review of any screening outcome",
              "ask how automated tools were used in their application",
              "object to automated processing",
            ]}
          />
          <p className="mt-4">
            Requests:{" "}
            <a href="mailto:accounts@rd1.co.uk" className={LINK}>
              accounts@rd1.co.uk
            </a>{" "}
            or{" "}
            <a href="tel:+441324613198" className={LINK}>
              01324 613198
            </a>
            .
          </p>
        </div>
      </section>

      {/* 10. Responsibility and review */}
      <section className="policy-section">
        <h2 className={H2}>10. Responsibility and Review</h2>
        <div className={BODY}>
          <p>
            The Directors approve Automated tools before use, monitor them for fairness and accuracy, and review this policy annually or when tools or guidance change.
          </p>
        </div>
      </section>
    </PolicyDocument>
  );
}
