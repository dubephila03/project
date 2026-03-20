import { useState } from "react";
import { UserCheck, GraduationCap, Briefcase, ChevronDown, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import SubpageHero from "@/components/SubpageHero";
import SubpageInfoCards from "@/components/SubpageInfoCards";
import ContentBlock from "@/components/ContentBlock";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";
import caregiversHero from "@/assets/caregivers-hero.jpg";
import caregiverWriting from "@/assets/caregiver-writing.jpg";

const faqs = [
  {
    q: "What kind of ongoing training do your caregivers receive?",
    a: "Our caregivers participate in regular training that covers essential topics such as dementia care, mobility assistance, and communication skills. We also provide refresher courses to ensure they stay up-to-date with best practices and evolving care standards.",
  },
  {
    q: "Do you offer certifications or continuing education opportunities?",
    a: "Yes, we support our caregivers in pursuing professional growth through access to certification programs and continuing education courses. These opportunities help deepen their expertise and expand their ability to provide specialized care.",
  },
  {
    q: "How do you gather feedback from caregivers about their experience?",
    a: "We actively seek caregiver input through regular surveys, one-on-one check-ins, and anonymous feedback channels. This helps us improve our support systems and maintain a positive, responsive work environment.",
  },
];

const trainingPoints = [
  "Skill Tracking & Performance Insights: The platform tracks course completion and skill development, helping identify areas for growth.",
  "Access to Nearly 600 Courses: Caregivers can explore a wide range of specialized topics—from dementia care to behavioral health.",
  "Data-Informed Learning Paths: Training plans are shaped by performance data, allowing for personalized caregiver support.",
  "Commitment to Excellence in Care: With every course completed, caregivers strengthen their ability to deliver trusted, compassionate in-home care.",
];

const CaregiverSupport = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <SubpageHero
        title="Caregiver Support"
        subtitle="Learn how we stand behind our care team"
        image={caregiversHero}
        imageAlt="Three Homewatch CareGivers employees standing together"
      />
      <SubpageInfoCards
        cards={[
          { icon: UserCheck, title: "About Our Caregivers", desc: "Continually trained to offer high-quality service.", href: "/caregivers/about" },
          { icon: GraduationCap, title: "Caregiver Training", desc: "Continually trained to offer the highest level of service.", href: "/caregivers/training" },
          { icon: Briefcase, title: "Caregiver Jobs", desc: "See available positions near you!", href: "/careers" },
        ]}
      />

      {/* Our approach */}
      <ContentBlock
        title="Our approach to caregiver support"
        image={caregiverWriting}
        imageAlt="Woman writing a note at a table"
        imagePosition="left"
      >
        <p>
          The Homewatch CareGivers commitment focuses around continuous improvement to make each
          caregiver's learning journey more engaging and effective. Our goal is for our at-home
          caregivers to feel like part of your family; someone you can trust to keep your best
          interests top of mind.
        </p>
        <p>
          That's why we make supporting and nurturing caregivers' expertise, growth, and well-being
          a top priority. We work daily to ensure our caregivers have access to the best-in-class
          training available, through Homewatch CareGivers Academy.
        </p>
      </ContentBlock>

      {/* Best-in-class training */}
      <section className="py-24 bg-secondary/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
            >
              <h2 className="text-3xl md:text-4xl font-serif tracking-tight text-primary">
                Best-In-Class Training
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed font-body">
                Homewatch CareGivers Academy is a professionally developed platform designed to train
                employees, family members providing care, and the greater caregiver community. Its
                functionality provides evaluation components as well as robust reporting and data
                analysis capabilities.
              </p>
              <Link
                to="/caregivers/training"
                className="mt-6 inline-flex items-center bg-teal text-primary-foreground font-semibold text-sm px-6 py-3 rounded-lg hover:bg-teal-dark transition-colors"
              >
                Caregiver Training
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.2, 0, 0, 1] }}
            className="mt-16 max-w-3xl"
          >
            <h2 className="text-3xl md:text-4xl font-serif tracking-tight text-primary">
              Personalized Training Plans That Empower Every Caregiver
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed font-body">
              At Homewatch CareGivers, we believe that exceptional care starts with confident,
              well-prepared caregivers. Every caregiver completes a minimum of 12 hours of annual
              training through the Homewatch CareGivers Academy.
            </p>

            <h3 className="mt-10 text-xl font-serif text-primary">
              Smart Learning Paths & Continuous Skill Development
            </h3>
            <ul className="mt-6 space-y-4">
              {trainingPoints.map((point, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-teal shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span className="text-sm text-muted-foreground leading-relaxed font-body">
                    {point}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-serif tracking-tight text-primary mb-12">
            Common Questions About Caregiver Support
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="bg-card border border-border rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-sans font-semibold text-sm text-foreground pr-4">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-200 ${
                      openFaq === i ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed font-body">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Want To Meet Caregivers In Your Area?"
        subtitle="Find a local Homewatch CareGivers to get started."
        ctaLabel="Find Your Nearest Location"
        ctaHref="/locations"
      />
      <Footer />
    </div>
  );
};

export default CaregiverSupport;
