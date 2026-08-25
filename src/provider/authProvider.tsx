import { useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext.tsx";
import { fetchAPI } from "../utils/Url.tsx";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    async function verifierSession() {
      const requete = await fetchAPI("/auth/CheckToken", {
        method: "GET",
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
