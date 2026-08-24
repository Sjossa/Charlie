import { useState } from "react";
import type { TypeInput } from "../types/TypeInput";
import { formatters } from "../utils/Format_text";

interface FormProps {
  baseForm: TypeInput[];
}

interface CopyButtonProps {
  text: string;
}

function CopyButton({ text }: CopyButtonProps) {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error("Erreur lors de la copie :", err);
    }
  };

  return (
    <button type="button" onClick={handleCopy}>
      {isCopied ? "Copié !" : "Copier"}
    </button>
  );
}

export default function Apercu({ baseForm }: FormProps) {
  const [choix, setChoix] = useState("Json");

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setChoix(e.target.value);
  };

  const formatterFn = formatters[choix] || formatters.Json;
  const contenuAffiche = formatterFn(baseForm);

  return (
    <div className="main-contenus-apercu">
      <div className="apercu_conteneur">
        <h3>Aperçu</h3>
        <div className="apercu_choix">
          <select value={choix} onChange={handleChange} name="choix">
            {Object.keys(formatters).map((key) => (
              <option key={key} value={key}>
                {key}
              </option>
            ))}
          </select>
          <CopyButton text={contenuAffiche} />
        </div>

        <pre className="apercu_text">
          <code>{contenuAffiche}</code>
        </pre>
      </div>
    </div>
  );
}
