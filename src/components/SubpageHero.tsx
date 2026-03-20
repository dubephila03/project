import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SubpageHeroProps {
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  cta?: { label: string; href: string };
}

const SubpageHero = ({ title, subtitle, image, imageAlt, cta }: SubpageHeroProps) => {
  return (
    <section className="pt-20">
      <div className="grid lg:grid-cols-2 min-h-[50vh]">
        {/* Left – Teal panel */}
        <div className="relative bg-teal flex flex-col justify-center px-8 lg:px-16 py-16">
          <div className="hidden lg:block absolute top-0 right-0 bottom-0 w-16">
            <svg viewBox="0 0 64 600" preserveAspectRatio="none" className="h-full w-full" fill="hsl(var(--background))">
              <path d="M64 0 C20 150 20 450 64 600 L64 0Z" />
            </svg>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.2, 0, 0, 1] }}
            className="max-w-xl relative z-10 text-center lg:text-left"
          >
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif tracking-tight leading-[1.1] text-primary-foreground text-balance">
              {title}
            </h1>
            <p className="mt-4 text-lg text-primary-foreground/85 font-body font-light">
              {subtitle}
            </p>
            {cta && (
              <motion.a
                href={cta.href}
                whileTap={{ scale: 0.98 }}
                className="mt-6 inline-flex items-center bg-card text-foreground font-semibold text-sm px-6 py-3 rounded-lg hover:bg-card/90 transition-all"
              >
                {cta.label}
              </motion.a>
            )}
          </motion.div>
        </div>

        {/* Right – Image */}
        <div className="relative hidden lg:block">
          <img
            src={image}
            alt={imageAlt}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ outline: "1px solid rgba(0,0,0,0.05)", outlineOffset: "-1px" }}
          />
        </div>
      </div>
    </section>
  );
};

export default SubpageHero;
