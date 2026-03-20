import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const caregivers = [
  { name: "Zeenat Puthawala", location: "Chicago, IL" },
  { name: "Pam Brunes", location: "Brownsburg, IN" },
  { name: "Dawn Hawkins", location: "Phoenix, AZ" },
  { name: "Lorena Grimaldi", location: "Sterling, VA" },
  { name: "Dawn Thompson", location: "McDonough, GA" },
];

const CaregiversSection = () => {
  return (
    <section id="caregivers" className="py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl md:text-4xl font-serif tracking-tight text-primary">
            Meet Some of Our Expert Caregivers
          </h2>
          <p className="mt-4 text-muted-foreground font-body leading-relaxed">
            At Homewatch CareGivers, we're all about building strong relationships and genuine
            connections. We work to match every client with the perfect caregiver.
          </p>
          <Link
            to="/caregivers/about"
            className="mt-4 inline-flex items-center gap-1 text-sm text-teal font-semibold hover:underline"
          >
            About Our Caregivers <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {caregivers.map((cg, i) => (
            <motion.div
              key={cg.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5, ease: [0.2, 0, 0, 1] }}
              className="bg-card border border-border rounded-2xl p-6 text-center hover:shadow-md transition-shadow duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-teal/10 mx-auto mb-4 flex items-center justify-center">
                <span className="text-teal font-serif text-xl">
                  {cg.name.split(" ").map((n) => n[0]).join("")}
                </span>
              </div>
              <h3 className="font-sans font-semibold text-sm text-foreground">{cg.name}</h3>
              <div className="flex items-center justify-center gap-1 mt-1 text-xs text-muted-foreground">
                <MapPin className="w-3 h-3" />
                {cg.location}
              </div>
              <span className="text-xs text-teal font-medium mt-2 inline-block">Caregiver</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaregiversSection;
