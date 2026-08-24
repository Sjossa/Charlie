import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { AuthModal } from "./AuthModa";

function Header() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const contexteAuth = useContext(AuthContext);
  if (contexteAuth === null) return null;

  const { connected } = contexteAuth;

  return (
    <header>
      <h2>Mon Site</h2>
      {!connected && (
        <>
          <button onClick={() => setIsModalOpen(true)}>
            Se connecter / S'inscrire
          </button>
          <AuthModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
          />{" "}
        </>
      )}
    </header>
  );
}

export default Header;
