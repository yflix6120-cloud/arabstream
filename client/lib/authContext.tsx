import React, { createContext, useContext, useEffect, useState } from "react";
import { User } from "@shared/api";
import {
  getCurrentUser,
  setCurrentUser,
  registerUser,
  loginUser,
  logoutUser,
  initializeAdminUser,
} from "./dataStore";

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  register: (phone: string, password: string) => Promise<User>;
  login: (phone: string, password: string) => Promise<User>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        await initializeAdminUser();
      } catch (error) {
        console.error("Error initializing admin user:", error);
      }
      const currentUser = getCurrentUser();
      setUser(currentUser);
      setIsLoading(false);
    };

    initializeAuth();
  }, []);

  const register = async (phone: string, password: string): Promise<User> => {
    try {
      const newUser = await registerUser(phone, password);
      setUser(newUser);
      return newUser;
    } catch (error) {
      throw error;
    }
  };

  const login = async (phone: string, password: string): Promise<User> => {
    try {
      const loggedInUser = await loginUser(phone, password);
      setUser(loggedInUser);
      return loggedInUser;
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    logoutUser();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
