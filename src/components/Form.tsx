import type { TypeInput } from "../types/TypeInput";

interface FormProps {
  formAction: (formData: FormData) => void;
  baseForm: TypeInput[];
  addInput: (formData: FormData) => void;
  updateValue: (index: number, value: string) => void;
  isPending: boolean;
  changeformMoins: () => void;
  changeForm: () => void;
  connected: boolean;
  saveCharacter: (formData: FormData) => void;
  titre: string;
}

function Form({
  formAction,
  baseForm,
  addInput,
  updateValue,
  isPending,
  changeForm,
  changeformMoins,
  connected,
  saveCharacter,
}: FormProps) {
  return (
    <div className="main-contenus-forms">
      <form action={formAction} className="form-generation">
        <fieldset>
          <legend></legend>

          {connected && (
            <div className="form_chang">
              {" "}
              <button type="button" onClick={changeformMoins}>
                Précédent
              </button>
              <button type="button" onClick={changeForm}>
                Suivant
              </button>
            </div>
          )}

          {connected && (
            <input
              type="text"
              placeholder="veuillez donnez un titre a votre formulaire"
              name="titre"
            />
          )}

          {baseForm.map((champActuel, index) => (
            <div key={index} className="champ">
              <label> {champActuel.label} </label>
              <input
                type={champActuel.type}
                name={champActuel.name}
                value={champActuel.value || ""}
                onChange={(e) => updateValue(index, e.target.value)}
              />
            </div>
          ))}

          <div className="champ">
            <label>Ajouter une categories</label>
            <input
              type="text"
              placeholder="Veuillez donner le nom de l'input"
              name="nom_Input"
            />
            <button formAction={addInput}>Ajouter input</button>
          </div>

          {!connected && (
            <p className="text-sm color-warning">
              🔒 Connectez-vous pour activer la sauvegarde.
            </p>
          )}
          <button disabled={!connected || isPending} formAction={formAction}>
            Sauvegarder le modèle de formulaire
          </button>

          <button disabled={!connected || isPending} formAction={saveCharacter}>
            Sauvegarder le personnage
          </button>
        </fieldset>
      </form>
    </div>
  );
}

export default Form;
