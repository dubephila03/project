import { motion } from "framer-motion";
import { Heart, UserCheck, Home } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: Heart,
    title: "Customized Care Plans",
    desc: "Tailored to the unique needs of you or your loved ones.",
    href: "/services/total-care-solutions",
  },
  {
    icon: UserCheck,
    title: "About Our Quality Caregivers",
    desc: "Continually trained to offer trustworthy service.",
    href: "/caregivers/about",
  },
  {
    icon: Home,
    title: "Home Care Advantage",
    desc: "Home care strengthens quality of life.",
    href: "/about-home-care/home-care-advantage",
  },
];

const ServiceCards = () => {
  return (
    <section className="container mx-auto px-4 lg:px-8 -mt-8 relative z-10">
      <div className="grid md:grid-cols-3 gap-4">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.5, ease: [0.2, 0, 0, 1] }}
            whileHover={{ y: -4 }}
          >
            <Link
              to={service.href}
              className="bg-card border border-border rounded-2xl p-6 flex items-start gap-4 shadow-sm hover:shadow-md transition-shadow duration-300 cursor-pointer group block"
            >
              <div className="w-12 h-12 rounded-xl bg-teal/10 flex items-center justify-center shrink-0 group-hover:bg-teal/20 transition-colors">
                <service.icon className="w-6 h-6 text-teal" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-sans font-semibold text-foreground text-sm">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1 font-body leading-relaxed">
                  {service.desc}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ServiceCards;
