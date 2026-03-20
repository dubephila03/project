import { useState } from "react";
import { MapPin, Star, Search } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-caregiver.jpg";

const HeroSection = () => {
  const [zip, setZip] = useState("");

  return (
    <section className="pt-20">
      <div className="grid lg:grid-cols-2 min-h-[80vh]">
        {/* Left – Teal panel */}
        <div className="relative bg-teal flex flex-col justify-center px-8 lg:px-16 py-16 lg:py-24">
          {/* Curved edge */}
          <div className="hidden lg:block absolute top-0 right-0 bottom-0 w-16">
            <svg viewBox="0 0 64 600" preserveAspectRatio="none" className="h-full w-full" fill="hsl(var(--background))">
              <path d="M64 0 C20 150 20 450 64 600 L64 0Z" />
            </svg>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.2, 0, 0, 1] }}
            className="max-w-xl relative z-10"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight leading-[1.1] text-primary-foreground text-balance">
              Home Care Is The Best Care.
            </h1>

            <p className="mt-4 text-lg text-primary-foreground/85 font-body font-light">
              Find Your Local Home Care Provider
            </p>

            {/* ZIP search */}
            <div className="mt-8 flex items-center bg-card rounded-xl shadow-lg overflow-hidden h-14 max-w-md">
              <div className="flex items-center gap-2 px-4 flex-1">
                <MapPin className="w-5 h-5 text-muted-foreground shrink-0" />
                <input
                  type="text"
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  placeholder="Enter zip code"
                  className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground font-body text-sm outline-none"
                  maxLength={5}
                />
              </div>
              <motion.button
                whileTap={{ scale: 0.98 }}
                className="bg-accent text-accent-foreground font-semibold text-sm px-6 h-full hover:brightness-105 transition-all flex items-center gap-2"
              >
                <Search className="w-4 h-4" />
                Go
              </motion.button>
            </div>

            {/* Google rating */}
            <div className="mt-6 flex items-center gap-3">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-primary/20 border-2 border-teal flex items-center justify-center text-xs text-primary-foreground font-semibold"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
                <div className="w-8 h-8 rounded-full bg-card border-2 border-teal flex items-center justify-center">
                  <span className="text-xs font-bold text-foreground">G</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-accent text-accent"
                  />
                ))}
                <span className="text-sm font-semibold text-primary-foreground ml-1">
                  4.8
                </span>
              </div>
            </div>

            <a
              href="#"
              className="mt-4 inline-block text-sm text-primary-foreground/70 underline underline-offset-2 hover:text-primary-foreground transition-colors font-body"
            >
              Caregiver Jobs
            </a>
          </motion.div>
        </div>

        {/* Right – Hero image */}
        <div className="relative hidden lg:block">
          <img
            src={heroImage}
            alt="Caregiver laughing with older woman in kitchen"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ outline: "1px solid rgba(0,0,0,0.05)", outlineOffset: "-1px" }}
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
