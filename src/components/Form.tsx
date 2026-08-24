import type { TypeInput } from "../types/TypeInput";

interface FormProps {
  formAction: (formData: FormData) => void;
  baseForm: TypeInput[];
  addInput: (formData: FormData) => void;
  updateValue: (index: number, value: string) => void;
  isPending: boolean;
}

function Form({
  formAction,
  baseForm,
  addInput,
  updateValue,
  isPending,
}: FormProps) {
  return (
    <div className="main-contenus-forms">
      <form action={formAction} className="form-generation">
        <fieldset>
          <legend>Formulaire pour vos bots</legend>
          {baseForm.map((champActuel, index) => (
            <div key={index} className="champ">
              <label> {champActuel.label} </label>
              <input
                type={champActuel.type}
                name={champActuel.name}
                value={champActuel.value}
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

          <button disabled={isPending} type="submit">
            Sauvegarder le formulaire
          </button>
        </fieldset>
      </form>
    </div>
  );
}

export default Form;
