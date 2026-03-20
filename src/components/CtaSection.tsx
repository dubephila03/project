import { motion } from "framer-motion";

const CtaSection = ({ 
  title = "Ready to Get Started?", 
  subtitle = "Homewatch CareGivers is here to help.",
  ctaLabel = "Get Care Today",
  ctaHref = "/contact",
  secondaryCta,
}: { 
  title?: string; 
  subtitle?: string; 
  ctaLabel?: string; 
  ctaHref?: string;
  secondaryCta?: { label: string; href: string };
}) => {
  return (
    <section className="py-24 bg-teal">
      <div className="container mx-auto px-4 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
        >
          <h2 className="text-3xl md:text-4xl font-serif tracking-tight text-primary-foreground">
            {title}
          </h2>
          <p className="mt-3 text-primary-foreground/80 font-body text-lg">
            {subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <motion.a
              href={ctaHref}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center bg-accent text-accent-foreground font-semibold px-8 py-3.5 rounded-lg hover:brightness-105 transition-all text-sm"
            >
              {ctaLabel}
            </motion.a>
            {secondaryCta && (
              <motion.a
                href={secondaryCta.href}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center border-2 border-primary-foreground/30 text-primary-foreground font-semibold px-8 py-3.5 rounded-lg hover:border-primary-foreground/60 transition-all text-sm"
              >
                {secondaryCta.label}
              </motion.a>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaSection;
