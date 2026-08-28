import type { useFormBuilder } from "../hook/useFormBuilder.tsx";

interface FormProps {
  formBuilder: ReturnType<typeof useFormBuilder>;
}

function Form({ formBuilder }: FormProps) {
  const {
    formAction,
    baseForm,
    addInput,
    updateValue,
    isPending,
    changeForm,
    changeFormMoins,
    connected,
    saveCharacter,
    title,
  } = formBuilder;

  return (
    <div className="main-contenus-forms">
      <form action={formAction} className="form-generation">
        <fieldset>
          <legend></legend>

          {connected && (
            <div className="form_chang">
              <button type="button" onClick={changeFormMoins}>
                Précédent
              </button>
              <button type="button" onClick={changeForm}>
                Suivant
              </button>
            </div>
          )}

          {connected && (
            <div>
              <label htmlFor="choix_form">
                Choisissez quel type de formulaire afficher :
              </label>
              <select name="choix_form" id="choix_form" className="choix_forme">
                <option value="vide">Vos formulaires vides</option>
                <option value="caractères">
                  Vos formulaires de caractères
                </option>
              </select>
            </div>
          )}

          {connected && (
            <input
              type="text"
              placeholder="veuillez donnez un titre a votre formulaire"
              name="titre"
              value={title}
              required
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
