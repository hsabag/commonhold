import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { apiService } from '../services/apiService';

export type UserRole = 'broker' | 'buyer' | 'developer';

export interface UserRoleRecord {
  id: string;
  userId: string;
  role: UserRole;
  isPrimary: boolean;
  assignedAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  status: string;
  userRoles: UserRoleRecord[];
  
  // Helper methods to work with roles
  getRoles?: () => UserRole[];
  getPrimaryRole?: () => UserRole;
  hasRole?: (role: UserRole) => boolean;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (userData: {
    name: string;
    email: string;
    password: string;
    role: 'broker' | 'buyer' | 'developer';
    phone?: string;
  }) => Promise<User>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is stored in localStorage
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Failed to parse stored user:', error);
        localStorage.removeItem('currentUser');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<User> => {
    try {
      const userData = await apiService.post<User>('/auth/login', { email, password });
      
      // Add helper methods to user object
      const userWithHelpers = {
        ...userData,
        getRoles: () => userData.userRoles?.map(ur => ur.role) || ['buyer'],
        getPrimaryRole: () => userData.userRoles?.find(ur => ur.isPrimary)?.role || 'buyer',
        hasRole: (role: UserRole) => userData.userRoles?.some(ur => ur.role === role) || false
      };
      
      setUser(userWithHelpers);
      localStorage.setItem('currentUser', JSON.stringify(userWithHelpers));
      return userWithHelpers;
    } catch {
      throw new Error('Login failed. Please check your credentials.');
    }
  };

  const register = async (userData: {
    name: string;
    email: string;
    password: string;
    role: UserRole;
    phone?: string;
  }): Promise<User> => {
    try {
      const newUser = await apiService.post<User>('/auth/register', userData);
      
      // Add helper methods to user object
      const userWithHelpers = {
        ...newUser,
        getRoles: () => newUser.userRoles?.map(ur => ur.role) || ['buyer'],
        getPrimaryRole: () => newUser.userRoles?.find(ur => ur.isPrimary)?.role || 'buyer',
        hasRole: (role: UserRole) => newUser.userRoles?.some(ur => ur.role === role) || false
      };
      
      setUser(userWithHelpers);
      localStorage.setItem('currentUser', JSON.stringify(userWithHelpers));
      return userWithHelpers;
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : 'Registration failed');
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  const value: AuthContextType = {
    user,
    loading,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}