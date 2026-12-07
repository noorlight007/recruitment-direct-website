"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingElements from "@/components/FloatingElements";
import PremiumSplitSection from "@/components/premium";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

function Hero() {
  return (
    <section className="relative pt-10 pb-20 md:pt-40 md:pb-24 bg-background overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-[0.04]"
        style={{
          background:
            "radial-gradient(circle, hsl(var(--primary)), transparent)",
        }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        <motion.div {...fadeUp} className="max-w-4xl mx-auto">
          <h1 className="font-sans font-semibold tracking-[-0.3px] text-foreground leading-[1.2] mb-3">
            Hire Now
          </h1>

          <p className="text-xl md:text-2xl text-primary font-semibold mb-6">
            Submit Staffing Requirements 24/7
          </p>

          <p className="text-[15px] md:text-base text-foreground/70 leading-7 mb-4 max-w-3xl mx-auto">
            Hire Now is our online staffing request service, available 24 hours a day.
          </p>

          <p className="text-[15px] md:text-base text-foreground/70 leading-7 mb-4 max-w-3xl mx-auto">
            Existing clients can order staff online at any time, and new clients can send us a requirement and request a quote in the same place.
          </p>

          <p className="text-[15px] md:text-base text-foreground/70 leading-7 mb-8 max-w-3xl mx-auto">
            As soon as a request arrives, we start searching for suitable applicants so your consultant is ready to help.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md mx-auto">
            <a
              href="/hire-now-form?type=order"
              className="btn-ai-cta"
            >
              Order Staff (Existing Clients)
            </a>

            <a
              href="/hire-now-form?type=quote"
              data-employer-contact="web"
              className="btn-ai-cta"
            >
              Request a Staffing Quote
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SectionBlock({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="py-10 md:py-12 bg-background border-t border-primary/5">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div {...fadeUp} className="max-w-4xl mx-auto">
          <h2 className="text-[24px] font-semibold text-foreground mb-4 text-center">
            {title}
          </h2>
          <div className="space-y-3 text-[15px] md:text-base text-foreground/70 leading-7 max-w-3xl mx-auto text-center">
            {children}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProcessFlow({ items }: { items: string[] }) {
  return (
    <ul className="space-y-4 mt-6 max-w-xl mx-auto text-left">
      {items.map((item, index) => (
        <li
          key={index}
          className="flex items-start gap-4 text-foreground/80 text-base"
        >
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
            {index + 1}
          </div>
          <span className="pt-1">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ListBlock({ items }: { items: string[] }) {
  return (
    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4 max-w-2xl mx-auto text-left pl-4">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-3 text-foreground/70"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function FinalCTA() {
  return (
    <section id="ai-hire-cta" className="py-16 md:py-20 bg-background border-t border-primary/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.h2
          {...fadeUp}
          className="font-sans font-semibold tracking-[-0.3px] text-white leading-[1.2] mb-4"
        >
          Start the Process
        </motion.h2>

        <motion.p
          {...fadeUp}
          transition={{ delay: 0.1 }}
          className="text-[15px] md:text-base text-foreground/70 leading-7 max-w-2xl mx-auto mb-8"
        >
          Use Hire Now to submit your staffing requirement 24/7. Existing clients can order staff online. New clients can request a quote and our consultant team will confirm prices, terms, account setup and next steps.
        </motion.p>

        <motion.div
          {...fadeUp}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md mx-auto"
        >
          <a
            href="/hire-now-form?type=order"
            className="btn-ai-cta"
          >
            Order Staff (Existing Clients)
          </a>
          <a
            href="/hire-now-form?type=quote"
            data-employer-contact="web"
            className="btn-ai-cta"
          >
            Request a Staffing Quote
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default function AIHireNowPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        <Hero />

        <SectionBlock title="What Happens Inside Hire Now">
          <p className="max-w-3xl mx-auto mb-6 text-center">
            When a client opens Hire Now, they choose the correct route:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-3xl mx-auto">
            <div className="p-6 rounded-xl border border-primary/10 bg-primary/5">
              <h3 className="text-lg font-bold text-white mb-2">Existing Client – Order Now</h3>
              <p className="text-sm text-foreground/70 leading-relaxed">
                Already work with us? Order staff online with the role, location, start date, shift pattern, number of workers, pay rate and any tickets, licences or experience required.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-primary/10 bg-primary/5">
              <h3 className="text-lg font-bold text-white mb-2">New Client – Quote Request</h3>
              <p className="text-sm text-foreground/70 leading-relaxed">
                New to Recruitment Direct? Send us your staffing brief and we will call you to confirm rates, terms and account set-up before any work begins.
              </p>
            </div>
          </div>
        </SectionBlock>

        <SectionBlock title="How the Workflow Works">
          <ProcessFlow
            items={[
              "You submit an order or quote request",
              "Your requirement is logged with our team",
              "We search our applicant database",
              "Your consultant reviews the requirement",
              "Suitable applicants are contacted and checked",
              "Applicants are put forward or the role is advertised",
              "The placement is confirmed with you",
            ]}
          />
        </SectionBlock>

        <SectionBlock title="Applicant Matching">
          <p className="max-w-3xl mx-auto">
            We compare your requirement against the applicants on our database.
          </p>
          <p className="max-w-3xl mx-auto mt-2 font-medium">
            We look at:
          </p>
          <ListBlock
            items={[
              "Skills",
              "Experience",
              "Location",
              "Availability",
              "Tickets",
              "Licences",
              "Qualifications",
              "Previous role suitability",
            ]}
          />
          <p className="max-w-3xl mx-auto mt-4">
            This means your consultant has suitable people in mind from the start.
          </p>
        </SectionBlock>

        <SectionBlock title="Consultant Verified">
          <p className="max-w-3xl mx-auto">
            Hire Now makes ordering quicker, but every placement is still handled by a consultant.
          </p>
          <p className="max-w-3xl mx-auto">
            Your consultant reviews the requirement, checks each applicant and decides who is put forward.
          </p>
          <p className="max-w-3xl mx-auto">
            Our consultants confirm prices, terms and account setup with new clients before work begins.
          </p>
        </SectionBlock>

        <SectionBlock title="Temporary, Contract and Permanent Staffing">
          <p className="max-w-3xl mx-auto">
            Hire Now supports temporary, contract and permanent staffing requirements.
          </p>
          <p className="max-w-3xl mx-auto">
            Use Hire Now to book urgent shift cover, build project teams, arrange ongoing labour supply or fill permanent vacancies.
          </p>
          <p className="max-w-3xl mx-auto">
            Because your request reaches our team straight away, we can respond faster and have suitable applicants ready sooner.
          </p>
        </SectionBlock>

        <PremiumSplitSection
          title="Why Hire Now Works"
          subtitle="A quicker, clearer way to get the staff you need."
          items={[
            {
              title: "Order at Any Time",
              description: "Send us a requirement day or night, including weekends and outside office hours.",
            },
            {
              title: "Quotes for New Clients",
              description: "New clients can request rates for a role in a few minutes.",
            },
            {
              title: "Faster Shortlists",
              description: "We start searching for suitable applicants as soon as your request arrives.",
            },
            {
              title: "Clear Role Details",
              description: "The form asks for the skills, licences and start details we need, so nothing is missed.",
            },
            {
              title: "Consultant Checked",
              description: "A consultant reviews every applicant before they are put forward.",
            },
            {
              title: "Quicker Applicant Contact",
              description: "Suitable applicants are contacted promptly to confirm availability.",
            },
            {
              title: "Advertising When Needed",
              description: "If we need more applicants, we advertise the role without delay.",
            },
            {
              title: "Kept Up to Date",
              description: "Your consultant keeps you informed from the first request to the placement.",
            },
          ]}
        />

        <FinalCTA />
      </main>

      <Footer />
      <FloatingElements />
    </div>
  );
}