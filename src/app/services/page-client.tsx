"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Clock,
  ShieldCheck,
  CheckCircle,
  FileText,
  UserCheck,
  Users,
  Search,
  Database,
  Briefcase,
  Zap,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingElements from "@/components/FloatingElements";

export default function ServicesPage() {
  return (
    <div className="min-h-screen services-page">
      <style jsx global>{`
        .services-page {
          background-color: #ffffff !important;
          background-image: none !important;
          font-family: var(--font-inter), var(--font-poppins), sans-serif;
        }
        
        .services-page-content h1,
        .services-page-content h2,
        .services-page-content h3,
        .services-page-content h4,
        .services-page-content p,
        .services-page-content li,
        .services-page-content span {
          color: #121212 !important;
        }

        .services-page-content .text-muted-dark {
          color: #585858 !important;
        }

        .services-page-content .btn-gold {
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

        .services-page-content .btn-gold span {
          color: #161616 !important;
        }

        .services-page-content .btn-gold:hover {
          filter: brightness(1.15) !important;
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.8),
            inset 0 -2px 0 rgba(5, 40, 90, 0.4),
            0 10px 22px rgba(10, 124, 255, 0.38) !important;
          transform: translateY(-2px) !important;
        }

        .services-page-content .btn-gold:active {
          transform: scale(0.98) !important;
        }

        .services-page-content .bg-gold-light {
          background: linear-gradient(135deg, rgba(62, 180, 137, 0.08) 0%, rgba(10, 124, 255, 0.04) 100%);
          border: 1px solid rgba(10, 124, 255, 0.15);
        }

        .services-page-content .bg-gray-soft {
          background-color: #fafafa;
          border: 1px solid #e9e9e9;
        }
      `}</style>

      <Navbar />

      <div className="services-page-content">

      {/* Hero Header */}
      <header className="pt-32 pb-16 border-b border-gray-100 bg-[#ffffff]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight mb-6 leading-none">
              Recruitment Services
            </h1>
            <p className="text-xl md:text-2xl text-muted-dark max-w-3xl mx-auto leading-relaxed font-normal">
              Recruitment Direct UK Ltd supplies temporary, contract and permanent staff to employers across the UK.
            </p>
            <div className="mt-4 text-base text-muted-dark max-w-3xl mx-auto leading-relaxed">
              Since 2006, we have helped employers cover shifts, staff contract assignments and fill permanent roles.
              We respond quickly, check qualifications and keep employers informed.
            </div>
          </motion.div>
        </div>
      </header>

      {/* Main Core Services Grid (Temporary, Contract, Permanent) */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Temporary Recruitment */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="bg-gray-soft rounded-2xl p-8 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-zinc-100 flex items-center justify-center mb-6">
                  <Clock className="w-6 h-6 text-zinc-900" />
                </div>
                <h3 className="text-2xl font-bold mb-4 font-heading">
                  Temporary Recruitment
                </h3>
                <p className="text-base text-muted-dark mb-6 leading-relaxed">
                  We supply temporary workers when employers need urgent cover, seasonal staff, project support or ongoing labour.
                  Our consultant team can manage the full process, including vacancy briefing, applicant attraction, screening, availability checks, compliance checks, placement details and ongoing support.
                </p>
                <div className="border-t border-gray-200 pt-6">
                  <h4 className="text-sm font-bold uppercase tracking-wider mb-4 text-muted-dark">
                    Typical Assignments
                  </h4>
                  <ul className="space-y-3">
                    {[
                      "Urgent shift cover",
                      "Holiday or sickness cover",
                      "Seasonal peaks",
                      "Site-based labour requirements",
                      "High-volume staffing",
                      "Ongoing temporary workforce support",
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm">
                        <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Contract Recruitment */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="bg-gray-soft rounded-2xl p-8 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center mb-6">
                  <FileText className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold mb-4 font-heading">
                  Contract Recruitment
                </h3>
                <p className="text-base text-muted-dark mb-6 leading-relaxed">
                  We supply contract staff on fixed terms, specialist assignments and projects.
                  This gives clients the flexibility to bring in skilled workers when required without committing to a permanent appointment.
                </p>
                <div className="border-t border-gray-200 pt-6">
                  <h4 className="text-sm font-bold uppercase tracking-wider mb-4 text-muted-dark">
                    Typical Assignments
                  </h4>
                  <ul className="space-y-3">
                    {[
                      "Fixed-term projects",
                      "Operational peaks",
                      "Specialist assignments",
                      "Public sector and framework-based supply",
                      "Planned workforce cover",
                      "Site or depot-based roles",
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm">
                        <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Permanent Recruitment */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
              className="bg-gray-soft rounded-2xl p-8 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center mb-6">
                  <Briefcase className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-2xl font-bold mb-4 font-heading">
                  Permanent Recruitment
                </h3>
                <p className="text-base text-muted-dark mb-6 leading-relaxed">
                  We help clients fill permanent roles across operations, technical teams, commercial teams and support functions.
                  Our consultants work with clients to understand the vacancy, advertise the role, screen applicants, shortlist suitable people and support the interview and offer process.
                </p>
                <div className="border-t border-gray-200 pt-6">
                  <h4 className="text-sm font-bold uppercase tracking-wider mb-4 text-muted-dark">
                    Typical Assignments
                  </h4>
                  <ul className="space-y-3">
                    {[
                      "Skilled hires",
                      "Management and supervisor roles",
                      "Office and support positions",
                      "Technical appointments",
                      "Replacement hiring",
                      "Business growth",
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm">
                        <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Hire Now Section */}
      <section className="py-20 bg-gold-light border-y border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#3EB489]/20 border border-[#0A7CFF]/30 mb-6">
              <Zap className="w-4 h-4 text-[#0B63CE]" />
              <span className="text-sm font-bold uppercase tracking-wider text-[#555555]">Hiring Support</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-6 font-heading">
              Hire Now — 24/7 Staff Orders and Enquiries
            </h2>
            
            <div className="space-y-4 text-base text-muted-dark max-w-3xl mx-auto leading-relaxed text-left md:text-center">
              <p>
                Hire Now lets you send us a staffing requirement at any time, day or night.
              </p>
              <p>
                Existing clients can place an order online with the job title, location, start date, shift pattern, pay rate and any tickets, licences or experience required.
              </p>
              <p>
                New clients can send an enquiry the same way. A consultant will then call to confirm the requirement, rates, terms and account set-up before any placement is made.
              </p>
            </div>

            <div className="mt-10">
              <Link href="/hire-now" className="btn-gold">
                <span>Hire Now</span>
                <span>→</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Applicant Screening & Matching */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Applicant Screening */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gray-soft p-8 rounded-2xl"
            >
              <div className="w-12 h-12 rounded-xl bg-zinc-100 flex items-center justify-center mb-6">
                <UserCheck className="w-6 h-6 text-zinc-900" />
              </div>
              <h3 className="text-2xl font-bold mb-4 font-heading">
                Applicant Screening
              </h3>
              <p className="text-base text-muted-dark mb-6 leading-relaxed">
                We contact applicants quickly, ask the questions that matter for the role and collect their documents securely.
                Your consultant reviews every applicant personally before anyone is put forward to you.
              </p>
              <div className="border-t border-gray-200 pt-6">
                <h4 className="text-sm font-bold uppercase tracking-wider mb-4 text-muted-dark">
                  Screening Can Include:
                </h4>
                <ul className="space-y-3">
                  {[
                    "Prompt contact after an application",
                    "Questions specific to the role",
                    "Right-to-work and identity checks",
                    "Ticket, licence and qualification checks",
                    "Secure document upload",
                    "Consultant review before submission",
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Applicant Matching */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gray-soft p-8 rounded-2xl"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center mb-6">
                <Search className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 font-heading">
                Applicant Matching
              </h3>
              <p className="text-base text-muted-dark mb-6 leading-relaxed">
                When your requirement arrives, we search our applicant database for people with the right skills, experience and availability near your site.
                This gives your consultant a head start on temporary, contract and permanent roles.
              </p>
              <div className="border-t border-gray-200 pt-6">
                <h4 className="text-sm font-bold uppercase tracking-wider mb-4 text-muted-dark">
                  Matching Takes into Account:
                </h4>
                <ul className="space-y-3">
                  {[
                    "The role and its requirements",
                    "Skills, tickets and licences",
                    "Relevant experience",
                    "Location and travel to site",
                    "Availability and start date",
                    "Urgent and short-notice requests",
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-muted-dark mt-4 italic">
                  A consultant makes every final decision on who is put forward.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Compliance & Timesheets */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Compliance and Documentation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
            >
              <div className="w-12 h-12 rounded-xl bg-zinc-100 flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6 text-zinc-900" />
              </div>
              <h3 className="text-2xl font-bold mb-4 font-heading">
                Compliance and Documentation
              </h3>
              <p className="text-base text-muted-dark mb-6 leading-relaxed">
                We help clients reduce recruitment risk by managing applicant checks and assignment documentation before placement.
                Depending on the role, this may include:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {[
                  "Right-to-work checks",
                  "Identity document collection",
                  "Licence checks",
                  "Qualification checks",
                  "References",
                  "Assignment details",
                  "Pay and working time information",
                  "Audit trail records",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-zinc-900 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm font-semibold text-muted-dark pt-4 border-t border-gray-100">
                We keep the process clear and accurate while meeting our obligations to clients and Applicants.
              </p>
            </motion.div>

            {/* Digital Timesheet Option */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
            >
              <div className="w-12 h-12 rounded-xl bg-[#0A7CFF]/10 flex items-center justify-center mb-6">
                <FileText className="w-6 h-6 text-[#0B63CE]" />
              </div>
              <h3 className="text-2xl font-bold mb-4 font-heading">
                Digital Timesheet Option
              </h3>
              <p className="text-base text-muted-dark mb-6 leading-relaxed">
                RDUK can support clients with a digital timesheet option, helping to reduce manual paperwork and improve payroll accuracy.
                Digital timesheets help workers submit hours and clients approve them, with a record our team can check.
              </p>
              <div className="border-t border-gray-100 pt-6">
                <h4 className="text-sm font-bold uppercase tracking-wider mb-4 text-muted-dark">
                  This Can Help With:
                </h4>
                <ul className="space-y-3">
                  {[
                    "Faster timesheet submission",
                    "Reduced paperwork",
                    "Improved accuracy",
                    "Easier approval tracking",
                    "Better visibility of hours worked",
                    "Reduced payroll queries",
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Submit a Staffing Requirement (Final CTA) */}
      <section className="py-24 bg-white text-center border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-extrabold mb-6 font-heading">
              Submit a Staffing Requirement
            </h2>
            <h3 className="text-xl font-bold text-muted-dark mb-6">
              Need Temporary, Contract or Permanent Staff?
            </h3>
            
            <p className="text-base text-muted-dark max-w-2xl mx-auto leading-relaxed mb-10">
              Send us your requirement through Hire Now at any time.
              Existing clients can place orders online. New clients can submit an enquiry and a consultant will contact you to confirm rates, terms and next steps.
            </p>

            <div>
              <Link href="/hire-now" className="btn-gold">
                <span>Hire Now</span>
                <span>→</span>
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
