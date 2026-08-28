import { useNavigate } from "react-router-dom";
import { tabinit } from "../assets/data/tab-init.ts";
import type { TypeInput } from "../types/TypeInput.ts";

export function useEditForm() {
  const nav = useNavigate();

  const editForm = (id: number) => {
    nav(`/?id=${id}`);
  };

  return { editForm };
}

export function parseForm(rawForm: string | TypeInput[]): TypeInput[] {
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
