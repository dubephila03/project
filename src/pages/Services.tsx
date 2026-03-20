import { useState } from "react";
import { Heart, UserCheck, MapPin, ArrowRight, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import SubpageHero from "@/components/SubpageHero";
import SubpageInfoCards from "@/components/SubpageInfoCards";
import ContentBlock from "@/components/ContentBlock";
import CaregiversSection from "@/components/CaregiversSection";
import ReviewsSection from "@/components/ReviewsSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";
import servicesHero from "@/assets/services-hero.jpg";
import servicesContent from "@/assets/services-content.jpg";
import servicesList from "@/assets/services-list.jpg";

const serviceCategories = [
  {
    tab: "Essential Care",
    items: [
      { name: "Active Care", desc: "Virtual visits, appointment reminders and companionship via Homewatch Connect technology.", href: "/services/active-care" },
      { name: "Wellness Care", desc: "In-person companionship and assistance with chores, meals, medication reminders, and transportation.", href: "/services/wellness-care" },
      { name: "Personal Care", desc: "Regular assistance with dressing, mobility, and incontinence care in addition to companionship.", href: "/services/personal-care" },
      { name: "Care on Demand", desc: "Occasional help for emergencies or gaps in family visits.", href: "/services/care-on-demand" },
      { name: "Respite Care", desc: "Temporary short-term care of your loved one while you tend to your own well-being.", href: "/services/respite-care" },
      { name: "Childcare", desc: "Trained caregivers to help people of all ages, including children.", href: "/services/childcare" },
    ],
  },
  {
    tab: "Specialized Care",
    items: [
      { name: "Dementia & Alzheimer's Care", desc: "Specially trained memory care experts who develop unique plans of care.", href: "/services/dementia-care" },
      { name: "Chronic Condition Management", desc: "Support for diabetes, heart disease, ALS, Parkinson's, and more.", href: "/services/chronic-conditions" },
      { name: "End-of-Life / Hospice Care", desc: "Compassionate support during end-of-life transitions.", href: "/services/hospice-care" },
      { name: "Developmental Disabilities Care", desc: "Specialized care for individuals with developmental disabilities.", href: "/services/developmental-disabilities" },
      { name: "In-facility Care", desc: "Professional caregiving support within care facilities.", href: "/services/in-facility-care" },
    ],
  },
  {
    tab: "Recovery-Focused Care",
    items: [
      { name: "Post-hospitalization Care", desc: "Recovery support after surgery, injury, or illness.", href: "/services/post-hospital-care" },
      { name: "Transitional Care", desc: "Assistance with discharge, transportation, and home recovery.", href: "/services/transitional-care" },
      { name: "Nursing Services", desc: "Professional nursing care delivered in the comfort of home.", href: "/services/nursing-services" },
      { name: "Postpartum Care", desc: "Support for new mothers during the postpartum period.", href: "/services/postpartum-care" },
      { name: "Veteran Care", desc: "Specialized care services for veterans and their families.", href: "/services/veteran-care" },
    ],
  },
];

const careIncludes = [
  { title: "Elder care", desc: "A helping hand with transportation, light housekeeping, medication reminders, and companionship." },
  { title: "Care for chronic conditions", desc: "Support for diabetes, lung or heart disease, strokes, and degenerative disorders like ALS, Parkinson's, and arthritis." },
  { title: "Dementia & Alzheimer's care", desc: "From specially trained memory care experts who develop unique plans of care." },
  { title: "Hospital discharge care", desc: "For individuals after surgery, injury, or childbirth to ensure complete rehabilitation." },
  { title: "Care for all ages", desc: "From caregivers trained to help people of all ages, including children." },
  { title: "Respite care", desc: "Temporary short-term care of your loved one while you tend to your own health and well-being." },
];

const Services = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <SubpageHero
        title="Comprehensive In-Home Caregiving Services"
        subtitle="We've got tomorrow so they can have today."
        image={servicesHero}
        imageAlt="Caregiver standing next to woman looking at tablet"
        cta={{ label: "Schedule An Introductory Call", href: "/contact" }}
      />
      <SubpageInfoCards
        cards={[
          { icon: Heart, title: "Customized Care Plans", desc: "Tailored to the unique needs of you or your loved ones.", href: "/services/total-care-solutions" },
          { icon: UserCheck, title: "Trustworthy Caregivers", desc: "Continually trained to offer high-quality service.", href: "/caregivers" },
          { icon: MapPin, title: "Find a Home Care Provider", desc: "Locate your nearest Homewatch CareGivers.", href: "/locations" },
        ]}
      />

      {/* Content block */}
      <ContentBlock
        title="Engaging & Empowering In-Home Care Services for Anyone in Need"
        image={servicesContent}
        imageAlt="Caregiver helping elderly woman"
        imagePosition="left"
        ctaLabel="Get Care Today"
        ctaHref="/contact"
      >
        <p>
          Home care services help individuals maintain their independence in a safe, familiar place.
          Our trained in-home caregivers assist with day-to-day tasks, build strong bonds, and make
          sure friends and family are aware of changing conditions – and the bright spots of each day.
        </p>
        <p>
          Homewatch CareGivers provides in-home care on a weekly, daily, or 24-hour basis, but our
          teams can also assist with individuals of any age, ability or condition.
        </p>
      </ContentBlock>

      {/* Service categories tabs */}
      <section className="py-24 bg-secondary/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif tracking-tight text-primary">
                Care Services
              </h2>
              <p className="mt-3 text-muted-foreground font-body max-w-xl">
                Find the Right Home Care Services for You or Your Loved Ones
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center bg-teal text-primary-foreground font-semibold text-sm px-6 py-3 rounded-lg hover:bg-teal-dark transition-colors shrink-0"
            >
              Get Care Today
            </Link>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-8 flex-wrap">
            {serviceCategories.map((cat, i) => (
              <button
                key={cat.tab}
                onClick={() => setActiveTab(i)}
                className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === i
                    ? "bg-teal text-primary-foreground"
                    : "bg-card border border-border text-foreground hover:border-teal/30"
                }`}
              >
                {cat.tab}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {serviceCategories[activeTab].items.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.4, ease: [0.2, 0, 0, 1] }}
                >
                  <Link
                    to={item.href}
                    className="block bg-card border border-border rounded-2xl p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-300 group h-full"
                  >
                    <h3 className="font-sans font-semibold text-foreground text-sm group-hover:text-teal transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-2 leading-relaxed font-body">
                      {item.desc}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-teal opacity-0 group-hover:opacity-100 transition-opacity">
                      Learn More <ArrowRight className="w-3 h-3" />
                    </span>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* What services include */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
            >
              <img
                src={servicesList}
                alt="Man reading newspaper with caregiver"
                className="rounded-2xl w-full object-cover max-h-[500px]"
                style={{ outline: "1px solid rgba(0,0,0,0.05)", outlineOffset: "-1px" }}
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
            >
              <h2 className="text-3xl md:text-4xl font-serif tracking-tight text-primary leading-[1.15] mb-8">
                In-Home Care Services Might Include:
              </h2>
              <ul className="space-y-4">
                {careIncludes.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-teal shrink-0 mt-0.5" strokeWidth={1.5} />
                    <div>
                      <span className="font-semibold text-foreground text-sm">{item.title}:</span>
                      <span className="text-sm text-muted-foreground ml-1">{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-muted-foreground font-body">
                We also offer senior transportation, companion care, personal care, and more. All our
                in-home caregiving services meet your scheduling needs - from once-a-week to 24-hour care.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <CaregiversSection />
      <ReviewsSection />
      <CtaSection
        secondaryCta={{ label: "View Caregiver Jobs", href: "/careers" }}
      />
      <Footer />
    </div>
  );
};

export default Services;
