import type { TypeInput } from "../../types/TypeInput";
import { fetchAPI } from "../../utils/Url";

export async function saveFormApi(
  titre: FormDataEntryValue | null,
  baseForm: TypeInput[],
  isUpdating: boolean,
) {
  const endpoint = isUpdating ? "/form/updateForm" : "/form/AddForm";

  const payloadForm = isUpdating
    ? baseForm
    : baseForm.map((champ) => ({ ...champ, value: "" }));

  const requete = await fetchAPI(endpoint, {
    method: "POST",
    body: JSON.stringify({ titre, formulaire: payloadForm }),
  });

  if (!requete.ok) {
    console.error("Erreur lors de la sauvegarde");
  }
}

export async function saveCharacterApi(
  titre: FormDataEntryValue | null,
  baseForm: TypeInput[],
) {
  const requete = await fetchAPI("/form/AddForm", {
    method: "POST",
    body: JSON.stringify({ titre, formulaire: baseForm }),
  });

  if (!requete.ok) {
    console.error("Erreur lors de la sauvegarde du personnage");
  }
}
