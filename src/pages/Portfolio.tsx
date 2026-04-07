import { Portfolio as PortfolioSection } from "../components/sections/Portfolio";
import { CTA } from "../components/sections/CTA";
import { motion } from "motion/react";

export function Portfolio() {
  return (
    <div className="pt-20">
      <div className="bg-slate-950 py-20 text-center text-white">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          Our Portfolio
        </motion.h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          Explore our recent projects and success stories.
        </p>
      </div>
      <PortfolioSection />
      <CTA />
    </div>
  );
}
