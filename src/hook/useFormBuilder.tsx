import { useActionState, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { tabinit } from "../assets/data/tab-init";
import { useAuth } from "../context/AuthContext.tsx";
import {
  getCharacterApi,
  saveCharacterApi,
  saveFormApi,
} from "../services/form/formService.tsx";
import type { TypeInput } from "../types/TypeInput";
import { parseForm } from "../utils/formUtils";

export function useFormBuilder() {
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

  const [title, setTitle] = useState<string>(() => {
    if (initIndex !== -1 && userData?.forms?.[initIndex]) {
      return userData.forms[initIndex].title;
    }
    return "";
  });

  const [form, setform] = useState<string>("");
  const [formvalue, setFormvalue] = useState<string>("");

  async function getActiveForms() {
    if (form === "vide" || !form) {
      return userData?.forms;
    }
    try {
      const dataCharacterBrut = await getCharacterApi();
      return dataCharacterBrut.userCharacter?.forms;
    } catch {
      alert("Impossible de charger le personnage");
      return null;
    }
  }

  //apercu
  function updateValue(index: number, newValue: string) {
    setBaseForm((prev) => {
      const newTab = [...prev];
      newTab[index] = { ...newTab[index], value: newValue };
      return newTab;
    });
  }

  function addInput(formData: FormData) {
    const nomInput = formData.get("nom_Input") as string;

    if (nomInput?.trim()) {
      setBaseForm((prev) => [
        ...prev,
        { label: nomInput, name: nomInput, type: "text", value: "" },
      ]);
    } else {
      alert("Le nom du champ est obligatoire !");
    }
  }

  //Changement de form
  async function changeForm() {
    const forms = await getActiveForms();
    if (!forms || forms.length === 0) return;

    const futurCompteur = compteur + 1;

    if (futurCompteur >= forms.length) {
      setCompteur(-1);
      setBaseForm(tabinit);
      setTitle("");
      setFormvalue("");
    } else {
      setCompteur(futurCompteur);
      setBaseForm(parseForm(forms[futurCompteur].form));
      setTitle(forms[futurCompteur].title);

      console.log(forms[futurCompteur].form);
    }
  }

  async function changeFormMoins() {
    const forms = await getActiveForms();
    if (!forms || forms.length === 0) return;

    const futurCompteur = compteur - 1;

    if (futurCompteur < -1) {
      const lastIndex = forms.length - 1;
      setCompteur(lastIndex);
      setBaseForm(parseForm(forms[lastIndex].form));
      setTitle(forms[lastIndex].title);
    } else if (futurCompteur === -1) {
      setCompteur(-1);
      setBaseForm(tabinit);
      setTitle("");
      setFormvalue("");
    } else {
      setCompteur(futurCompteur);
      setBaseForm(parseForm(forms[futurCompteur].form));
      setTitle(forms[futurCompteur].title);
    }
  }

  async function handleSaveForm(_prev: unknown, formData: FormData) {
    const titreDuForm = formData.get("titre");
    const isUpdating = Boolean(
      userData?.forms && userData.forms.length > 0 && compteur > -1,
    );
    await saveFormApi(titreDuForm, baseForm, isUpdating);
    return null;
  }

  const [, formAction, isPending] = useActionState(handleSaveForm, null);

  async function saveCharacter(formData: FormData) {
    const titreDuForm = formData.get("titre");
    await saveCharacterApi(titreDuForm, baseForm);
  }

  return {
    baseForm,
    title,
    connected,
    isPending,
    formAction,
    updateValue,
    addInput,
    changeForm,
    changeFormMoins,
    saveCharacter,
    setTitle,
    setform,
    formvalue,
    setFormvalue,
  };
}
