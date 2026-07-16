import { motion } from 'motion/react';
import { Home, Coffee, Shield, Wifi } from 'lucide-react';

export function Hostel() {
  return (
    <section id="hostel" className="py-24 bg-[#0A192F] relative overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-5 mix-blend-overlay grayscale"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] mb-4">Hostel Facilities</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-white mb-6">
            A Home Away <span className="italic text-white/50">From Home</span>
          </h3>
          <p className="text-white/60 text-sm">
            Our residential facilities provide a safe, nurturing, and disciplined environment that fosters independence and community living.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 flex-1">
          {[
            { title: "Comfortable Living", desc: "Spacious, well-ventilated rooms with modern amenities.", icon: <Home /> },
            { title: "Nutritious Meals", desc: "Hygienic mess serving balanced and healthy multi-cuisine food.", icon: <Coffee /> },
            { title: "24/7 Security", desc: "Round-the-clock surveillance and dedicated wardens.", icon: <Shield /> },
            { title: "Study & Recreation", desc: "Dedicated study zones and recreation rooms with Wi-Fi.", icon: <Wifi /> }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/5 p-6 rounded-2xl border border-white/5 flex flex-col justify-between hover:bg-white/10 transition-colors"
            >
              <div className="text-[#C5A059] text-2xl mb-6">
                {feature.icon}
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-2">{feature.title}</h4>
                <p className="text-[11px] text-white/50 leading-relaxed">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
