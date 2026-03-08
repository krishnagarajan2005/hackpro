/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Application } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: Omit<User, 'id'>) => Promise<boolean>;
  logout: () => void;
  applications: Application[];
  addApplication: (app: Omit<Application, 'id' | 'date' | 'status'>) => void;
  savedSchemes: string[];
  toggleSaveScheme: (schemeId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const [applications, setApplications] = useState<Application[]>(() => {
    const saved = localStorage.getItem('applications');
    return saved ? JSON.parse(saved) : [];
  });

  const [savedSchemes, setSavedSchemes] = useState<string[]>(() => {
    const saved = localStorage.getItem('savedSchemes');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    if (user) localStorage.setItem('user', JSON.stringify(user));
    else localStorage.removeItem('user');
  }, [user]);

  useEffect(() => {
    localStorage.setItem('applications', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('savedSchemes', JSON.stringify(savedSchemes));
  }, [savedSchemes]);

  const login = async (email: string, _password: string): Promise<boolean> => {
    // Mock login - in real app would verify with backend
    const users = JSON.parse(localStorage.getItem('all_users') || '[]');
    const foundUser = users.find((u: User) => u.email === email);
    if (foundUser) {
      setUser(foundUser);
      return true;
    }
    return false;
  };

  const register = async (userData: Omit<User, 'id'>): Promise<boolean> => {
    const newUser: User = { ...userData, id: Math.random().toString(36).substr(2, 9) };
    const users = JSON.parse(localStorage.getItem('all_users') || '[]');
    users.push(newUser);
    localStorage.setItem('all_users', JSON.stringify(users));
    setUser(newUser);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const addApplication = (app: Omit<Application, 'id' | 'date' | 'status'>) => {
    const newApp: Application = {
      ...app,
      id: `APP-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toISOString(),
      status: 'Submitted',
    };
    setApplications((prev) => [newApp, ...prev]);
  };

  const toggleSaveScheme = (schemeId: string) => {
    setSavedSchemes((prev) =>
      prev.includes(schemeId) ? prev.filter((id) => id !== schemeId) : [...prev, schemeId]
    );
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        applications,
        addApplication,
        savedSchemes,
        toggleSaveScheme,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
