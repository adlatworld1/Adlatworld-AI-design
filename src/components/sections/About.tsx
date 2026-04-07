import { motion } from "motion/react";
import { Target, Lightbulb, ShieldCheck } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-slate-50 dark:bg-slate-900/50 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Who We Are
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-6">
              Adlatworld Digital Solutions is a forward-thinking technology agency dedicated to helping businesses thrive in the digital landscape. We combine creativity, technical expertise, and strategic thinking to deliver outstanding results.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
              Our mission is to empower organizations with innovative tools and a compelling online presence that drives growth and builds lasting customer relationships.
            </p>
            
            <div className="flex items-center gap-6">
              <div className="flex flex-col">
                <span className="text-4xl font-extrabold text-primary-600 dark:text-primary-400">10+</span>
                <span className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">Years Experience</span>
              </div>
              <div className="w-px h-12 bg-slate-200 dark:bg-slate-800"></div>
              <div className="flex flex-col">
                <span className="text-4xl font-extrabold text-primary-600 dark:text-primary-400">500+</span>
                <span className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">Projects Delivered</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid gap-6"
          >
            {[
              {
                icon: <Lightbulb className="text-amber-500" size={28} />,
                title: "Innovation First",
                desc: "We stay ahead of the curve, utilizing the latest technologies to build future-proof solutions."
              },
              {
                icon: <Target className="text-primary-500" size={28} />,
                title: "Result Oriented",
                desc: "Every project is driven by metrics and designed to achieve your specific business goals."
              },
              {
                icon: <ShieldCheck className="text-emerald-500" size={28} />,
                title: "Reliable Partner",
                desc: "We believe in transparent communication and long-term partnerships built on trust."
              }
            ].map((item, i) => (
              <div key={i} className="glass-card p-6 rounded-2xl flex gap-5 items-start group hover:border-primary-500/50 transition-colors">
                <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
