import React, { createContext, useContext, useState, useEffect } from 'react';

export interface ResultEntry {
  year: string;
  exam: string;
  toppers: string[];
  passRate: string;
}

export interface SiteSettings {
  phone: string;
  email: string;
  address: string;
  rteText: string;
  results: ResultEntry[];
}

const defaultSettings: SiteSettings = {
  phone: '098354 86950',
  email: 'info@residentialapn.com',
  address: 'Bihta, Mahadeopur Phulari, Bihar 801103',
  rteText: 'Our school is committed to providing free and compulsory education to children from disadvantaged groups and weaker sections under the RTE Act. We reserve 25% of our seats for such students.',
  results: [
    { year: "2025", exam: "Class XII Board Exams", toppers: ["Aarav Kumar (98.2%)", "Priya Singh (97.5%)"], passRate: "100%" },
    { year: "2025", exam: "Class X Board Exams", toppers: ["Rohan Sharma (99.1%)", "Kavya Patel (98.4%)"], passRate: "100%" },
    { year: "2024", exam: "Class XII Board Exams", toppers: ["Aditya Verma (97.8%)", "Sneha Gupta (97.1%)"], passRate: "100%" },
  ]
};

interface SettingsContextType {
  settings: SiteSettings;
  updateSettings: (newSettings: Partial<SiteSettings>) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings);

  useEffect(() => {
    const saved = localStorage.getItem('school_site_settings');
    if (saved) {
      try {
        setSettings({ ...defaultSettings, ...JSON.parse(saved) });
      } catch (e) {}
    }
  }, []);

  const updateSettings = (newSettings: Partial<SiteSettings>) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    localStorage.setItem('school_site_settings', JSON.stringify(updated));
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within SettingsProvider');
  return context;
};
