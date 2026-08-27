import { createContext, useContext } from "react";
import type { User } from "../types/userType.tsx";

interface AuthContextType {
  connected: boolean;
  setConnected: (value: boolean) => void;
  userData: User | null;
  setUserData: (user: User | null) => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
  const contexteAuth = useContext(AuthContext);

  if (contexteAuth === null) {
    throw new Error(
      "useAuth doit être utilisé à l'intérieur d'un AuthProvider",
    );
  }

  return contexteAuth;
}
