import { useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext.tsx";
import type { User } from "../types/userType.tsx";
import { fetchAPI } from "../utils/Url.tsx";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [connected, setConnected] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [userData, setUserData] = useState<User | null>(null);

  useEffect(() => {
    async function verifierSession() {
      try {
        const tokenResponse = await fetchAPI("/auth/CheckToken", {
          method: "GET",
        });

        if (tokenResponse.ok) {
          setConnected(true);

          const userResponse = await fetchAPI("/auth/me", {
            method: "GET",
          });

          if (userResponse.ok) {
            const databrut = await userResponse.json();

            const data = databrut.user;

            if (data) {
              console.log(data);

              setUserData(data);
            } else {
              console.error("Structure inattendue", databrut);
              setConnected(false);
            }
          }
        } else {
          setConnected(false);
          setUserData(null);
        }
      } catch (error) {
        console.error(
          "Échec de la vérification de l'authentification :",
          error,
        );
        setConnected(false);
        setUserData(null);
      } finally {
        setLoading(false);
      }
    }

    verifierSession();
  }, []);

  if (loading) {
    return null;
  }

  return (
    <AuthContext.Provider
      value={{ connected, setConnected, userData, setUserData }}
    >
      {children}
    </AuthContext.Provider>
  );
}
