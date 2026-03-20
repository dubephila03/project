import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ContentBlockProps {
  title: string;
  children: ReactNode;
  image?: string;
  imageAlt?: string;
  imagePosition?: "left" | "right";
  ctaLabel?: string;
  ctaHref?: string;
}

const ContentBlock = ({
  title,
  children,
  image,
  imageAlt = "",
  imagePosition = "left",
  ctaLabel,
  ctaHref,
}: ContentBlockProps) => {
  const imageEl = image ? (
    <motion.div
      initial={{ opacity: 0, x: imagePosition === "left" ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
      className="relative"
    >
      <img
        src={image}
        alt={imageAlt}
        className="rounded-2xl w-full object-cover max-h-[500px]"
        style={{ outline: "1px solid rgba(0,0,0,0.05)", outlineOffset: "-1px" }}
      />
      <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-teal/10 rounded-2xl -z-10" />
    </motion.div>
  ) : null;

  const textEl = (
    <motion.div
      initial={{ opacity: 0, x: imagePosition === "left" ? 30 : -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
    >
      <h2 className="text-3xl md:text-4xl font-serif tracking-tight text-primary leading-[1.15]">
        {title}
      </h2>
      <div className="mt-6 text-muted-foreground leading-relaxed font-body space-y-4 max-w-[65ch]">
        {children}
      </div>
      {ctaLabel && ctaHref && (
        <motion.a
          href={ctaHref}
          whileTap={{ scale: 0.98 }}
          className="mt-8 inline-flex items-center bg-teal text-primary-foreground font-semibold text-sm px-6 py-3 rounded-lg hover:bg-teal-dark transition-colors"
        >
          {ctaLabel}
        </motion.a>
      )}
    </motion.div>
  );

  return (
    <section className="py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {imagePosition === "left" ? (
            <>
              {imageEl}
              {textEl}
            </>
          ) : (
            <>
              {textEl}
              {imageEl}
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContentBlock;
