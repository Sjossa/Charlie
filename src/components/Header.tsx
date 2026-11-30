import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import Charlie from "../assets/image/Charlie.svg";
import { AuthContext } from "../context/AuthContext";
import { AuthModal } from "./AuthModa";

function Header() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const contexteAuth = useContext(AuthContext);
  if (contexteAuth === null) return null;

  const { connected } = contexteAuth;

  return (
    <>
      <header className="header">
        <Link to="/">
          <img src={Charlie} alt="Logo de Charlie" className="logo" />
        </Link>

        {/* {connected ? (
          <Link to="/profil" className="bouton-profil">
            Mon Profil
          </Link>
        ) : (
          <button className="btn-login" onClick={() => setIsModalOpen(true)}>
            Se connecter / S'inscrire
          </button>
        )} */}
      </header>

      {!connected && (
        <AuthModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      )}
    </>
  );
}

export default Header;
