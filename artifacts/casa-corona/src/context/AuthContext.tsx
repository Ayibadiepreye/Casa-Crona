import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type UserRole = "customer" | "vendor" | "admin";

export interface AuthUser {
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

interface AuthContextType {
  user: AuthUser | null;
  signIn: (email: string, password: string, role?: UserRole) => Promise<{ success: boolean; error?: string }>;
  signUp: (name: string, email: string, password: string, role: UserRole) => Promise<{ success: boolean }>;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const MOCK_ACCOUNTS: Record<string, AuthUser> = {
  "customer@demo.com": { name: "Amara Okafor", email: "customer@demo.com", role: "customer" },
  "vendor@demo.com": { name: "Lumière Studio", email: "vendor@demo.com", role: "vendor" },
  "admin@demo.com": { name: "Admin", email: "admin@demo.com", role: "admin" },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const stored = localStorage.getItem("casa-corona-user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("casa-corona-user", JSON.stringify(user));
    } else {
      localStorage.removeItem("casa-corona-user");
    }
  }, [user]);

  const signIn = async (email: string, _password: string, role?: UserRole) => {
    const known = MOCK_ACCOUNTS[email.toLowerCase()];
    if (known) {
      setUser(known);
      return { success: true };
    }
    const newUser: AuthUser = {
      name: email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
      email,
      role: role ?? "customer",
    };
    setUser(newUser);
    return { success: true };
  };

  const signUp = async (name: string, email: string, _password: string, role: UserRole) => {
    const newUser: AuthUser = { name, email, role };
    setUser(newUser);
    return { success: true };
  };

  const signOut = () => setUser(null);

  return <AuthContext.Provider value={{ user, signIn, signUp, signOut }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
