import { motion } from "motion/react";
import { Zap, DollarSign, HeadphonesIcon, Users, Layers } from "lucide-react";

const features = [
  { icon: <Zap size={24} />, title: "Fast Delivery", desc: "We value your time. Our agile methodology ensures rapid deployment without compromising quality." },
  { icon: <DollarSign size={24} />, title: "Affordable Pricing", desc: "Premium digital solutions tailored to fit your budget, delivering maximum ROI." },
  { icon: <HeadphonesIcon size={24} />, title: "Reliable Support", desc: "24/7 dedicated support to keep your digital assets running smoothly at all times." },
  { icon: <Users size={24} />, title: "Professional Team", desc: "A diverse team of seasoned experts passionate about technology and design." },
  { icon: <Layers size={24} />, title: "Scalable Solutions", desc: "Architectures built to grow with your business, handling increased traffic effortlessly." },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary-400 via-transparent to-transparent"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why Choose Adlatworld?
            </h2>
            <p className="text-lg text-slate-300 mb-10">
              We don't just build websites; we build digital ecosystems that drive real business results. Here is why hundreds of companies trust us with their digital presence.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 items-start"
                >
                  <div className="p-2 rounded-lg bg-primary-500/20 text-primary-400 shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">{feature.title}</h4>
                    <p className="text-sm text-slate-400">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-[500px] rounded-3xl overflow-hidden border border-slate-700 shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000" 
              alt="Team collaboration" 
              className="w-full h-full object-cover opacity-80"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
            <div className="absolute bottom-8 left-8 right-8">
              <div className="glass-card bg-slate-900/60 border-slate-700 p-6 rounded-2xl backdrop-blur-md">
                <div className="flex items-center gap-4 mb-2">
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4].map((i) => (
                      <img 
                        key={i}
                        src={`https://i.pravatar.cc/100?img=${i + 10}`} 
                        alt="Team member" 
                        className="w-10 h-10 rounded-full border-2 border-slate-800"
                        referrerPolicy="no-referrer"
                      />
                    ))}
                  </div>
                  <div className="text-sm font-medium">Join 500+ happy clients</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
