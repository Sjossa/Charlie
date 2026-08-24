import { useState } from "react";
import { useAuth } from "../context/AuthContext";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);

  const { connected, setConnected } = useAuth();

  if (!isOpen || connected) return null;

  async function Login(formData: FormData) {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (isLogin === false) {
      const requete = await fetch("http://localhost:3000/auth/Inscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, isLogin }),
      });
      const reponseServeur = await requete.json();
      console.log(reponseServeur);
    } else {
      const requete = await fetch("http://localhost:3000/auth/Connexion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, isLogin }),
        credentials: "include",
      });

      if (requete.ok === true) {
        console.log(requete);

        setConnected(true);
      }
    }
  }

  return (
    <div className="overlay">
      <section className="modal">
        <button
          onClick={onClose}
          className="close"
          aria-label="Fermer la fenêtre"
        >
          &times;
        </button>
        <h1>{isLogin ? "Connexion" : "Inscription"}</h1>

        <form action={Login} className="form-Inscription">
          <div className="champ">
            <label>Adresse e-mail</label>
            <input
              type="email"
              placeholder="votre@email.com"
              name="email"
              pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"
              title="Veuillez saisir une adresse e-mail valide"
              required
            />
          </div>
          <div className="champ">
            <label>Mot de passe</label>
            <input
              type="password"
              placeholder="Entrez votre mot de passe"
              name="password"
              required
            />
          </div>

          <div className="btn_form">
            <button type="submit" className="connexion">
              Valider
            </button>
            <button type="button" onClick={() => setIsLogin(!isLogin)}>
              {isLogin
                ? "Pas encore de compte ? S'inscrire"
                : "Déjà un compte ? Se connecter"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
