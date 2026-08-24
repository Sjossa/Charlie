import { createContext, useContext } from "react";

interface AuthContextType {
  connected: boolean;
  setConnected: (value: boolean) => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
  const contexteAuth = useContext(AuthContext);

  if (contexteAuth === null) {
    throw new Error("useAuth doit être utilisé à l'intérieur d'un Provider");
  } else {
    return contexteAuth;
  }
}
