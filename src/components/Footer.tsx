import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';

export function Footer() {
  const { settings } = useSettings();

  return (
    <footer className="bg-[#050B18] text-white pt-16 pb-8 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border border-[#C5A059]/30 rounded-sm flex items-center justify-center">
                <span className="text-[#C5A059] font-serif text-xl">A</span>
              </div>
              <div className="font-serif text-xl leading-tight text-white">
                <span className="block">RESIDENTIAL APN</span>
                <span className="block text-xs uppercase tracking-widest text-white/50 font-sans mt-1">Public School</span>
              </div>
            </div>
            <p className="text-white/50 leading-relaxed text-xs">
              Dedicated to providing world-class education, instilling strong moral values, and preparing future leaders for a dynamic world.
            </p>
            <div className="text-white/50 text-[11px] leading-relaxed whitespace-pre-wrap">
              <p>{settings.address}</p>
              <p>Phone: {settings.phone}</p>
            </div>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-white/50 hover:bg-[#C5A059] hover:text-[#050B18] hover:border-[#C5A059] transition-all">
                <Facebook size={16} />
              </a>
              <a href="#" className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-white/50 hover:bg-[#C5A059] hover:text-[#050B18] hover:border-[#C5A059] transition-all">
                <Twitter size={16} />
              </a>
              <a href="#" className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-white/50 hover:bg-[#C5A059] hover:text-[#050B18] hover:border-[#C5A059] transition-all">
                <Instagram size={16} />
              </a>
              <a href="#" className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-white/50 hover:bg-[#C5A059] hover:text-[#050B18] hover:border-[#C5A059] transition-all">
                <Youtube size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['About Us', 'Admissions 2026-27', 'Academics', 'Hostel Facilities', 'News & Events', 'Contact Us'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/50 hover:text-[#C5A059] transition-colors text-[11px] uppercase tracking-wider flex items-center group">
                    <span className="w-0 h-[1px] bg-[#C5A059] mr-0 group-hover:w-3 group-hover:mr-2 transition-all duration-300"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-6">Academics</h4>
            <ul className="space-y-3">
              {['Pre-Primary (Nursery-UKG)', 'Primary School (I-V)', 'Middle School (VI-VIII)', 'Secondary (IX-X)', 'Senior Secondary (XI-XII)', 'CBSE Curriculum'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/50 hover:text-[#C5A059] transition-colors text-[11px] uppercase tracking-wider flex items-center group">
                    <span className="w-0 h-[1px] bg-[#C5A059] mr-0 group-hover:w-3 group-hover:mr-2 transition-all duration-300"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-6">Newsletter</h4>
            <p className="text-white/50 text-[11px] uppercase tracking-wider mb-4 leading-relaxed">Subscribe to our newsletter to get latest updates and news.</p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="w-full px-4 py-3 bg-transparent border border-white/20 text-white focus:outline-none focus:border-[#C5A059] text-[10px] uppercase tracking-widest placeholder:text-white/30"
              />
              <button 
                type="submit" 
                className="bg-[#C5A059] text-[#050B18] px-6 py-3 font-bold text-[10px] uppercase tracking-widest hover:bg-[#D4AF37] transition-colors"
              >
                Go
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-white/40">
          <p>&copy; {new Date().getFullYear()} Residential APN Public School. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
