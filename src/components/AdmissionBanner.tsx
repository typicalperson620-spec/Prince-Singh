import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';

export function AdmissionBanner() {
  return (
    <section id="admissions" className="py-20 bg-[#0A192F] relative overflow-hidden border-y border-white/5">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay grayscale"></div>
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-[#C5A059]/10 border-l-4 border-[#C5A059] p-8 md:p-12 rounded-r-2xl backdrop-blur-sm flex flex-col md:flex-row items-center justify-between">
          <div className="flex-1 text-center md:text-left mb-8 md:mb-0 md:mr-12">
            <div className="inline-flex items-center space-x-2 border border-[#C5A059]/40 text-[#C5A059] font-bold px-4 py-1.5 rounded-full text-[10px] uppercase tracking-widest mb-6">
              <GraduationCap size={14} />
              <span>Session 2026-27</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">
              Admissions are now <span className="italic text-[#C5A059]">Open!</span>
            </h2>
            <p className="text-white/60 text-sm max-w-2xl">
              Secure your child's future at Residential APN Public School. Limited seats available for classes Nursery to XII. Enroll today to begin a journey of excellence.
            </p>
          </div>
          
          <div className="flex-shrink-0 flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="px-8 py-4 bg-white text-[#050B18] font-bold text-xs uppercase tracking-widest rounded-sm hover:bg-gray-200 transition-colors text-center">
              Apply Online
            </a>
            <a href="tel:09835486950" className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold text-xs uppercase tracking-widest rounded-sm hover:bg-white/5 transition-colors text-center flex flex-col items-center justify-center">
              <span>Call Admissions</span>
              <span className="text-[10px] opacity-60 italic normal-case font-normal mt-1">098354 86950</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
