"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle,
  Zap,
  ArrowRight,
  ClipboardList,
  Search,
  UserCheck,
  Check,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingElements from "@/components/FloatingElements";

export default function OurProcessPage() {
  return (
    <div className="min-h-screen our-process-page">
      <style jsx global>{`
        .our-process-page {
          background-color: #ffffff !important;
          background-image: none !important;
          font-family: var(--font-inter), var(--font-poppins), sans-serif;
        }
        
        .our-process-page-content h1,
        .our-process-page-content h2,
        .our-process-page-content h3,
        .our-process-page-content h4,
        .our-process-page-content p,
        .our-process-page-content li,
        .our-process-page-content span,
        .our-process-page-content div.step-num {
          color: #121212 !important;
        }

        .our-process-page-content .text-muted-dark {
          color: #585858 !important;
        }

        .our-process-page-content .btn-gold {
          color: #161616 !important;
          background: linear-gradient(135deg, #0A7CFF 0%, #0B63CE 100%) !important;
          border: 2px solid #3EB489 !important;
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.7),
            inset 0 -2px 0 rgba(5, 40, 90, 0.35),
            0 8px 18px rgba(10, 124, 255, 0.25) !important;
          transition: all 0.25s ease !important;
          font-weight: 800 !important;
          font-size: 16px !important;
          height: 56px !important;
          line-height: 56px !important;
          padding: 0 36px !important;
          border-radius: 8px !important;
          text-transform: uppercase !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          cursor: pointer !important;
          text-decoration: none !important;
          letter-spacing: 0.5px !important;
          gap: 8px !important;
        }

        .our-process-page-content .btn-gold span {
          color: #161616 !important;
        }

        .our-process-page-content .btn-gold:hover {
          filter: brightness(1.15) !important;
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.8),
            inset 0 -2px 0 rgba(5, 40, 90, 0.4),
            0 10px 22px rgba(10, 124, 255, 0.38) !important;
          transform: translateY(-2px) !important;
        }

        .our-process-page-content .btn-gold:active {
          transform: scale(0.98) !important;
        }

        .our-process-page-content .btn-outline-dark {
          color: #121212 !important;
          background: transparent !important;
          border: 2px solid #121212 !important;
          transition: all 0.25s ease !important;
          font-weight: 800 !important;
          font-size: 16px !important;
          height: 56px !important;
          line-height: 56px !important;
          padding: 0 36px !important;
          border-radius: 8px !important;
          text-transform: uppercase !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          cursor: pointer !important;
          text-decoration: none !important;
          letter-spacing: 0.5px !important;
          gap: 8px !important;
        }

        .our-process-page-content .btn-outline-dark span {
          color: #121212 !important;
        }

        .our-process-page-content .btn-outline-dark:hover {
          background-color: #121212 !important;
          transform: translateY(-2px) !important;
        }

        .our-process-page-content .btn-outline-dark:hover span {
          color: #ffffff !important;
        }

        .our-process-page-content .bg-gold-light {
          background: linear-gradient(135deg, rgba(62, 180, 137, 0.08) 0%, rgba(10, 124, 255, 0.04) 100%);
          border: 1px solid rgba(10, 124, 255, 0.15);
        }

        .our-process-page-content .bg-gray-soft {
          background-color: #fafafa;
          border: 1px solid #e9e9e9;
        }
        
        .our-process-page-content .step-num {
          font-family: var(--font-poppins), sans-serif;
          font-weight: 800;
          color: #0B63CE !important;
          background-color: rgba(10, 124, 255, 0.1);
          border: 1px solid rgba(10, 124, 255, 0.2);
        }
      `}</style>

      <Navbar />

      <div className="our-process-page-content">
        {/* Hero Header */}
        <header className="pt-32 pb-16 border-b border-gray-100 bg-[#ffffff]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight mb-6 leading-none">
                Our Process
              </h1>
              <p className="text-xl md:text-2xl text-muted-dark max-w-3xl mx-auto leading-relaxed font-normal">
                Recruitment Direct UK Ltd has built a recruitment process designed around speed, compliance and clear communication.
              </p>
              <div className="mt-4 text-base text-muted-dark max-w-3xl mx-auto leading-relaxed">
                Whether you are a new client, an existing client or an applicant, an experienced consultant looks after you from the first call to the end of the assignment.
              </div>
            </motion.div>
          </div>
        </header>

        {/* Workflow 1: New Client */}
        <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-10 pb-4 border-b border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-zinc-100 flex items-center justify-center flex-shrink-0">
                <ClipboardList className="w-5 h-5 text-zinc-900" />
              </div>
              <h2 className="text-3xl font-extrabold font-heading">
                New Client Order and Onboarding Workflow
              </h2>
            </div>

            <div className="space-y-12 relative before:absolute before:left-6 before:top-4 before:bottom-4 before:w-0.5 before:bg-gray-100">
              {[
                {
                  title: "1. You Send Us Your Requirement",
                  desc: "Call us or use Hire Now at any time to tell us what staff you need, where and when they are needed, the shift pattern, pay rate and any tickets, licences or experience required."
                },
                {
                  title: "2. We Search Our Applicant Database",
                  desc: "We check our database for people with the right skills, experience and availability near your site, so we have suitable applicants in mind before we call you."
                },
                {
                  title: "3. Consultant Reviews the Requirement",
                  desc: "Your consultant reviews the role details and the applicants identified, so they can talk you through realistic options from the first conversation."
                },
                {
                  title: "4. Consultant Confirms Prices, Terms and Next Steps",
                  desc: "The consultant contacts the new client to confirm the staffing requirement, charge rates, pay rates, service terms, timescales and any role-specific details. This ensures the client understands the prices and process before recruitment activity or any placement is confirmed."
                },
                {
                  title: "5. Terms of Business and Account Setup",
                  desc: "For new clients, Recruitment Direct UK Ltd issues the relevant Terms of Business and completes the account opening process. This includes company details, invoicing information, payment terms and any required account checks."
                },
                {
                  title: "6. Recruitment Activity Proceeds",
                  desc: "Once prices, terms and account setup are confirmed, the consultant proceeds with recruitment activity. This includes contacting suitable applicants, advertising where required, completing compliance checks and preparing applicants for submission."
                },
                {
                  title: "7. Submission or Placement",
                  desc: "Suitable applicants are reviewed by the consultant before being submitted to the client or confirmed for placement. Consultants remain in control of final suitability checks, compliance and client submission."
                }
              ].map((step, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex gap-6 relative"
                >
                  <div className="w-12 h-12 rounded-full step-num flex items-center justify-center flex-shrink-0 z-10 text-lg">
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 font-heading">{step.title}</h3>
                    <p className="text-base text-muted-dark leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Workflow 2: Existing Client */}
        <section className="py-20 bg-gray-50 border-y border-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-10 pb-4 border-b border-gray-200">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
              </div>
              <h2 className="text-3xl font-extrabold font-heading">
                Existing Client Staffing Workflow
              </h2>
            </div>

            <div className="space-y-12 relative before:absolute before:left-6 before:top-4 before:bottom-4 before:w-0.5 before:bg-gray-200">
              {[
                {
                  title: "1. You Place a Staff Order",
                  desc: "Existing clients can place an order online through Hire Now at any time, with the role, location, start date, shift pattern, pay rate and any tickets, licences or experience required."
                },
                {
                  title: "2. We Search Our Applicant Database",
                  desc: "We check our database straight away for people with the right skills, experience and availability for your order."
                },
                {
                  title: "3. Consultant Reviews the Order",
                  desc: "Your consultant reviews the order and the applicants identified, and prioritises the strongest matches."
                },
                {
                  title: "4. Applicant Contact and Screening",
                  desc: "We contact suitable applicants by phone, WhatsApp or SMS to confirm availability, ask role-specific questions and request any documents needed."
                },
                {
                  title: "5. Compliance and Documentation",
                  desc: "Before submission or placement, RDUK checks the required applicant documentation. This includes right-to-work evidence, ID, licences, tickets, qualifications, references, assignment details and any role-specific compliance requirements."
                },
                {
                  title: "6. Submission, Advert Placement or Further Search",
                  desc: "If suitable applicants are available, the consultant submits them to the client for review. If more applicants are needed, we advertise the role and keep searching until the requirement is filled."
                },
                {
                  title: "7. Placement Confirmation",
                  desc: "Once the client confirms the worker or applicant, RDUK confirms the assignment details. This includes start date, shift pattern, location, pay and charge details, reporting instructions and any client-specific requirements."
                },
                {
                  title: "8. Ongoing Support",
                  desc: "RDUK continues to support the client and applicant during the assignment. This includes timesheet support, document updates, shift changes, attendance queries, payroll information and general communication with the consultant team."
                }
              ].map((step, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex gap-6 relative"
                >
                  <div className="w-12 h-12 rounded-full step-num flex items-center justify-center flex-shrink-0 z-10 text-lg">
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 font-heading">{step.title}</h3>
                    <p className="text-base text-muted-dark leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Workflow 3: Applicant Process */}
        <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-10 pb-4 border-b border-gray-100">
              <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center flex-shrink-0">
                <UserCheck className="w-5 h-5 text-orange-600" />
              </div>
              <h2 className="text-3xl font-extrabold font-heading">
                Applicant Process
              </h2>
            </div>

            <div className="space-y-12 relative before:absolute before:left-6 before:top-4 before:bottom-4 before:w-0.5 before:bg-gray-100">
              {[
                {
                  title: "1. Apply for a Role",
                  desc: "Applicants apply for available roles through our job adverts, website, job boards or direct communication with Recruitment Direct UK Ltd. Once an application is received, our team begins reviewing suitability for the role."
                },
                {
                  title: "2. We Contact You",
                  desc: "We aim to contact applicants quickly, including outside normal office hours, to discuss the role and next steps."
                },
                {
                  title: "3. Role-Specific Screening",
                  desc: "Applicants are asked role-specific questions linked to the vacancy. This includes experience, skills, tickets, licences, availability, location, transport, shift preference and any other key requirements for the role."
                },
                {
                  title: "4. Screening Outcome",
                  desc: "If your answers match the role, you move forward to consultant review. If something needs checking, we will ask you for more information. If the role is not a match, we will tell you and keep your details for future vacancies."
                },
                {
                  title: "5. Secure Document Upload",
                  desc: "Where required, suitable applicants receive a secure upload link to provide documents. This includes ID, right-to-work evidence, licences, tickets, qualifications, certificates or other documents needed for the role."
                },
                {
                  title: "6. Consultant Review",
                  desc: "A consultant reviews your information personally before you are put forward for any role."
                },
                {
                  title: "7. Client Submission or Placement",
                  desc: "If suitable, the applicant is submitted to the client or moved forward for placement. Applicants are given relevant information about the role, location, start date, shift pattern, pay rate and any assignment requirements before starting."
                },
                {
                  title: "8. Ongoing Communication",
                  desc: "RDUK continues to support applicants throughout the recruitment process and, where applicable, during their assignment. This includes updates, document queries, timesheet support, shift information and communication with the consultant team."
                }
              ].map((step, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex gap-6 relative"
                >
                  <div className="w-12 h-12 rounded-full step-num flex items-center justify-center flex-shrink-0 z-10 text-lg">
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 font-heading">{step.title}</h3>
                    <p className="text-base text-muted-dark leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Consultant-Led Recruitment Section */}
        <section className="py-20 bg-gold-light border-y border-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#3EB489]/20 border border-[#0A7CFF]/30 mb-6">
                <Zap className="w-4 h-4 text-[#0B63CE]" />
                <span className="text-sm font-bold uppercase tracking-wider text-[#555555]">Consultant Led</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-extrabold mb-6 font-heading">
                People First, Every Step of the Way
              </h2>
              
              <div className="space-y-6 text-base text-muted-dark max-w-3xl mx-auto leading-relaxed text-left md:text-center">
                <p>
                  Good systems help us respond quickly, but every decision about who is put forward is made by an experienced consultant.
                </p>
                <p>
                  Your consultant checks suitability, compliance and your site requirements before any applicant is submitted or placed.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Start the Process (Final CTA) */}
        <section className="py-24 bg-white text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-extrabold mb-6 font-heading">
                Start the Process
              </h2>
              
              <div className="space-y-4 text-base text-muted-dark max-w-2xl mx-auto leading-relaxed mb-10 text-left md:text-center">
                <p>
                  New clients can use Hire Now to place a staff order or submit a staffing enquiry 24/7. Our consultant team will contact you to confirm prices, terms, account setup and next steps before recruitment activity or placement is confirmed.
                </p>
                <p>
                  Existing clients can use Hire Now to order staff at any time, and we will start searching straight away.
                </p>
                <p>
                  Applicants can apply for live vacancies and complete the screening and document process when contacted by our team.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link href="/hire-now" className="btn-gold">
                  <span>Hire Now</span>
                  <ArrowRight className="w-4 h-4 text-[#161616]" />
                </Link>
                <Link href="/job-search" className="btn-outline-dark">
                  <span>Search Jobs</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>

      <Footer />
      <FloatingElements />
    </div>
  );
}
