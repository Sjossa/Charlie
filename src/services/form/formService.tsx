import type { TypeInput } from "../../types/TypeInput";
import { fetchAPI } from "../../utils/Url";

export async function saveFormApi(
  titre: FormDataEntryValue | null,
  baseForm: TypeInput[],
  isUpdating: boolean,
): Promise<void> {
  const endpoint = isUpdating ? "/form/updateForm" : "/form/AddForm";

  const payloadForm = isUpdating
    ? baseForm
    : baseForm.map((champ) => ({ ...champ, value: "" }));

  const response = await fetchAPI(endpoint, {
    method: "POST",
    body: JSON.stringify({ titre, formulaire: payloadForm }),
  });

  if (!response.ok) {
    throw new Error("Erreur lors de la sauvegarde du formulaire");
  }
}

export async function saveCharacterApi(
  titre: FormDataEntryValue | null,
  baseForm: TypeInput[],
): Promise<void> {
  const response = await fetchAPI("/form/AddFormCharacter", {
    method: "POST",
    body: JSON.stringify({ titre, formulaire: baseForm }),
  });

  if (!response.ok) {
    throw new Error("Erreur lors de la sauvegarde du personnage");
  }
}

export async function getCharacterApi() {
  const response = await fetchAPI("/form/getCharactere", {
    method: "GET",
  });

  if (!response.ok) {
    throw new Error("Erreur lors de la récupération du personnage");
  }

  return await response.json();
}
