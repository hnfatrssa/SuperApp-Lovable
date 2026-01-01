import React, { createContext, useContext, useState, useCallback } from 'react';
import { mockUser, mockAdminUser, type User, type AdminUser } from '@/lib/mock-data';

interface AuthContextType {
  user: User | null;
  adminUser: AdminUser | null;
  isAuthenticated: boolean;
  isAdminAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  adminLogin: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  adminLogout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    // Mock authentication - accepts any non-empty credentials
    if (email && password) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Check if logging in as admin
      const isAdminLogin = email.includes('admin') && password.length >= 6;
      
      setUser({ 
        ...mockUser, 
        email,
        name: isAdminLogin ? 'Super Admin' : mockUser.name,
        role: isAdminLogin ? 'Admin' : mockUser.role
      });
      
      // Also set admin user if admin credentials
      if (isAdminLogin) {
        setAdminUser({ ...mockAdminUser, email });
      }
      
      return true;
    }
    return false;
  }, []);

  const adminLogin = useCallback(async (email: string, password: string): Promise<boolean> => {
    // Mock admin authentication
    // Default credentials: admin@organization.com / admin123
    if (email === 'admin@organization.com' && password === 'admin123') {
      await new Promise(resolve => setTimeout(resolve, 500));
      setAdminUser(mockAdminUser);
      return true;
    }
    // Also accept any admin email pattern for demo
    if (email.includes('admin') && password.length >= 6) {
      await new Promise(resolve => setTimeout(resolve, 500));
      setAdminUser({ ...mockAdminUser, email });
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const adminLogout = useCallback(() => {
    setAdminUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        adminUser,
        isAuthenticated: !!user,
        isAdminAuthenticated: !!adminUser,
        login,
        adminLogin,
        logout,
        adminLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
