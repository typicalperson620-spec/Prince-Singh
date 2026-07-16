import { motion } from 'motion/react';
import { MessageCircle, Phone } from 'lucide-react';

export function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      {/* WhatsApp Button */}
      <motion.a
        href="https://wa.me/919835486950"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-12 h-12 bg-[#25D366] rounded-full shadow-lg flex items-center justify-center text-white relative group border border-white/20"
      >
        <MessageCircle size={22} />
        {/* Tooltip */}
        <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-[#050B18] border border-white/10 text-white text-[10px] uppercase tracking-widest font-bold rounded-sm pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
          Chat on WhatsApp
        </div>
      </motion.a>

      {/* Call Now Button */}
      <motion.a
        href="tel:09835486950"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-12 h-12 bg-[#0A192F] rounded-full shadow-lg flex items-center justify-center text-[#C5A059] relative group border border-[#C5A059]/50"
      >
        <Phone size={20} />
        {/* Tooltip */}
        <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-[#050B18] border border-[#C5A059]/30 text-[#C5A059] text-[10px] uppercase tracking-widest font-bold rounded-sm pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
          Call Admissions
        </div>
      </motion.a>
    </div>
  );
}
