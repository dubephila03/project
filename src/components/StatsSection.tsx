import { motion } from "framer-motion";

const stats = [
  { value: "45", label: "Years", desc: "Of professional care provided by Homewatch CareGivers." },
  { value: "4.8/5", label: "", desc: "Average review for Homewatch CareGivers across all locations." },
  { value: "20,000+", label: "", desc: "Home care clients since Homewatch CareGivers' inception." },
];

const StatsSection = () => {
  return (
    <section id="stats" className="py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 mb-16">
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <span className="font-serif text-2xl leading-tight">Homewatch</span>
              <span className="font-serif text-sm italic -mt-1 text-primary-foreground/70">CareGivers</span>
            </div>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-serif tracking-tight">By the Numbers</h2>
            <a href="#" className="mt-2 inline-block text-sm text-primary-foreground/70 hover:text-primary-foreground underline underline-offset-2 font-body">
              Company Overview
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.2, 0, 0, 1] }}
              className="text-center lg:text-left"
            >
              <div className="text-4xl md:text-5xl font-serif tracking-tight tabular-nums">
                {stat.value}
                {stat.label && (
                  <span className="text-2xl ml-2 text-primary-foreground/70">{stat.label}</span>
                )}
              </div>
              <p className="mt-3 text-primary-foreground/70 font-body leading-relaxed text-sm max-w-xs">
                {stat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
