import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-24 bg-[#0A192F] overflow-hidden border-b border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-4">About Us</h2>
            <h3 className="text-4xl md:text-5xl font-serif mb-6 leading-tight text-white">
              Welcome to <span className="italic text-[#C5A059]">Residential APN</span>
            </h3>
            <p className="text-white/60 text-sm mb-8 leading-relaxed">
              We are dedicated to nurturing young minds with a perfect blend of modern education and traditional values. Our residential campus offers a safe, disciplined, and inspiring environment where students thrive academically, physically, and morally.
            </p>
            
            <ul className="space-y-4 mb-10">
              {[
                "Holistic development curriculum",
                "State-of-the-art residential facilities",
                "Focus on character building and leadership",
                "Dedicated and experienced faculty members"
              ].map((item, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-[#C5A059] mr-4 flex-shrink-0" />
                  <span className="text-white/80 text-sm">{item}</span>
                </li>
              ))}
            </ul>
            
          </motion.div>
        </div>
      </div>
    </section>
  );
}
