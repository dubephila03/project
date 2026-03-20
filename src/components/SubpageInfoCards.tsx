import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

interface InfoCard {
  icon: LucideIcon;
  title: string;
  desc: string;
  href: string;
}

interface SubpageInfoCardsProps {
  cards: InfoCard[];
}

const SubpageInfoCards = ({ cards }: SubpageInfoCardsProps) => {
  return (
    <section className="container mx-auto px-4 lg:px-8 -mt-8 relative z-10">
      <div className={`grid md:grid-cols-${Math.min(cards.length, 3)} gap-4`}>
        {cards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.5, ease: [0.2, 0, 0, 1] }}
          >
            <Link
              to={card.href}
              className="bg-card border border-border rounded-2xl p-6 flex items-start gap-4 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer group hover:-translate-y-1 block"
            >
              <div className="w-12 h-12 rounded-xl bg-teal/10 flex items-center justify-center shrink-0 group-hover:bg-teal/20 transition-colors">
                <card.icon className="w-6 h-6 text-teal" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-sans font-semibold text-foreground text-sm">
                  {card.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1 font-body leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default SubpageInfoCards;
