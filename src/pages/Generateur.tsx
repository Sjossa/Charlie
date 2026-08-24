import { useActionState, useState } from "react";
import "../assets/css/Generateur.css";
import { tabinit } from "../assets/data/tab-init";
import Apercu from "../components/Apercu";
import Form from "../components/Form";
import Header from "../components/Header";
import type { TypeInput } from "../types/TypeInput";

function Generateur() {
  const [state, formAction, isPending] = useActionState(saveForm, null);

  const [baseForm, setBaseForm] = useState<TypeInput[]>(tabinit);

  function addInput(formData: FormData) {
    const nom_Input = formData.get("nom_Input") as string;

    if (nom_Input !== "") {
      setBaseForm((prev) => [
        ...prev,
        {
          label: nom_Input,
          name: nom_Input,
          type: "text",
          value: "",
        },
      ]);
    } else {
      alert("Le prénom est obligatoire !");
    }
  }

  async function saveForm(prev: unknown, formData: FormData) {
    const requete = await fetch("http://localhost:3000/form/AddForm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ baseForm }),
      credentials: "include",
    });

    const reponseServeur = await requete.json();

    console.log("Réponse du serveur :", reponseServeur.message);
  }

  function updateValue(index: number, newValue: string) {
    setBaseForm((prev) => {
      const newTab = [...prev];
      newTab[index].value = newValue;
      return newTab;
    });
  }

  return (
    <>
      <header>
        <Header />
      </header>
      <main>
        <section className="main-contenus">
          <Form
            formAction={formAction}
            baseForm={baseForm}
            addInput={addInput}
            isPending={isPending}
            updateValue={updateValue}
          />
          <Apercu baseForm={baseForm} />
        </section>
      </main>
      <footer>fin</footer>
    </>
  );
}

export default Generateur;
