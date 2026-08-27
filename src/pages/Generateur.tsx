import { useActionState, useState } from "react";
import { useSearchParams } from "react-router-dom";
import "../assets/css/Generateur.css";
import { tabinit } from "../assets/data/tab-init";
import Apercu from "../components/Apercu";
import Form from "../components/Form";
import { useAuth } from "../context/AuthContext.tsx";
import type { TypeInput } from "../types/TypeInput";
import { fetchAPI } from "../utils/Url";

function parseForm(rawForm: string | TypeInput[]): TypeInput[] {
  if (typeof rawForm === "string") {
    try {
      return JSON.parse(rawForm);
    } catch (error) {
      console.error("Erreur de lecture du JSON :", error);
      return tabinit;
    }
  }
  return rawForm;
}

function Generateur() {
  const [, formAction, isPending] = useActionState(saveForm, null);
  const { userData, connected } = useAuth();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get("id");

  const initIndex =
    editId && userData?.forms
      ? userData.forms.findIndex((item) => item.id === Number(editId))
      : -1;

  const [compteur, setCompteur] = useState<number>(initIndex);
  const [baseForm, setBaseForm] = useState<TypeInput[]>(() => {
    if (initIndex !== -1 && userData?.forms?.[initIndex]) {
      return parseForm(userData.forms[initIndex].form);
    }
    return tabinit;
  });

  function updateValue(index: number, newValue: string) {
    setBaseForm((prev) => {
      const newTab = [...prev];
      newTab[index].value = newValue;
      return newTab;
    });
  }

  function addInput(formData: FormData) {
    const nom_Input = formData.get("nom_Input") as string;

    if (nom_Input?.trim()) {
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
      alert("Le nom du champ est obligatoire !");
    }
  }

  function changeForm() {
    const forms = userData?.forms;
    if (!forms || forms.length === 0) return;

    const futurCompteur = compteur + 1;

    if (futurCompteur >= forms.length) {
      setCompteur(-1);
      setBaseForm(tabinit);
    } else {
      setCompteur(futurCompteur);
      setBaseForm(parseForm(forms[futurCompteur].form));
    }
  }

  function changeFormMoins() {
    const forms = userData?.forms;
    if (!forms || forms.length === 0) return;

    const futurCompteur = compteur - 1;

    if (futurCompteur < -1) {
      const lastIndex = forms.length - 1;
      setCompteur(lastIndex);
      setBaseForm(parseForm(forms[lastIndex].form));
    } else if (futurCompteur === -1) {
      setCompteur(-1);
      setBaseForm(tabinit);
    } else {
      setCompteur(futurCompteur);
      setBaseForm(parseForm(forms[futurCompteur].form));
    }
  }

  async function saveForm(_prev: unknown, formData: FormData) {
    const titreDuForm = formData.get("titre");

    if (userData?.forms && userData.forms.length > 0 && compteur > -1) {
      const requete = await fetchAPI("/form/updateForm", {
        method: "POST",
        body: JSON.stringify({ titre: titreDuForm, formulaire: baseForm }),
      });
      if (!requete.ok) {
        console.error("Erreur lors de la sauvegarde");
      }
    } else {
      const modeleVide = baseForm.map((champ) => ({
        ...champ,
        value: "",
      }));
      const requete = await fetchAPI("/form/AddForm", {
        method: "POST",
        body: JSON.stringify({ titre: titreDuForm, formulaire: modeleVide }),
      });

      if (!requete.ok) {
        console.error("Erreur lors de la sauvegarde");
      }
    }

    return null;
  }

  async function saveCharacter(formData: FormData) {
    const titreDuForm = formData.get("titre");

    const requete = await fetchAPI("/form/AddForm", {
      method: "POST",
      body: JSON.stringify({ titre: titreDuForm, formulaire: baseForm }),
    });

    if (!requete.ok) {
      console.error("Erreur lors de la sauvegarde");
    }
  }

  return (
    <main>
      <section className="main-contenus">
        <Form
          formAction={formAction}
          baseForm={baseForm}
          addInput={addInput}
          isPending={isPending}
          updateValue={updateValue}
          changeformMoins={changeFormMoins}
          changeForm={changeForm}
          connected={connected}
          saveCharacter={saveCharacter}
          titre="titre"
        />
        <Apercu baseForm={baseForm} />
      </section>
    </main>
  );
}

export default Generateur;
