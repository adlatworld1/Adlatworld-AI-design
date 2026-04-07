import { motion } from "motion/react";
import { MonitorSmartphone, Server, Palette, Briefcase, TrendingUp } from "lucide-react";

const services = [
  {
    icon: <MonitorSmartphone size={32} />,
    title: "Web Design & Development",
    desc: "Custom, responsive, and high-performance websites tailored to your brand and optimized for conversions.",
    color: "text-blue-500",
    bg: "bg-blue-50 dark:bg-blue-500/10"
  },
  {
    icon: <Server size={32} />,
    title: "Domain & Hosting Services",
    desc: "Secure, fast, and reliable hosting solutions with 99.9% uptime and seamless domain management.",
    color: "text-purple-500",
    bg: "bg-purple-50 dark:bg-purple-500/10"
  },
  {
    icon: <Palette size={32} />,
    title: "Branding & Graphics Design",
    desc: "Compelling visual identities, logos, and marketing materials that make your brand stand out.",
    color: "text-pink-500",
    bg: "bg-pink-50 dark:bg-pink-500/10"
  },
  {
    icon: <Briefcase size={32} />,
    title: "IT Consultancy",
    desc: "Expert guidance on technology strategy, digital transformation, and infrastructure optimization.",
    color: "text-emerald-500",
    bg: "bg-emerald-50 dark:bg-emerald-500/10"
  },
  {
    icon: <TrendingUp size={32} />,
    title: "Digital Marketing",
    desc: "Data-driven SEO, social media, and PPC campaigns to increase visibility and drive targeted traffic.",
    color: "text-orange-500",
    bg: "bg-orange-50 dark:bg-orange-500/10"
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-6"
          >
            Our Core Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 dark:text-slate-400"
          >
            Comprehensive digital solutions designed to elevate your business, streamline operations, and engage your audience.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-8 rounded-3xl group hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:shadow-primary-500/10 relative overflow-hidden"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${service.bg} ${service.color} group-hover:scale-110 transition-transform duration-300`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {service.desc}
              </p>
              
              {/* Decorative gradient blob on hover */}
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br from-primary-500/20 to-secondary-500/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
