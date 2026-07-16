import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Edit2, Save } from 'lucide-react';
import { useAdmin } from '../contexts/AdminContext';
import { useSettings } from '../contexts/SettingsContext';

export function Contact() {
  const { isAdmin } = useAdmin();
  const { settings, updateSettings } = useSettings();
  
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(settings);

  const handleSave = () => {
    updateSettings(editForm);
    setIsEditing(false);
  };

  return (
    <section id="contact" className="py-24 bg-[#0A192F] relative overflow-hidden border-t border-white/5">
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#C5A059]/5 via-[#0A192F]/0 to-transparent"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 relative">
          <h2 className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] mb-4">Contact Us</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-white mb-6">
            Get In <span className="italic text-white/50">Touch</span>
          </h3>
          <p className="text-white/60 text-sm">
            Have questions about admissions or facilities? We'd love to hear from you.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#050B18] p-8 rounded-2xl border border-white/5"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-white/50 mb-2">Parent/Student Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 bg-white/5 rounded-sm border border-white/10 text-white focus:ring-1 focus:ring-[#C5A059] focus:border-[#C5A059] outline-none transition-all placeholder:text-white/20"
                  placeholder="Enter full name"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-white/50 mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  className="w-full px-4 py-3 bg-white/5 rounded-sm border border-white/10 text-white focus:ring-1 focus:ring-[#C5A059] focus:border-[#C5A059] outline-none transition-all placeholder:text-white/20"
                  placeholder="Enter phone number"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-white/50 mb-2">Email Address</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-3 bg-white/5 rounded-sm border border-white/10 text-white focus:ring-1 focus:ring-[#C5A059] focus:border-[#C5A059] outline-none transition-all placeholder:text-white/20"
                  placeholder="Enter email address"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-white/50 mb-2">Message/Inquiry</label>
                <textarea 
                  rows={4}
                  className="w-full px-4 py-3 bg-white/5 rounded-sm border border-white/10 text-white focus:ring-1 focus:ring-[#C5A059] focus:border-[#C5A059] outline-none transition-all resize-none placeholder:text-white/20"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-[#C5A059] text-[#050B18] font-bold text-xs uppercase tracking-widest py-4 rounded-sm hover:bg-[#D4AF37] transition-colors"
              >
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-between"
          >
            <div className="space-y-8 mb-10 relative">
              {isAdmin && !isEditing && (
                <button 
                  onClick={() => {
                    setEditForm(settings);
                    setIsEditing(true);
                  }}
                  className="absolute -top-4 right-0 flex items-center gap-2 text-xs bg-white/10 hover:bg-[#C5A059] hover:text-black px-3 py-1.5 rounded transition-colors"
                >
                  <Edit2 size={14} /> Edit Contact Info
                </button>
              )}
              {isAdmin && isEditing && (
                <button 
                  onClick={handleSave}
                  className="absolute -top-4 right-0 flex items-center gap-2 text-xs bg-[#C5A059] text-black hover:bg-[#D5B069] px-3 py-1.5 rounded transition-colors z-20"
                >
                  <Save size={14} /> Save Changes
                </button>
              )}

              <div className="flex items-start">
                <div className="w-12 h-12 bg-white/5 text-[#C5A059] border border-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 mr-4 mt-2">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="flex-grow">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-1">Our Location</h4>
                  {isEditing ? (
                    <textarea 
                      value={editForm.address}
                      onChange={(e) => setEditForm({...editForm, address: e.target.value})}
                      className="w-full bg-white/10 text-white/80 p-2 rounded border border-[#C5A059]/50 text-sm mt-1"
                      rows={2}
                    />
                  ) : (
                    <p className="text-white/50 text-sm leading-relaxed whitespace-pre-wrap">{settings.address}</p>
                  )}
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-12 h-12 bg-white/5 text-[#C5A059] border border-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 mr-4 mt-2">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex-grow">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-1">Phone Numbers</h4>
                  {isEditing ? (
                    <input 
                      type="text"
                      value={editForm.phone}
                      onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
                      className="w-full bg-white/10 text-white/80 p-2 rounded border border-[#C5A059]/50 text-sm mt-1"
                    />
                  ) : (
                    <p className="text-white/50 text-sm leading-relaxed">{settings.phone}</p>
                  )}
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-12 h-12 bg-white/5 text-[#C5A059] border border-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 mr-4 mt-2">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex-grow">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-1">Email Address</h4>
                  {isEditing ? (
                    <input 
                      type="text"
                      value={editForm.email}
                      onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                      className="w-full bg-white/10 text-white/80 p-2 rounded border border-[#C5A059]/50 text-sm mt-1"
                    />
                  ) : (
                    <p className="text-white/50 text-sm leading-relaxed">{settings.email}</p>
                  )}
                </div>
              </div>
            </div>
            {/* Google Maps Placeholder */}
            <div className="w-full h-64 bg-[#050B18] rounded-2xl border border-white/5 overflow-hidden relative group">
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80" 
                alt="Map location" 
                className="w-full h-full object-cover opacity-30 grayscale group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="bg-[#050B18]/80 backdrop-blur-sm border border-white/10 px-6 py-3 rounded-sm font-bold text-[10px] uppercase tracking-widest text-white flex items-center group-hover:border-[#C5A059]/40 transition-colors">
                    <MapPin className="w-4 h-4 mr-2 text-[#C5A059]" />
                    View on Google Maps
                 </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
