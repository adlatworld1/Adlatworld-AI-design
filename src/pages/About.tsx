import { About as AboutSection } from "../components/sections/About";
import { WhyChooseUs } from "../components/sections/WhyChooseUs";
import { CTA } from "../components/sections/CTA";
import { motion } from "motion/react";

export function About() {
  return (
    <div className="pt-20">
      <div className="bg-slate-950 py-20 text-center text-white">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          About Adlatworld
        </motion.h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          Learn more about our mission, vision, and the team driving digital innovation.
        </p>
      </div>
      <AboutSection />
      <WhyChooseUs />
      <CTA />
    </div>
  );
}
