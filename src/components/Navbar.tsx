import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, MapPin, Phone, Lock, Unlock, ImagePlus, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAdmin } from '../contexts/AdminContext';
import { useSettings } from '../contexts/SettingsContext';
import { getImagesFromDB, saveImagesToDB } from '../utils/storage';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Admissions', href: '#admissions' },
  { label: 'Academics', href: '#academics' },
  { label: 'Hostel', href: '#hostel' },
  { label: 'RTE', href: '#rte' },
  { label: 'Result List', href: '#result-list' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [password, setPassword] = useState('');
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { isAdmin, login, logout, changePassword } = useAdmin();
  const { settings } = useSettings();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const loadLogo = async () => {
      const saved = await getImagesFromDB('school_logo');
      if (saved && saved.length > 0 && !saved[0].startsWith('blob:')) {
        setLogoUrl(saved[0]);
      }
    };
    loadLogo();
  }, []);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        const img = new Image();
        img.onload = async () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          
          const MAX_DIM = 200;
          if (width > height && width > MAX_DIM) {
            height *= MAX_DIM / width;
            width = MAX_DIM;
          } else if (height > MAX_DIM) {
            width *= MAX_DIM / height;
            height = MAX_DIM;
          }
          
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          
          const compressedResult = canvas.toDataURL('image/png');
          setLogoUrl(compressedResult);
          await saveImagesToDB('school_logo', [compressedResult]);
        };
        img.src = result;
      }
    };
    reader.readAsDataURL(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleRemoveLogo = async () => {
    setLogoUrl(null);
    await saveImagesToDB('school_logo', []);
  };

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(password)) {
      setShowAdminLogin(false);
      setPassword('');
      setError('');
    } else {
      setError('Incorrect password');
    }
  };

  const handlePasswordChangeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (changePassword(oldPassword, newPassword)) {
      setSuccess('Password changed successfully');
      setError('');
      setTimeout(() => {
        setShowPasswordChange(false);
        setOldPassword('');
        setNewPassword('');
        setSuccess('');
      }, 1500);
    } else {
      setError('Incorrect current password');
      setSuccess('');
    }
  };

  return (
    <>
      {showPasswordChange && isAdmin && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-[#050B18] p-8 rounded-lg border border-[#C5A059]/30 shadow-2xl max-w-md w-full">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-serif text-[#C5A059] flex items-center gap-2">
                <Lock size={20} /> Change Admin Password
              </h3>
              <button onClick={() => {
                setShowPasswordChange(false);
                setError('');
                setSuccess('');
              }} className="text-white/50 hover:text-white">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handlePasswordChangeSubmit}>
              <div className="mb-4">
                <label className="block text-xs uppercase tracking-wider text-white/60 mb-2">Current Password</label>
                <input 
                  type="password" 
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded px-4 py-2 text-white focus:outline-none focus:border-[#C5A059] transition-colors"
                  placeholder="Enter current password"
                  autoFocus
                />
              </div>
              <div className="mb-6">
                <label className="block text-xs uppercase tracking-wider text-white/60 mb-2">New Password</label>
                <input 
                  type="password" 
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded px-4 py-2 text-white focus:outline-none focus:border-[#C5A059] transition-colors"
                  placeholder="Enter new password"
                />
              </div>
              {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
              {success && <p className="text-green-400 text-sm mb-4">{success}</p>}
              <button 
                type="submit"
                className="w-full bg-[#C5A059] text-[#050B18] font-bold uppercase tracking-wider py-2 rounded hover:bg-[#D5B069] transition-colors"
              >
                Change Password
              </button>
            </form>
          </div>
        </div>
      )}

      {showAdminLogin && !isAdmin && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-[#050B18] p-8 rounded-lg border border-[#C5A059]/30 shadow-2xl max-w-md w-full">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-serif text-[#C5A059] flex items-center gap-2">
                <Lock size={20} /> Admin Login
              </h3>
              <button onClick={() => setShowAdminLogin(false)} className="text-white/50 hover:text-white">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleAdminSubmit}>
              <div className="mb-4">
                <label className="block text-xs uppercase tracking-wider text-white/60 mb-2">Password</label>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded px-4 py-2 text-white focus:outline-none focus:border-[#C5A059] transition-colors"
                  placeholder="Enter admin password"
                  autoFocus
                />
              </div>
              {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
              <button 
                type="submit"
                className="w-full bg-[#C5A059] text-[#050B18] font-bold uppercase tracking-wider py-2 rounded hover:bg-[#D5B069] transition-colors"
              >
                Login
              </button>
            </form>
          </div>
        </div>
      )}

      <header className="fixed w-full z-50 transition-all duration-300">
        {/* Top Bar for Address and Phone */}
        <div className={`hidden md:flex justify-between items-center px-8 bg-[#C5A059] text-[#050B18] text-[11px] font-bold tracking-wider uppercase transition-all duration-300 ${isScrolled ? 'h-0 opacity-0 overflow-hidden py-0' : 'h-8 opacity-100 py-1'}`}>
          <div className="flex gap-4 items-center h-full">
            <span className="flex items-center gap-1.5">
              <MapPin size={12} />
              {settings.address}
            </span>
          </div>
          <div className="flex gap-4 items-center h-full">
            <span className="flex items-center gap-1.5">
              <Phone size={12} />
              Phone: {settings.phone}
            </span>
            {isAdmin && (
              <button 
                onClick={() => setShowPasswordChange(true)} 
                className="flex items-center gap-1.5 ml-4 hover:text-white transition-colors"
                title="Change Admin Password"
              >
                <Lock size={12} />
                Change Password
              </button>
            )}
            <button 
              onClick={() => isAdmin ? logout() : setShowAdminLogin(true)} 
              className="flex items-center gap-1.5 ml-4 hover:text-white transition-colors"
              title={isAdmin ? "Logout Admin" : "Admin Login"}
            >
              {isAdmin ? <Unlock size={12} /> : <Lock size={12} />}
              {isAdmin ? "Admin Active (Logout)" : "Admin Login"}
            </button>
          </div>
        </div>

      <nav className={`w-full transition-all duration-300 border-b border-white/5 ${isScrolled ? 'bg-[#050B18]/90 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-4 md:py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex-shrink-0 flex items-center gap-3 relative group">
              {isAdmin && (
                <div className="absolute -top-2 -left-2 z-10 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <input 
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                    ref={fileInputRef}
                    onChange={handleLogoUpload}
                  />
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="p-1 bg-[#C5A059] text-black rounded-full shadow-md"
                    title="Upload Logo"
                  >
                    <ImagePlus size={12} />
                  </button>
                  {logoUrl && (
                    <button 
                      onClick={handleRemoveLogo}
                      className="p-1 bg-red-500 text-white rounded-full shadow-md"
                      title="Remove Logo"
                    >
                      <Trash2 size={12} />
                    </button>
                  )}
                </div>
              )}
              {logoUrl ? (
                <img src={logoUrl} alt="School Logo" className="w-12 h-12 object-contain" />
              ) : (
                <div className="w-10 h-10 bg-[#C5A059] rounded-full flex items-center justify-center font-serif text-xl font-bold text-[#050B18] shrink-0">
                  A
                </div>
              )}
              <div className="leading-none whitespace-nowrap">
                <span className="block text-lg font-serif font-bold tracking-tight text-[#C5A059]">RESIDENTIAL APN</span>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-white/60">
                  PUBLIC SCHOOL <span className="text-[#C5A059] ml-1.5 font-bold">ESTD 2005</span>
                </span>
              </div>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden xl:flex items-center space-x-6 text-[11px] uppercase tracking-widest font-medium text-white/80">
              {navItems.map((item) => (
                <a 
                  key={item.label} 
                  href={item.href}
                  className="transition-colors hover:text-[#C5A059]"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="xl:hidden flex items-center">
              <button onClick={() => setIsOpen(!isOpen)} className="text-[#C5A059]">
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="xl:hidden bg-[#0A192F] border-b border-white/10 overflow-hidden absolute w-full top-full left-0"
            >
              <div className="px-4 pt-2 pb-6 space-y-1">
                {navItems.map((item) => (
                  <a 
                    key={item.label} 
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="block px-3 py-3 text-[11px] uppercase tracking-widest font-medium text-white/80 hover:text-[#C5A059] hover:bg-white/5 rounded-md"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
    </>
  );
}
