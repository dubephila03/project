import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, HeartPulse, User, ArrowRight, Clock, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const levels = [
  {
    icon: Activity,
    title: "Active Care",
    desc: "Virtual visits, appointment reminders and companionship via Homewatch Connect technology.",
    color: "bg-teal/10 text-teal",
    href: "/services/active-care",
  },
  {
    icon: HeartPulse,
    title: "Wellness Care",
    desc: "In-person companionship and assistance with chores, meals, medication reminders, and transportation.",
    color: "bg-accent/20 text-accent-foreground",
    href: "/services/wellness-care",
  },
  {
    icon: User,
    title: "Personal Care",
    desc: "Regular assistance with dressing, mobility, and incontinence care in addition to companionship.",
    color: "bg-primary/10 text-primary",
    href: "/services/personal-care",
  },
  {
    icon: ArrowRight,
    title: "Transition Care",
    desc: "Assistance with discharge, transportation, home mobility, and recovery for those returning home from a hospital.",
    color: "bg-teal/10 text-teal",
    href: "/services/transitional-care",
  },
  {
    icon: Clock,
    title: "Care on Demand",
    desc: "Occasional help for emergencies or gaps in family visits; includes services from personal care to companionship.",
    color: "bg-accent/20 text-accent-foreground",
    href: "/services/care-on-demand",
  },
  {
    icon: Shield,
    title: "Specialized Care",
    desc: "Support by caregivers with advanced skills for chronic conditions such as dementia, cardiac events, or hospice care.",
    color: "bg-primary/10 text-primary",
    href: "/services/specialized-care",
  },
];

const CareLevels = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="py-24 bg-secondary/50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-serif tracking-tight text-primary">
            Find the right level of care for yourself or your loved ones
          </h2>
          <p className="mt-4 text-muted-foreground font-body leading-relaxed">
            Homewatch CareGivers' Total Care Solutions™ delivers the right level of in-home care
            at every moment, evolving alongside you or your loved one's needs.
          </p>
          <Link
            to="/services"
            className="mt-4 inline-flex items-center gap-1 text-sm text-teal font-semibold hover:underline"
          >
            View Our Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8">
          {/* Tabs */}
          <div className="flex flex-col gap-2">
            {levels.map((level, i) => (
              <button
                key={level.title}
                onClick={() => setActive(i)}
                className={`text-left p-4 rounded-xl border transition-all duration-300 flex items-center gap-3 ${
                  active === i
                    ? "bg-card border-teal shadow-sm"
                    : "bg-transparent border-transparent hover:bg-card/60"
                }`}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${level.color}`}>
                  <level.icon className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <span className="font-sans font-semibold text-sm text-foreground">
                  {level.title}
                </span>
              </button>
            ))}
          </div>

          {/* Detail panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
              className="bg-card rounded-2xl border border-border p-8 lg:p-12 flex flex-col justify-center"
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${levels[active].color}`}>
                {(() => {
                  const Icon = levels[active].icon;
                  return <Icon className="w-7 h-7" strokeWidth={1.5} />;
                })()}
              </div>
              <h3 className="text-2xl font-serif text-primary">
                {levels[active].title}
              </h3>
              <p className="mt-4 text-muted-foreground leading-relaxed font-body max-w-[65ch]">
                {levels[active].desc}
              </p>
              <p className="mt-2 text-muted-foreground leading-relaxed font-body text-sm">
                Includes access to our Wellness Hub technology featuring Homewatch Connect.
              </p>
              <Link
                to={levels[active].href}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal hover:underline"
              >
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default CareLevels;
