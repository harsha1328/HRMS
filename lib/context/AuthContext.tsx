'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Role = 'student' | 'hr' | 'coordinator' | 'admin' | null;

interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (role: Role) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (role: Role) => {
    // Mock login
    const mockUser: User = {
      id: '1',
      name: role === 'student' ? 'John Doe' : role === 'hr' ? 'Jane Recruiter' : role === 'coordinator' ? 'Alex Coordinator' : 'Super Admin',
      email: `${role}@example.com`,
      role,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${role}`,
    };
    setUser(mockUser);
    localStorage.setItem('user', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
