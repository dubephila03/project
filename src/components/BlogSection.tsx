import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const posts = [
  {
    title: "Pediatric Home Care for Children with Complex Medical Conditions",
    category: "Home Care",
  },
  {
    title: "Why a Holistic Approach to Home Care Technology Matters",
    category: "Miscellaneous",
  },
  {
    title: "Discover Your Caregiving Style: 7 Types of Family Caregivers",
    category: "Caregivers",
  },
];

const BlogSection = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-serif tracking-tight text-primary mb-12">
          Related Home Care Tips
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5, ease: [0.2, 0, 0, 1] }}
              whileHover={{ y: -4 }}
              className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-md transition-shadow duration-300 cursor-pointer"
            >
              <div className="h-48 bg-secondary flex items-center justify-center">
                <span className="text-3xl font-serif text-muted-foreground/30">✦</span>
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold text-teal uppercase tracking-wider">
                  {post.category}
                </span>
                <h3 className="mt-2 font-sans font-semibold text-foreground text-sm leading-snug group-hover:text-teal transition-colors">
                  {post.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <span className="inline-flex items-center gap-1 text-sm text-teal font-semibold hover:underline cursor-pointer">
            Read More Expert Tips <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
