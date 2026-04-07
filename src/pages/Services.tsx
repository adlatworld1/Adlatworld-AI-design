import { Services as ServicesSection } from "../components/sections/Services";
import { CTA } from "../components/sections/CTA";
import { motion } from "motion/react";

export function Services() {
  return (
    <div className="pt-20">
      <div className="bg-slate-950 py-20 text-center text-white">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          Our Services
        </motion.h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          Comprehensive digital solutions designed to elevate your business.
        </p>
      </div>
      <ServicesSection />
      <CTA />
    </div>
  );
}
