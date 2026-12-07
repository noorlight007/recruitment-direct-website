"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Zap,
  ClipboardCheck,
  Layers,
  MapPin,
  ShieldCheck,
  Repeat,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingElements from "@/components/FloatingElements";

const reasons = [
  {
    icon: Zap,
    title: "Fast Response",
    description:
      "We act on staffing requests the same day and keep you updated, so shifts are covered and work keeps moving.",
  },
  {
    icon: ClipboardCheck,
    title: "Thorough Screening",
    description:
      "Every applicant is checked by a consultant for right to work, experience, tickets and references before we put them forward.",
  },
  {
    icon: Layers,
    title: "Multi-Sector Expertise",
    description:
      "We recruit for construction, engineering, facilities management, healthcare, education, hospitality, IT and office roles.",
  },
  {
    icon: MapPin,
    title: "Scotland and UK Coverage",
    description:
      "From our head office in Linlithgow we cover the Central Belt, the rest of Scotland and sites across the UK.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable People",
    description:
      "We supply experienced, dependable staff who match the role, which reduces turnover and the risk of a poor hire.",
  },
  {
    icon: Repeat,
    title: "Temporary, Contract and Permanent",
    description:
      "Short-term cover, project contracts or permanent appointments, all handled by the same experienced team.",
  },
];

const stats = [
  { value: "2006", label: "Established" },
  { value: "9+", label: "Sectors Covered" },
  { value: "UK", label: "Wide Coverage" },
  { value: "REC", label: "Corporate Member" },
];

export default function WhyChooseUsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <header className="pt-32 pb-20 relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-primary/10">
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute bottom-0 right-10 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="font-sans font-semibold tracking-[-0.3px] text-white leading-[1.2] mb-6"
          >
            Why Choose Our Recruitment Services
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="subtitle text-foreground/70 max-w-3xl mx-auto"
          >
            Experienced consultants, thorough checks and dependable staff for
            employers across Scotland and the UK since 2006.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-8"
          >
            {/* <a href="/contact" className="btn-ai-cta">
              Request Staff
            </a> */}
            <Link href="/find-staff" className="btn-ai-cta">
              Request Staff
            </Link>
          </motion.div>
        </div>
      </header>

      {/* Stats strip */}
      <section className="pb-5 pt-10 border-y border-primary/10 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-heading font-bold text-primary glow-text">
                {s.value}
              </div>
              <div className="text-sm text-foreground/60 mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Reasons grid */}
      <main className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-sans font-semibold tracking-[-0.3px] text-white leading-[1.2] mb-6">
              Six Reasons to Work With Us
            </h2>
            <p className="subtitle text-foreground/70 max-w-2xl mx-auto">
              Why employers across Scotland and the UK return to Recruitment
              Direct for their staffing.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reasons.map((reason, i) => {
              const Icon = reason.icon;

              return (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  whileHover={{ y: -6 }}
                  className="relative group p-7 rounded-2xl border transition-all duration-300 border-primary/10 bg-background h-full flex flex-col"
                  style={{ boxShadow: "0 2px 12px hsla(217, 90%, 46%, 0.06)" }}
                >

                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"
                    style={{
                      background: "var(--gradient-metallic)",
                      boxShadow: "var(--glow-blue)",
                    }}
                  >
                    <Icon className="w-7 h-7 text-primary-foreground" />
                  </div>

                  <h3 className="no-override font-sans font-semibold text-foreground text-xl leading-snug mb-3 group-hover:text-primary transition-colors">
                    {reason.title}
                  </h3>

                  <p className="text-sm text-foreground/70 leading-relaxed">
                    {reason.description}
                  </p>

                  
                </motion.div>
              );
            })}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 p-10 md:p-14 rounded-3xl text-center relative overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, hsl(var(--primary) / 0.12), hsl(var(--primary) / 0.2))",
              border: "1px solid hsl(var(--primary) / 0.25)",
            }}
          >
            <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
            <div className="relative">
              <h2 className="font-sans font-semibold tracking-[-0.3px] text-white leading-[1.2] mb-6">
                Ready to Discuss Your Staffing?
              </h2>
              <p className="text-foreground/70 mb-7 max-w-2xl mx-auto">
                Speak to our team about your staffing requirements — temporary,
                contract or permanent — across Scotland and the UK.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md mx-auto">
                <a href="/find-staff" className="btn-ai-cta">
                  Request Staff
                </a>
                <a href="tel:+441324613198" data-employer-contact="phone" className="btn-ai-cta">
                  Call 01324 613198
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
      <FloatingElements />
    </div>
  );
}