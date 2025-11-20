import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import axios from "axios";
import {api} from "../api/client";
import type { ApiResponse } from "../interfaces/api";

// 1) Define your user type based on your backend
export interface User {
  id: number;
  email: string;
}

// 2) What the context will expose
interface AuthContextType {
  user: User | null;
  isAuthLoading: boolean;
  setUser: (user: User | null) => void;
}

// 3) Create the context with proper default
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// 4) Provider
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await api.get("/checkAuth");
        const data: ApiResponse<{ user: User }> = res.data;
        setUser(data.data.user); // adjust to your backend shape
      } catch {
        setUser(null);
      } finally {
        setIsAuthLoading(false);
      }
    };

    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, isAuthLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

// 5) Custom hook
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return ctx;
}
