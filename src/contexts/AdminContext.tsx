import React, { createContext, useContext, useState, useEffect } from 'react';

interface AdminContextType {
  isAdmin: boolean;
  login: (password: string) => boolean;
  logout: () => void;
  changePassword: (oldPassword: string, newPassword: string) => boolean;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminPassword, setAdminPassword] = useState('admin123'); // Default

  useEffect(() => {
    const savedPassword = localStorage.getItem('school_admin_password');
    if (savedPassword) {
      setAdminPassword(savedPassword);
    }

    const adminState = sessionStorage.getItem('isAdmin') === 'true';
    setIsAdmin(adminState);
  }, []);

  const login = (password: string) => {
    if (password === adminPassword) {
      setIsAdmin(true);
      sessionStorage.setItem('isAdmin', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
    sessionStorage.removeItem('isAdmin');
  };

  const changePassword = (oldPassword: string, newPassword: string) => {
    if (oldPassword === adminPassword) {
      setAdminPassword(newPassword);
      localStorage.setItem('school_admin_password', newPassword);
      return true;
    }
    return false;
  };

  return (
    <AdminContext.Provider value={{ isAdmin, login, logout, changePassword }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) throw new Error('useAdmin must be used within an AdminProvider');
  return context;
};
