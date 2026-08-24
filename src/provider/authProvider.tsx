import { useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext.tsx";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    async function verifierSession() {
      const requete = await fetch("http://localhost:3000/auth/CheckToken", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });

      if (requete.ok === true) {
        setConnected(true);
      }
    }

    verifierSession();
  }, []);

  return (
    <AuthContext.Provider value={{ connected, setConnected }}>
      {children}
    </AuthContext.Provider>
  );
}
