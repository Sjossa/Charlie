const API_URL = import.meta.env.VITE_API_URL;

export const fetchAPI = async (endpoint: string, options: RequestInit = {}) => {
  const requete = await fetch(`${API_URL}${endpoint}`, {
    credentials: "include",
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  return requete;
};
