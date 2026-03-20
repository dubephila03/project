import { motion } from "framer-motion";
import aboutImage from "@/assets/about-care.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
            className="relative"
          >
            <img
              src={aboutImage}
              alt="Caregiver with family on stairs"
              className="rounded-2xl w-full object-cover max-h-[500px]"
              style={{ outline: "1px solid rgba(0,0,0,0.05)", outlineOffset: "-1px" }}
            />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-teal/10 rounded-2xl -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
          >
            <h2 className="text-3xl md:text-4xl font-serif tracking-tight text-primary leading-[1.15]">
              Expert home care, tailored to every individual's unique needs
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed max-w-[65ch] font-body">
              Homewatch CareGivers was founded on the idea that individuals should receive kind,
              compassionate, and qualified in-home care tailored to their unique needs and in their
              preferred surroundings. More than 45 years later, this remains our top goal.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed font-body">
              If you or someone you love is seeking trustworthy home care, call{" "}
              <a href="tel:8884045191" className="font-semibold text-primary hover:text-teal transition-colors">
                (888) 404-5191
              </a>{" "}
              or complete our online form.
            </p>
            <motion.a
              href="#cta"
              whileTap={{ scale: 0.98 }}
              className="mt-8 inline-flex items-center bg-teal text-primary-foreground font-semibold text-sm px-6 py-3 rounded-lg hover:bg-teal-dark transition-colors"
            >
              Get Care Today
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
